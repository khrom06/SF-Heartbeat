"""Runs the two blueprints inside a real Home Assistant core with a fast-forwarded clock (hours of silence in seconds).

    python3.14 -m venv .venv && .venv/bin/pip install -r test/ha/requirements.txt
    .venv/bin/pytest -q -p no:cacheprovider --asyncio-mode=auto test/ha

Each test below is a failure that happened before the fix of the same name in the changelog.
"""
import asyncio
import os
import shutil

import pytest
from homeassistant.core import CoreState
from homeassistant.exceptions import HomeAssistantError
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import async_fire_time_changed, async_mock_service

BLUEPRINTS = os.path.join(os.path.dirname(__file__), "..", "..", "blueprints")
ALERT, REPAIR = "sf_heartbeat/silent_sensor_alert.yaml", "sf_heartbeat/silent_sensor_repair.yaml"
A, B = "sensor.a", "sensor.b"


@pytest.fixture
def ha(hass, tmp_path):
    shutil.copytree(BLUEPRINTS, tmp_path / "blueprints")
    hass.config.config_dir = str(tmp_path)
    return hass


@pytest.fixture
def expected_lingering_timers():
    """The blueprints keep watching: a run may still be waiting when a test ends."""
    return True


async def settle():
    for _ in range(60):
        await asyncio.sleep(0)


async def run(hass, freezer, minutes, alive=(), step=30):
    """Lets `minutes` pass; the entities of `alive` report every step."""
    for _ in range(int(minutes * 60 / step)):
        freezer.tick(step)
        for e in alive:
            hass.states.async_set(e, "20")
        async_fire_time_changed(hass, dt_util.utcnow())
        await settle()


async def automation(hass, path, **inputs):
    assert await async_setup_component(hass, "automation", {"automation": {"id": "x", "alias": "x", "use_blueprint": {"path": path, "input": inputs}}})
    await settle()
    hass.bus.async_fire("automation_reloaded")  # what Home Assistant sends after an automation is saved
    await settle()


async def alert(hass, watched, **inputs):
    calls = async_mock_service(hass, "test", "alert")
    action = {"action": "test.alert", "data": {"event": "{{ event }}", "names": "{{ silent_names }}", "new": "{{ new_names }}", "count": "{{ silent_count }}"}}
    await automation(hass, ALERT, watched=watched, on_alert=inputs.pop("on_alert", [action]), **inputs)
    return calls


def events(calls):
    return [(c.data["event"], c.data["names"]) for c in calls]


async def repair(hass, watched, **inputs):
    calls = {k: async_mock_service(hass, "test", k) for k in ("s1", "s2", "fail")}
    await automation(hass, REPAIR, **{"watched": watched, "step_1": [{"action": "test.s1"}], "step_2": [{"action": "test.s2"}], "on_failure": [{"action": "test.fail"}], **inputs})
    return lambda: tuple(len(calls[k]) for k in ("s1", "s2", "fail"))


# ---------------------------------------------------------------- alert
async def test_one_alert_then_recovered(ha, freezer):
    ha.states.async_set(A, "20")
    calls = await alert(ha, [A])
    await run(ha, freezer, 10, [A])
    assert events(calls) == []
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 4)
    assert events(calls) == []
    await run(ha, freezer, 600)
    assert events(calls) == [("silent", "a")]
    await run(ha, freezer, 10, [A])
    assert events(calls) == [("silent", "a"), ("recovered", "")]
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 30)
    assert len(calls) == 3 and events(calls)[2] == ("silent", "a")


async def test_stale_value(ha, freezer):
    ha.states.async_set(A, "20")
    calls = await alert(ha, [A], max_silence=2)
    await run(ha, freezer, 110)
    assert events(calls) == []
    await run(ha, freezer, 30)
    assert events(calls) == [("silent", "a")]


async def test_short_gap_says_nothing(ha, freezer):
    ha.states.async_set(A, "20")
    calls = await alert(ha, [A])
    await run(ha, freezer, 5, [A])
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 2)
    await run(ha, freezer, 20, [A])
    assert events(calls) == []


async def test_already_silent_at_start(ha, freezer):
    ha.states.async_set(A, "unavailable")
    calls = await alert(ha, [A])
    await run(ha, freezer, 3)
    assert events(calls) == []
    await run(ha, freezer, 60)
    assert events(calls) == [("silent", "a")]


async def test_back_during_the_grace_after_start(ha, freezer):
    ha.states.async_set(A, "unavailable")
    calls = await alert(ha, [A])
    await run(ha, freezer, 1)
    await run(ha, freezer, 20, [A])
    assert events(calls) == []


async def test_a_dead_sensor_does_not_hide_the_next(ha, freezer):
    calls = await alert(ha, [A, B, "sensor.typo"])
    await run(ha, freezer, 60, [A, B])
    assert events(calls) == [("silent", "sensor.typo")]
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 3, [B])
    assert len(calls) == 1
    await run(ha, freezer, 60, [B])
    assert len(calls) == 2 and calls[1].data["event"] == "silent" and calls[1].data["new"] == "a" and calls[1].data["count"] == 2
    # A comes back, then fails again while the other is still silent
    await run(ha, freezer, 20, [A, B])
    assert len(calls) == 2
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 60, [B])
    assert len(calls) == 3 and calls[2].data["new"] == "a"


async def test_flapping_does_not_spam(ha, freezer):
    ha.states.async_set(A, "20")
    calls = await alert(ha, [A, "sensor.typo"])
    await run(ha, freezer, 10, [A])
    for _ in range(20):
        ha.states.async_set(A, "unavailable")
        await run(ha, freezer, 2)
        await run(ha, freezer, 2, [A])
    assert events(calls) == [("silent", "sensor.typo")]


async def test_reminders(ha, freezer):
    ha.states.async_set(A, "20")
    calls = await alert(ha, [A], reminder_hours=2)
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 6 * 60 + 30, step=60)
    assert events(calls) == [("silent", "a")] + [("reminder", "a")] * 3


async def test_nothing_runs_while_all_is_well(ha, freezer):
    ha.states.async_set(A, "20")
    await alert(ha, [A])
    await run(ha, freezer, 5 * 60, [A], step=60)
    assert ha.states.get("automation.x").attributes["last_triggered"] is None


async def test_an_action_that_fails_does_not_stop_the_watch(ha, freezer):
    seen = []

    async def boom(call):
        seen.append(call.data["e"])
        raise HomeAssistantError("phone unreachable")

    ha.services.async_register("test", "boom", boom)
    ha.states.async_set(A, "20")
    await alert(ha, [A], on_alert=[{"action": "test.boom", "data": {"e": "{{ event }}"}}])
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 20)
    await run(ha, freezer, 20, [A])
    assert seen == ["silent", "recovered"]


async def test_a_condition_in_the_actions_only_skips_them(ha, freezer):
    ha.states.async_set(A, "20")
    calls = await alert(ha, [A], on_alert=[{"condition": "template", "value_template": "{{ event == 'recovered' }}"}, {"action": "test.alert", "data": {"event": "{{ event }}", "names": "{{ silent_names }}"}}])
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 20)
    await run(ha, freezer, 20, [A])
    assert events(calls) == [("recovered", "")]


async def test_silent_when_home_assistant_starts(ha, freezer):
    ha.set_state(CoreState.not_running)
    ha.states.async_set(A, "unavailable")
    calls = async_mock_service(ha, "test", "alert")
    assert await async_setup_component(ha, "automation", {"automation": {"id": "x", "alias": "x", "use_blueprint": {"path": ALERT, "input": {"watched": [A], "on_alert": [{"action": "test.alert", "data": {"event": "{{ event }}", "names": "{{ silent_names }}"}}]}}}})
    await ha.async_start()
    await settle()
    await run(ha, freezer, 60)
    assert events(calls) == [("silent", "a")]


# ---------------------------------------------------------------- repair
async def test_repair_escalates_once(ha, freezer):
    ha.states.async_set(A, "20")
    count = await repair(ha, [A])
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 9)
    assert count() == (1, 0, 0)
    await run(ha, freezer, 24 * 60, step=60)
    assert count() == (1, 1, 1)


async def test_repair_stops_when_it_works(ha, freezer):
    ha.states.async_set(A, "20")
    count = await repair(ha, [A])
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 9)
    await run(ha, freezer, 60, [A])
    assert count() == (1, 0, 0)


async def test_repair_of_a_sensor_already_silent_at_start(ha, freezer):
    ha.states.async_set(A, "unavailable")
    count = await repair(ha, [A])
    await run(ha, freezer, 60)
    assert count() == (1, 1, 1)


async def test_repair_waits_for_the_cooldown_instead_of_giving_up(ha, freezer):
    ha.states.async_set(A, "20")
    count = await repair(ha, [A])
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 9)
    await run(ha, freezer, 60, [A])
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 60)
    assert count() == (1, 0, 0)
    await run(ha, freezer, 120)
    assert count() == (2, 1, 1)


async def test_repair_flapping_respects_the_cooldown(ha, freezer):
    ha.states.async_set(A, "20")
    count = await repair(ha, [A])
    for _ in range(18):  # 6 hours, a failure every 20 minutes, repaired by step 1
        ha.states.async_set(A, "unavailable")
        await run(ha, freezer, 9)
        await run(ha, freezer, 11, [A])
    assert count()[0] <= 3 and count()[1:] == (0, 0)


async def test_repair_goes_on_when_a_step_fails(ha, freezer):
    ha.states.async_set(A, "20")
    count = await repair(ha, [A], step_1=[{"action": "test.boom"}])

    async def boom(call):
        raise HomeAssistantError("coordinator unreachable")

    ha.services.async_register("test", "boom", boom)
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 60)
    assert count() == (0, 1, 1)


async def test_a_dead_sensor_does_not_block_the_repair_of_another(ha, freezer):
    count = await repair(ha, [A, "sensor.typo"])
    await run(ha, freezer, 60, [A])
    assert count() == (1, 1, 1)
    await run(ha, freezer, 200, [A])
    ha.states.async_set(A, "unavailable")
    await run(ha, freezer, 9)
    assert count() == (2, 1, 1)
    await run(ha, freezer, 60, [A])  # step 1 worked for this one: no escalation although the other is still dead
    assert count() == (2, 1, 1)

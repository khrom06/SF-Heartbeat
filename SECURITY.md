# Security policy

The card is a dashboard file: no server, no account, no request to an outside server. Every name, state and attribute coming from Home Assistant is escaped before it is written into the page. It only reads. The two blueprints run inside your Home Assistant and do only what you put in their actions.

## Reporting a vulnerability
Please **do not open a public issue** for a security problem. Use GitHub's private reporting: **Security → Report a vulnerability** on this repository. Say which version you use, the configuration or entity state that triggers it, and what you observed. SF Heartbeat is maintained by one person: expect an answer as soon as possible, not a guaranteed delay. Fixes are made on the latest version only.

## Out of scope
Anyone who can edit your dashboards or automations can already call any service: this is how Home Assistant works, not a vulnerability of SF Heartbeat.

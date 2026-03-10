# zenflow-demo-api

REST API for task management. Part of the multi-repo demo.

## Endpoints

- `GET /health` — health check
- `GET /tasks` — list tasks (optional `?status=` filter)
- `GET /tasks/:id` — get single task
- `POST /tasks` — create task (`{ title, description?, status? }`)
- `PATCH /tasks/:id` — update task fields
- `DELETE /tasks/:id` — delete task

## Running

```bash
npm install
npm start    # runs on port 8881
npm test     # runs test suite
```

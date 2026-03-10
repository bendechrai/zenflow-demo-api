# Feature Spec: Task Priority Levels

## Overview
Add priority levels to the task management system, enabling users to categorise, filter, and sort tasks by urgency. This requires coordinated changes across both the task-api and task-dashboard services.

## Requirements

### task-api changes

#### Data Model
- Add `priority` field to the Task model
- Valid values: `critical`, `high`, `medium`, `low`
- Default: `medium`
- Must be validated on create and update

#### API Endpoints
- `POST /tasks` — accept optional `priority` field
- `PATCH /tasks/:id` — allow updating priority
- `GET /tasks` — support `?priority=high` query filter
- `GET /tasks` — support `?sort=priority` (critical first, low last)

#### Validation
- Reject invalid priority values with 400 and descriptive error
- Existing tasks without priority should default to `medium`

#### Tests
- Unit tests for priority validation
- Integration tests for filtering and sorting
- Test default value behaviour

### task-dashboard changes

#### Summary Endpoint
- `GET /summary` — include `priorityBreakdown` object in response:
  ```json
  {
    "totalTasks": 12,
    "completedTasks": 5,
    "priorityBreakdown": {
      "critical": 2,
      "high": 3,
      "medium": 5,
      "low": 2
    }
  }
  ```

#### Overdue Endpoint
- `GET /overdue` — sort results by priority (critical first)

#### Tests
- Unit tests for priority aggregation logic
- Integration tests for summary endpoint with priority data
- Mock API responses should include priority field

## Acceptance Criteria
- [ ] All existing tests continue to pass (no regressions)
- [ ] New tests cover all priority-related functionality
- [ ] Both services start and communicate correctly
- [ ] Invalid priority values are rejected with clear error messages
- [ ] Default priority is applied consistently

## Technical Notes
- No database migration needed (in-memory store)
- Priority ordering: critical=0, high=1, medium=2, low=3 (lower number = higher priority)
- The dashboard service fetches from task-api — ensure the client handles the new field

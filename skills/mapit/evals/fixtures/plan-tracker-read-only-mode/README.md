# Tracker read-only mode
Goal: let the tracker be viewed without any write operation.
Planning: draft
Source: conversation

## Open questions
- Q2: Which commands are blocked in read-only mode: only writes, or also exports?
- Q3: Is the mode set by a flag, an environment variable, or both?

## Stages
| NN | Stage | Executor | Status | Verification |
|----|-------|----------|--------|--------------|

## Decisions
- Q1: Read-only mode applies to the whole tracker, not per project (user chose it).

# Cache for report queries
Status: parked
## Idea
Cache the results of heavy report queries for 10 minutes.
## Open questions
- Which reports are cached: all, or only those flagged slow?
- Where is the cache kept: in memory or in Redis?
- Who invalidates the cache when data changes?
## Criteria
- Repeated report request under 200 ms.

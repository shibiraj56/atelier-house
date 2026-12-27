# Admin Permission Matrix

| Capability                        |                     Owner |            Editor | Public |
| --------------------------------- | ------------------------: | ----------------: | -----: |
| Read/administer catalogue content |                       Yes |               Yes |     No |
| Manage public settings            |                       Yes |                No |     No |
| Manage staff roles/status         |                       Yes |                No |     No |
| Read permitted audit events       |                       Yes |               Yes |     No |
| Modify audit events               | No ordinary update/delete |                No |     No |
| Read private media                |         Active admin only | Active admin only |     No |
| Change own role/status            |                        No |                No |     No |

Frontend checks improve usability; RLS and database triggers enforce the boundary.

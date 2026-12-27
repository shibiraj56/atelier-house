# RLS security matrix

| Actor                   | Published content                  | Draft/archived content             | Admin profile                       | Storage                     | Audit                         |
| ----------------------- | ---------------------------------- | ---------------------------------- | ----------------------------------- | --------------------------- | ----------------------------- |
| Anonymous               | Read only                          | Denied                             | Denied                              | Public bucket only          | Denied                        |
| Authenticated non-admin | Read only                          | Denied                             | Own provisioned profile only        | Denied                      | Denied                        |
| Active editor           | Read/write content                 | Read/write content                 | Read own profile; no provisioning   | Read/write authorized media | Append/read; no update/delete |
| Active owner            | Read/write content/settings/admins | Read/write content/settings/admins | Manage admins with last-owner guard | Read/write authorized media | Append/read; no update/delete |
| Suspended admin         | Public content only                | Denied                             | Management denied                   | Management denied           | Denied                        |

Authorization is based on `admin_profiles`, not user-editable JWT metadata. `is_active_admin()` and `is_active_owner()` are restricted security-definer functions with an explicit public search path.

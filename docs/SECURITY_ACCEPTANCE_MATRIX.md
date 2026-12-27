# Phase 03.1 security acceptance matrix

Evidence source: `scripts/phase03-security-tests.mjs`, executed against the Docker-backed local Supabase stack. Latest result: **34/34 passed**.

| ID     | Requirement                        | Test case / evidence                                | Result | Limitation                                     |
| ------ | ---------------------------------- | --------------------------------------------------- | ------ | ---------------------------------------------- |
| SEC-01 | Anonymous published product access | anonymous can read published products               | PASS   | None                                           |
| SEC-02 | Draft product isolation            | anonymous cannot read draft products                | PASS   | None                                           |
| SEC-03 | Archived product isolation         | anonymous cannot read archived products             | PASS   | None                                           |
| SEC-04 | Admin profile isolation            | anonymous cannot read admin profiles                | PASS   | None                                           |
| SEC-05 | Anonymous write denial             | anonymous cannot create products                    | PASS   | None                                           |
| SEC-06 | Private storage listing denial     | anonymous cannot list private media                 | PASS   | None                                           |
| SEC-07 | Active editor management read      | active editor can read management data              | PASS   | None                                           |
| SEC-08 | Editor role escalation denial      | editor cannot escalate own role                     | PASS   | None                                           |
| SEC-09 | Editor content write               | active editor can create content                    | PASS   | None                                           |
| SEC-10 | Editor fixture cleanup             | active editor can remove content fixture            | PASS   | None                                           |
| SEC-11 | Slug uniqueness                    | duplicate product slugs are rejected                | PASS   | None                                           |
| SEC-12 | SKU uniqueness                     | duplicate SKUs are rejected                         | PASS   | None                                           |
| SEC-13 | Foreign-key integrity              | invalid foreign keys are rejected                   | PASS   | None                                           |
| SEC-14 | Price integrity                    | invalid prices are rejected                         | PASS   | None                                           |
| SEC-15 | Suspended product denial           | suspended administrator cannot create products      | PASS   | None                                           |
| SEC-16 | Suspended storage denial           | suspended administrator cannot upload media         | PASS   | None                                           |
| SEC-17 | Suspended settings denial          | suspended administrator cannot manage site settings | PASS   | RLS no-op verified by unchanged database value |
| SEC-18 | Non-admin content denial           | authenticated non-admin cannot manage content       | PASS   | None                                           |
| SEC-19 | Non-admin storage denial           | authenticated non-admin cannot upload media         | PASS   | None                                           |
| SEC-20 | Non-admin profile isolation        | authenticated non-admin cannot read admin profiles  | PASS   | None                                           |
| SEC-21 | Owner settings management          | active owner can manage site settings               | PASS   | None                                           |
| SEC-22 | Owner provisioning                 | active owner can provision an administrator         | PASS   | None                                           |
| SEC-23 | Last-owner suspension guard        | last active owner cannot suspend self               | PASS   | None                                           |
| SEC-24 | Last-owner deletion guard          | last active owner cannot be deleted                 | PASS   | None                                           |
| SEC-25 | Sensitive settings isolation       | anonymous cannot read sensitive settings            | PASS   | None                                           |
| SEC-26 | Permitted media upload             | active owner can upload permitted media             | PASS   | None                                           |
| SEC-27 | Private media privacy              | anonymous cannot access uploaded private media      | PASS   | None                                           |
| SEC-28 | Public media publication           | authorized administrator can publish media          | PASS   | None                                           |
| SEC-29 | Public media read                  | published media is publicly accessible              | PASS   | None                                           |
| SEC-30 | MIME restrictions                  | invalid storage MIME types are rejected             | PASS   | None                                           |
| SEC-31 | Primary-image uniqueness           | duplicate primary product images are rejected       | PASS   | None                                           |
| SEC-32 | Referenced-media deletion          | referenced media deletion is restricted             | PASS   | None                                           |
| SEC-33 | Audit append authorization         | active administrators can append audit events       | PASS   | None                                           |
| SEC-34 | Audit immutability                 | audit events cannot be modified                     | PASS   | None                                           |

Browser authentication authorization is additionally covered by `tests/e2e/admin-auth.spec.ts` with 10/10 passing cases. Local test fixtures may leave one protected owner profile because the database intentionally forbids deleting the last active owner.

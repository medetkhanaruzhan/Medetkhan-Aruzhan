# Administrator CMS

Implemented screens are /admin/login, dashboard, profile, education, projects, skills, activities, achievements, translations, messages and settings. The UI uses the existing palette with a sidebar, real dashboard counts, search, publication badges, translation completeness indicators, forms, feedback and confirmed deletion. Account checking precedes admin rendering. Backend authorization applies independently to every admin handler.

## Real persistent actions

Content management uses GET/POST admin/content and GET/PUT/DELETE admin/content/{id}. The editor supports all four locale fields without automatic translation replacement, ordering, publication, categories, approved image placements, project technology relationships, contribution, source/demo links and development status. Education supports subject semester, completion and parent education. Activity/achievement fields include date and issuing organization. Profile manages name, professional title, biography, interests, future plans, privacy and social records. Singleton profile/privacy records are edited rather than deleted.

Publishing requires complete title/body in all four locales. Suggested skills cannot publish. Skill links must reference skill records. Parent links require education and subject kinds. Deletion respects FK protection. Full serialized edit payloads round-trip across content types, covered by regression tests.

GET admin/messages returns private searchable inbox data. PATCH admin/messages/{id} changes read state. DELETE removes a message after confirmation. Dashboard counts come from PostgreSQL. Settings changes account password through auth/password and manages public content/social fields.

## Media reference workflow

The UI registers metadata through GET/POST admin/media, then selects approved media IDs and roles in content editors. It accepts no uploaded executable or arbitrary filesystem path. Reference validation permits HTTPS image paths or restricted /images paths, MIME allowlist, byte/dimension bounds, rights basis and four alt translations for approval. The authenticated owner must inspect actual file bytes before approval; metadata claims alone cannot prove remote file contents. The supplied scripts/inspect_image.py checks a local file with Pillow and reports safe dimensions/type/size. Approved local images can be manually provisioned in the static build. Remote images require a durable owner-approved host. Serverless local disk is not durable media storage.

The admin interface currently uses English functional labels; content editing covers EN/KK/RU/NL. Fluent UI localization and independent usability review remain future quality work. Browser tests exercised actual edits and public refresh rather than cosmetic previews.

# T2 privacy and ethics

## Information handling

| Classification | Includes | Handling |
| --- | --- | --- |
| Public | Owner-supplied portfolio facts and approved assets, links and privacy text | Review accuracy, permissions and all four translations before publishing. Suggested or missing records stay out of public pages. |
| Private | Contact messages and metadata, private originals, passwords and hosting/database credentials | Restrict messages to the authenticated administrator. Store secrets separately from public content. Keep private originals, database exports and credential files out of Git and the web root. |
| Omitted | Student ID numbers, home addresses, personal phone numbers, grades and private documents | Exclude from portfolio seeds, pages and distributable evidence. Use a text-only achievement description. |

## Contact message policy

The form should accept only a name (1–100 characters), a reply email address (at most 254 characters) and a message (10–2,000 characters), following T1 A-04. The application adds a receipt timestamp and a read/unread flag for inbox operations. Attachments and inquiry tracking are outside the collection policy. Use messages to handle and respond to enquiries. Use HTTPS, a protected inbox, PDO prepared statements, escaped output and restricted storage. Keep any short-lived anti-spam counters and pseudonymous source keys separate from message records. Avoid retaining raw IPs as part of the contact inbox.

The proposed limit is 90 days from receipt under A-05. Expired messages should disappear from normal access, then be purged through bounded maintenance and an administrator review schedule that does not depend on cron. Verify purge cadence on the host before publishing retention claims. Where backups include messages, agree on a matching expiry schedule, restrict backup access and prevent restore from putting expired or deleted data back into the active inbox. Any host backup behavior still needs verification.

Visitors can request earlier deletion through the same form with the original reply address and a minimal identifier such as the approximate date of submission. The administrator should verify control of the reply address before acting on an ambiguous request. Delete the original and the request when handling is complete. The public statement is a draft, with safeguards and storage language to be reconciled against actual implementation before launch.

## Ethical and privacy assessment

Likelihood and impact are estimates. Verification methods below are planned unless the register records a completed check.

| Risk ID | Description | Likelihood | Impact | Mitigation | Verification method |
| --- | --- | --- | --- | --- | --- |
| R-04 | Oversharing identity or private documents | Medium | High | Use only owner-supplied public facts. Keep private originals and identifiers out of public data and evidence. | Compare the publication candidate and exported data with the approved inventory. |
| R-13 | Copyright or consent violation for photos, logos, screenshots or icons | Medium | High | Use CSS artwork or check the original source, rights, consent and attribution before adding an asset. | Review each included asset against the license inventory and inspect metadata and screenshots. |
| R-11 | Fabricated achievements, accomplishments inflated by AI, or biased wording | Medium | High | Tie claims to owner-supplied facts, distinguish plans from accomplishments, and avoid assumptions and stereotypes. | Have the owner compare every claim with its source and review all translations against the same facts. |
| R-05 | Unfaithful translations or locale omissions | High | High | Maintain stable IDs and four locale variants. Preserve names, semester grouping, award details and uncertainty. | Compare JSON structure, then have the owner or fluent reviewers check the four versions side by side. |
| R-14 | Suggested skills presented as verified practical ability | Medium | High | Keep suggested records out of public views, qualify Python as owner-reported learning, and require evidence before promoting claims. | Check evidence labels and publication filters. Verify work examples and the owner’s role before marking a skill confirmed. |
| R-15 | Contact messages exposed through routes, logs, caching, exports or backups | Medium | High | Restrict message views and writes to authorized admin sessions. Exclude bodies and reply addresses from logs and public exports. Use private backup storage and retention limits. | Test that anonymous requests disclose no inbox data. Inspect cache headers, sanitized logs, exports, restore and expiry behavior with synthetic messages. |
| R-02 | Account takeover or unauthorized administrator access | Medium | High | Restrict provisioning, hash passwords, protect sessions, enforce authorization on every admin route, and rate-limit sign-in. | Review authorization coverage and verify sign-in, expiry, password change and logout with a test account. |
| R-16 | Database credentials exposed in Git, errors, archives or the web root | Medium | High | Store credentials outside the public root where supported, ignore local config and dumps, redact errors and grant the application only necessary privileges. | Check staged paths and release archive, inspect database grants, and confirm credential files give no contents over HTTP before release. |
| R-10 | Spam or malicious submissions consume resources or reach stored data | Medium | Medium | Use server-side validation, CSRF protection, contact throttling, form age checks and a honeypot. Treat submitted text as plain text and escape output. | Use synthetic valid, invalid and repeated form submissions. Verify rejected submissions do not create rows and stored text renders safely. |

## Website privacy statement drafts

### Privacy statement (en)

If you use the contact form, it asks for your name, reply email address and message. The site records when you sent it and whether it has been read. The portfolio administrator uses this information to handle and reply to your enquiry. Message access is intended for the signed-in administrator only, using HTTPS and a protected inbox. The planned retention period is up to 90 days from receipt. To request deletion sooner, send a request through the same form using the original reply email address. Avoid sending sensitive information. The site may store your language and theme preferences and use a session cookie for administrator sign-in.

### Құпиялық туралы мәлімдеме (kk)

Байланыс нысанында атыңызды, жауап алатын электрондық пошта мекенжайыңызды және хабарламаңызды көрсетесіз. Сайт хабарламаның жіберілген уақытын және оқылған-оқылмағанын тіркейді. Портфолио әкімшісі бұл ақпаратты өтінішіңізді қарап, жауап беру үшін пайдаланады. Хабарламаларды тек жүйеге кірген әкімші HTTPS арқылы қорғалған бөлімнен көре алатындай ету көзделген. Хабарламалар түскен күннен бастап 90 күнге дейін сақталады деп жоспарланған. Ертерек жоюды сұрау үшін сол нысан арқылы бастапқы электрондық пошта мекенжайыңызды көрсетіп, өтініш жіберіңіз. Құпия ақпаратты жібермеңіз. Сайт тіл мен тақырып таңдауыңызды сақтауы және әкімші кіруі үшін сеанстық cookie файлын қолдануы мүмкін.

### Заявление о конфиденциальности (ru)

Форма обратной связи запрашивает ваше имя, адрес электронной почты для ответа и сообщение. Сайт фиксирует время отправки и отметку о прочтении. Администратор портфолио использует эти данные, чтобы обработать обращение и ответить на него. Доступ к сообщениям планируется предоставлять только вошедшему администратору через защищённый раздел по HTTPS. Предполагаемый срок хранения — до 90 дней с момента получения. Чтобы запросить более раннее удаление, отправьте запрос через ту же форму, указав исходный адрес электронной почты. Не отправляйте конфиденциальные сведения. Сайт может сохранять выбранные язык и тему и использовать сеансовый cookie для входа администратора.

### Privacyverklaring (nl)

Het contactformulier vraagt om je naam, je e-mailadres voor een reactie en je bericht. De site registreert wanneer je bericht is verstuurd en of het is gelezen. De beheerder van het portfolio gebruikt die gegevens om je vraag te behandelen en te beantwoorden. Alleen de ingelogde beheerder hoort toegang te hebben tot berichten, via een beveiligde inbox en HTTPS. De beoogde bewaartermijn is maximaal 90 dagen na ontvangst. Wil je je bericht eerder laten verwijderen? Dien dan via hetzelfde formulier een verzoek in met het oorspronkelijke e-mailadres. Stuur geen gevoelige informatie mee. De site kan je taal- en thema-instellingen bewaren en gebruikt mogelijk een sessiecookie om de beheerder te laten inloggen.

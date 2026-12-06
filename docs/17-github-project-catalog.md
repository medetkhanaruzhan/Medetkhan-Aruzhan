# Reviewed GitHub project catalog

Reviewed 2026-12-06. The owner requested almost all repositories and mini-projects, and confirmed the Scrawl backend and Student Marketplace RBAC/frontend/authentication/authorization/messaging contribution in this chat. All ten public repositories are represented by 20 entries. Repeated lab iterations are grouped. Course collections coexist with individually described mini-projects; these are not twenty independent commercial products.

| Entry | Repository/source | Review basis |
| --- | --- | --- |
| Smart Campus | [smart-campus-practice](https://github.com/medetkhanaruzhan/smart-campus-practice) | README explicitly names repository maintainer, feature author and test reviewer. |
| ProposalAI | [Cloud-computing-for-BigData](https://github.com/medetkhanaruzhan/Cloud-computing-for-BigData) | Repository README/tree and relevant source; feature summary paraphrased. |
| Personal Portfolio | [Medetkhan-Aruzhan](https://github.com/medetkhanaruzhan/Medetkhan-Aruzhan) | This locally implemented and verified portfolio, with hosted release still pending. |
| Web Development Labs | [Web-Dev](https://github.com/medetkhanaruzhan/Web-Dev) | Repository README/tree and relevant source; feature summary paraphrased. |
| Object-Oriented Java | [OOP](https://github.com/medetkhanaruzhan/OOP) | Repository README/tree and relevant source; feature summary paraphrased. |
| Python Practice | [PP2](https://github.com/medetkhanaruzhan/PP2) | Repository README/tree and relevant source; feature summary paraphrased. |
| Scrawl | [Scrawl](https://github.com/medetkhanaruzhan/Scrawl) | Repository stack plus owner-confirmed backend contribution. |
| Student Marketplace | [Student-Marketplace](https://github.com/medetkhanaruzhan/Student-Marketplace) | Public main documents marketplace/listings/PostgreSQL; owner confirms RBAC/frontend/auth/messaging. Main does not independently establish all personal contribution claims. |
| CFO Bot | [Cloud-computing-for-BigData](https://github.com/medetkhanaruzhan/Cloud-computing-for-BigData/tree/main/CFO-bot) | Repository README/tree and relevant source; feature summary paraphrased. |
| Snake | [PP2](https://github.com/medetkhanaruzhan/PP2/tree/main/Lab08) | Repository README/tree and relevant source; feature summary paraphrased. |
| Paint | [PP2](https://github.com/medetkhanaruzhan/PP2/blob/main/Lab08/paint.py) | Repository README/tree and relevant source; feature summary paraphrased. |
| Racer | [PP2](https://github.com/medetkhanaruzhan/PP2/blob/main/Lab08/racer.py) | Repository README/tree and relevant source; feature summary paraphrased. |
| Analog Clock | [PP2](https://github.com/medetkhanaruzhan/PP2/blob/main/Lab07/01.py) | Repository README/tree and relevant source; feature summary paraphrased. |
| Music Player | [PP2](https://github.com/medetkhanaruzhan/PP2/blob/main/Lab07/02.py) | Repository README/tree and relevant source; feature summary paraphrased. |
| PostgreSQL Phonebook | [PP2](https://github.com/medetkhanaruzhan/PP2/blob/main/Lab11/suppliers/phonebook.py) | Repository README/tree and relevant source; feature summary paraphrased. |
| Angular Online Store | [Web-Dev](https://github.com/medetkhanaruzhan/Web-Dev/tree/main/lab5/online-store) | Repository README/tree and relevant source; feature summary paraphrased. |
| Django Shop API | [Web-Dev](https://github.com/medetkhanaruzhan/Web-Dev/tree/main/lab10) | Repository README/tree and relevant source; feature summary paraphrased. |
| CSV Parser | [Cloud-computing-for-BigData](https://github.com/medetkhanaruzhan/Cloud-computing-for-BigData/tree/main/TSIS%202) | Repository README/tree and relevant source; feature summary paraphrased. |
| Availability Engine Practice | [Software-Engineering](https://github.com/medetkhanaruzhan/Software-Engineering) | Repository README/tree and relevant source; feature summary paraphrased. |
| API & Frontend Diagrams | [qwerty](https://github.com/medetkhanaruzhan/qwerty) | Repository README/tree and relevant source; feature summary paraphrased. |

## Content boundaries

Descriptions, summaries and contribution fields are available in en/kk/ru/nl. Proper project names remain unchanged. Human review of translations remains pending. ProposalAI uses rule-based Streamlit generation; no live LLM claim is made. Smart Campus uses fictional rooms and a simulated explanation adapter. The CFO estimator uses repository example prices; no current provider pricing or cloud deployment is claimed. API & Frontend Diagrams is presented narrowly as diagram artifacts.

No repository code is executed by the importer. No student IDs, private documents, music, certificates, portraits or external project screenshots were copied. No invented demo links, grades, commercial experience or skill percentages were added. Project artwork is decorative CSS, not an application screenshot.

## Import and ownership

Run from backend: `.venv/bin/flask --app wsgi import-github-projects`. It imports missing project slugs from `content/github-projects.json`, links technology taxonomy through the existing project_skills table and adds the owner-provided GitHub profile link. Repeating the command inserts zero projects and preserves existing translations, publication state and CMS edits. No schema migration is needed. Existing entries must be edited through the CMS; re-import deliberately does not overwrite them.

The repository-technology category is for project tags and is excluded from both public Skills endpoints and the public content snapshot. Using a technology in a repository does not establish a personal proficiency claim. All personal contribution claims remain limited to evidence or the owner’s statement. No source ownership or third-party license is transferred by linking a repository.

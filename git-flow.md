# Reforge — Git Flow & Branching Strategy

This document outlines the Git branching, commit conventions, and release strategy for the Reforge project.

---

## 1. Branching Model

We follow a structured Git Flow adaptation tailored for continuous integration and delivery.

### Primary Branches

* **`main`**: Represents production-ready code. All code in `main` must be stable, tested, and deployable. Direct commits to `main` are restricted except during repository initialization or hotfixes.
* **`develop`**: The primary integration branch for ongoing development. Feature branches are merged into `develop` after passing code review and automated checks.

### Supporting Branches

* **`feature/<feature-name>`**: Used for developing new features or capabilities.
  * *Example*: `feature/gemini-ai-provider`, `feature/creative-dna-schema`
  * *Source*: `develop` (or `main` during early phases)
  * *Merge target*: `develop`
* **`fix/<bug-description>`**: Used for fixing bugs found during development.
  * *Example*: `fix/ffmpeg-frame-extraction-offset`
  * *Source*: `develop`
  * *Merge target*: `develop`
* **`refactor/<component-name>`**: Used for code refactoring without changing external behavior.
  * *Example*: `refactor/isolate-ai-interfaces`
  * *Source*: `develop`
  * *Merge target*: `develop`
* **`docs/<doc-name>`**: Used for updating documentation.
  * *Example*: `docs/update-rendering-architecture`
  * *Source*: `develop` or `main`
  * *Merge target*: `develop`
* **`chore/<task-name>`**: Maintenance tasks, dependency updates, build configuration.
  * *Example*: `chore/setup-shadcn-ui`

---

## 2. Commit Message Conventions

We enforce **Conventional Commits** (`type(scope): description`) to ensure clear and traceable history.

### Commit Types

* `feat`: A new feature for the user or system.
* `fix`: A bug fix.
* `docs`: Documentation changes only.
* `style`: Code style changes (formatting, missing semi-colons, whitespace).
* `refactor`: Code change that neither fixes a bug nor adds a feature.
* `test`: Adding missing tests or correcting existing tests.
* `chore`: Updating build tasks, dependencies, package manager configs.
* `perf`: Performance improvements.

### Examples

```bash
feat(domain): add CreativeDNA domain model and JSON schema
feat(ai): implement Gemini Flash provider for image analysis
fix(media): resolve frame timestamp calculation in FFmpeg service
docs(architecture): add sequence diagram for video rendering pipeline
chore(deps): add Zod and Radix UI dependencies
```

### Commit Frequency & Integrity

* Commit early and often. Every meaningful advance must result in a commit.
* Each commit must leave the codebase in a building state (no broken syntax or failing types).
* Do NOT combine unrelated changes into a single commit.

---

## 3. Pull Request & Merge Strategy

1. All features and non-trivial fixes require a Pull Request (PR).
2. PR titles should follow Conventional Commits format.
3. PRs must pass automated linting and type checks before merging.
4. Merge strategy: **Squash and Merge** for feature branches into `develop` to keep integration history clean, or **Rebase and Merge** for release branches.

---

## 4. Release Strategy

* Releases are created from `develop` into `main` using semantic versioning (`v0.1.0`, `v0.2.0`, etc.).
* Tagged releases automatically trigger production deployment pipelines.

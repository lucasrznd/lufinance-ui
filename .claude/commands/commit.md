---
description: Create a conventional commit (English) from staged/unstaged changes
---

Analyze the current git state and create a commit following the Conventional Commits standard. All commit messages must be written in English.

## Steps

1. Run the following commands to gather context:
   - `git status` — identify staged and unstaged files
   - `git diff HEAD` — see all pending changes (staged + unstaged)
   - `git log --oneline -5` — review recent commit style and history

2. Analyze the diff and determine:
   - **type**: the category that best describes the change (see table below)
   - **scope** (optional): the feature or area affected — derive from the folder name in `src/features/` or `src/shared/`: `dashboard`, `expenses`, `reserves`, `salary`, `layout`, `shared`, `router`, `storage`
   - **description**: imperative, present tense, lowercase, no trailing period, max 72 chars total on first line
   - **body** (optional): one short paragraph explaining WHY the change was made, only when the description alone is not self-explanatory

3. If `$ARGUMENTS` is provided, treat it as the user's hint or override for the commit message. Validate it against the rules and use it (possibly refined) as the final message.

4. Stage the relevant files with specific `git add <file>` calls. Avoid `git add .` or `git add -A` if there are unrelated or sensitive files present.

5. Execute the commit using a HEREDOC to handle special characters safely:
   ```
   git commit -m "$(cat <<'EOF'
   type(scope): description

   optional body
   EOF
   )"
   ```

6. After committing, run `git log --oneline -3` to confirm the commit was created correctly.

## Commit types

| Type       | When to use                                              |
|------------|----------------------------------------------------------|
| `feat`     | New feature visible to the user                          |
| `fix`      | Bug fix                                                  |
| `refactor` | Code change with no behavior change and no bug fix       |
| `style`    | Formatting, whitespace, CSS tweaks (no logic change)     |
| `chore`    | Dependencies, config files, scripts, tooling             |
| `docs`     | Documentation only                                       |
| `test`     | Adding or updating tests                                 |
| `perf`     | Performance improvement                                  |
| `build`    | Build system, package.json, vite config                  |
| `ci`       | CI/CD pipeline changes                                   |
| `revert`   | Revert a previous commit                                 |

## Format

```
type(scope): description

Optional body explaining WHY (not what).
```

## Rules

- Message in **English only**
- Description uses imperative mood: "add", "fix", "remove" — not "added", "fixes", "removed"
- First line max 72 characters
- Scope in lowercase
- No trailing period on the description
- Never use `--no-verify` or `--no-gpg-sign`
- If there is nothing to commit, clearly inform the user instead of creating an empty commit
- For breaking changes, add `BREAKING CHANGE: <description>` in the footer

# {{repo_name}}

{{service_description}}

| | |
|---|---|
| Owner | `{{owner_team}}` |
| Created by | @{{user_login}} with RepoRoller from `{{template_name}}` |
| Created on | {{timestamp}} |

## How changes land here

1. Open a PR with a [Conventional Commits](https://www.conventionalcommits.org) title,
   e.g. `feat: add greeting endpoint`, and reference a work item in the
   description (`Fixes #12`).
2. **Merge Warden** checks the title, work item, size and WIP state and posts the
   `MergeWarden` check. `main` only accepts squash merges that pass that check.
3. When the PR is merged, **Release Regent** opens or updates a
   `chore(release): x.y.z` PR with the next version and changelog.
4. Merging the release PR creates the `vX.Y.Z` tag and the GitHub release.

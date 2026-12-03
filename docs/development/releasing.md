# Releasing

The [Release workflow](../../.github/workflows/release.yml) follows the package
lifecycle used by
[docusaurus-theme](https://github.com/hoverkraft-tech/docusaurus-theme/blob/main/docs/development/releasing.md),
using the shared Hoverkraft Node.js preparation and release workflows. This
repository contains one public root package and needs no build step.

## Setup

1. Install the release GitHub App on this repository. Supply
   `CI_BOT_APP_CLIENT_ID` as an Actions variable and `CI_BOT_APP_PRIVATE_KEY` as an
   Actions secret, directly or through organization access. The App needs
   contents/actions write and pull requests read permissions. Repository rules
   must allow the App to create its version commits and tags.
2. Before publication, configure npm trusted publishing for
   `@hoverkraft/commitlint-config`, with organization `hoverkraft-tech`, repository
   `commitlint-config`, workflow filename `release.yml`, and no environment
   restriction. Allow direct publication. See
   [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).
   A package maintainer must establish package ownership and the first trusted
   publisher on npm; creating this GitHub repository does not configure npm.
3. Optionally supply `CHANGELOG_SUMMARY` with the complete configuration accepted
   by the shared release workflow. Without it, releases use generated notes without
   an AI summary. Keep credentials in the secret, not in workflow files.

The release workflow uses GitHub OIDC for npm authentication and does not use an
`NPM_TOKEN` secret. The package is public and publication includes provenance.

## Prepare, validate and publish

Run **Actions > Release > Run workflow** on `main`, or let the weekly schedule run.
Leave `force` unchecked for normal Conventional Commit version planning. Force
prepares a new version even without changes; it does not bypass validation.

Preparation updates the root manifest and lockfile, commits the version to `main`,
creates the tag, and dispatches the same workflow at that tag. A default-branch
run with no changes skips publication. Tag runs validate the prepared source using
the same CI as pull requests: policy tests, linting, packing, isolated consumer
validation and an npm publication dry run.

The release job receives the validated tarball artifact from that run. It publishes
those exact bytes without rebuilding or repacking, then publishes GitHub release
notes and the tarball asset. No source changelog file is generated. The separate
`prepare-release.yml` workflow labels pull requests; it does not publish packages.

## Recovery

Rerun failed jobs or dispatch **Release** at the original prepared tag. A tag run
resumes that version instead of planning a new one. Already published npm versions
are recovered and never overwritten. For a source fix, merge it and prepare a new
release from `main`.

See the [shared release guide](https://github.com/hoverkraft-tech/ci-github-nodejs/blob/main/.github/workflows/release.md)
for configuration and recovery details.

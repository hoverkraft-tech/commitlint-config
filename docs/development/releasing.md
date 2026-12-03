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
2. The package must exist on npm before configuring trusted publishing. For a new
   package, complete [the first publication](#first-publication) with an account
   allowed to publish under `@hoverkraft`.
3. Configure npm trusted publishing for
   `@hoverkraft/commitlint-config`, with organization `hoverkraft-tech`, repository
   `commitlint-config`, workflow filename `release.yml`, and no environment
   restriction. Allow direct publication. See
   [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).
   Complete a successful workflow publication within two days to validate the
   configuration. Recovering an existing npm version does not validate OIDC.
   After verification, select "Require two-factor authentication and disallow
   tokens" in the package's publishing access settings.
4. Optionally supply `CHANGELOG_SUMMARY` with the complete configuration accepted
   by the shared release workflow. Without it, releases use generated notes without
   an AI summary. Keep credentials in the secret, not in workflow files.

The release workflow uses GitHub OIDC for npm authentication and does not use an
`NPM_TOKEN` secret. The package is public, and workflow publications include
provenance.

## First publication

Run the Release workflow on `main` to prepare a version and validate its tagged
source. Before the npm package exists, the trusted publishing step cannot succeed.
Keep the prepared version and tag; download the validated package tarball artifact
from that tag's workflow run. Check its package name, version and artifact digest,
and confirm the validation jobs passed before publishing it.

Log in to npm with an account allowed to publish under `@hoverkraft`. Publish the
downloaded tarball, replacing the example path below with the actual artifact:

```sh
npm login
npm publish ./validated-package.tgz --access public --tag latest --ignore-scripts
```

Complete npm's browser authentication when prompted. This manual first publication
does not have GitHub Actions provenance. Wait until npm serves the version and
verify its integrity against the downloaded artifact. Rerun the failed release jobs
at the same tag to recover the published version and finish the GitHub release.

Configure the trusted publisher as described above, then publish the next version
through the workflow to verify OIDC and provenance. Use `force` only when
deliberately preparing a new version without releasable changes.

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

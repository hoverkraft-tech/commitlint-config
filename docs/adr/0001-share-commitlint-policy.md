# ADR 0001: Publish a shared commitlint preset

Status: Accepted

Date: 2026-12-03

## Context

Repositories using shared title workflows still carry different commitlint rules.
On 2026-12-03, the title checks for
[cicada-sense PR 308](https://github.com/cigales-cloud/cicada-sense/actions/runs/46212439632/job/141188919008)
and [Cigales landing-page PR 457](https://github.com/cigales-cloud/landing-page/actions/runs/46031746243/job/140617018398)
rejected generated titles of 138 and 134 characters against a blocking 100-character
limit. Other reported failures came from incompatible application dependencies;
changing commit rules does not resolve those installation failures.

## Decision

Publish `@hoverkraft/commitlint-config` from a dedicated repository. Keep one public
root package and use the standard commitlint `extends` mechanism. The CI workflow
repository consumes the preset and owns its workflow integration, independently
of package versions and npm releases.

Extend the conventional preset with the existing Hoverkraft style-warning policy.
Subject casing and header, body and footer line lengths produce warnings for all
authors. Other severities remain unchanged. Preserve repository overrides without
bot bypasses or custom message rewriting.

Use the package release lifecycle from `docusaurus-theme`: prepare versions and
tags, validate the prepared source and packed package, then publish the exact
validated tarball with OIDC and provenance. Reuse shared release workflows instead
of introducing package-specific release scripts. This JSON preset needs no build,
workspace management or documentation site.

Dependabot configuration remains in consumer repositories, with explicit `build`
prefixes and dependency scopes. Dependabot has no documented remote preset loader.

## Consequences

Consumers review policy upgrades as dependency updates. The preset can be released
without releasing the GitHub Actions collection. Tests verify both the policy and
the installed package entry point.

Style warnings also permit long or capitalized human-written subjects. This is
intentional: Conventional Commits does not impose these limits. Repositories that
promote them to errors accept that generated dependency updates may need attention.

npm ownership and trusted-publisher setup are required before the first release.
Consumer workflows must install their pinned preset before running commitlint.

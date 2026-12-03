# Agent instructions

Follow the organization-wide guidance in
[hoverkraft-tech/.github/AGENTS.md](https://github.com/hoverkraft-tech/.github/blob/main/AGENTS.md).

This repository publishes `@hoverkraft/commitlint-config`. Keep the policy in
`index.json`; repository configuration and tests consume that source. Do not add
bot bypasses, custom message rewriting, or duplicated rule sets.

Use the [validation guide](docs/development/validation.md) for local checks and the
[release guide](docs/development/releasing.md) for versioning and publication.
GitHub Actions documentation is generated with CI Dokumentor; edit workflow
metadata and regenerate it instead of changing generated output by hand.

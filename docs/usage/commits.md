# Commit and pull request policy

Install a published preset and commitlint at the repository root, then commit the
manifest and lockfile:

```bash
npm install --save-dev --save-exact @commitlint/cli @hoverkraft/commitlint-config
```

Use one root commitlint configuration, for example `.commitlintrc.json`:

```json
{
  "extends": ["@hoverkraft/commitlint-config"]
}
```

See commitlint's [shareable configuration reference](https://commitlint.js.org/concepts/shareable-config.html).
Run the same preset version in local hooks, commit checks and pull request checks.

## Blocking rules and warnings

The preset extends `@commitlint/config-conventional` and changes four rule
severities: `subject-case`, `header-max-length`, `body-max-line-length`, and
`footer-max-line-length` become warnings. The line-length threshold stays at 100.
All other rules retain their severities, including errors for unsupported types,
missing subjects, uppercase types, header whitespace and trailing subject periods.

These style warnings apply to every author. There is no bot bypass or message
rewriting. The [Conventional Commits specification](https://www.conventionalcommits.org/en/v1.0.0/)
does not impose a subject case or a character limit. Repository overrides remain
supported, including stricter rules. A blocking length limit can reject generated
dependency titles even when their prefix is configured correctly.

## Local and CI validation

After installing locked dependencies with `npm ci --ignore-scripts`, validate a
message through commitlint or let the repository's commit hook discover the config:

```bash
printf '%s\n' 'build(deps): bump a dependency' | npx --no-install commitlint
```

CI needs the same preset installed before linting. For Hoverkraft's reusable
workflows, follow the
[common commit process](https://github.com/hoverkraft-tech/ci-github-common/blob/main/docs/usage/commits.md)
and select a release supporting this package. The workflow integration is tracked
in [ci-github-common PR 687](https://github.com/hoverkraft-tech/ci-github-common/pull/687).
Without that integration, install the preset before invoking commitlint or the
standalone title action. The existing Super-Linter image supplies the conventional
preset only; extending this package requires installing it in the repository or
including it in a custom lint image.

Keep commitlint strict mode disabled when warnings should remain nonblocking.
Use the validated pull request title for squash commits. Editing the final merge
message can change its validity after the title check.

## Dependabot

Set message options explicitly in every ecosystem entry:

```yaml
commit-message:
  prefix: build
  include: scope
```

The prefix also applies to development dependencies unless `prefix-development`
overrides it. The scope becomes `deps` or `deps-dev`. Keep group names concise
because they appear in titles. See the
[Dependabot options reference](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#commit-message).

Dependabot requires a configuration in each repository's `.github` directory and
has no documented remote `extends` option. Keep ecosystems, directories, schedules
and groups local. This npm preset configures commitlint, not Dependabot.

Generated subjects can be capitalized or longer than 100 characters. The preset
reports those style differences as warnings while keeping conventional errors
blocking. Configuration updates do not rewrite existing commits, and renaming a
pull request changes only its title. Dependency installation or application test
failures need separate fixes.

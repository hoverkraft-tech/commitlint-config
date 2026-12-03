# Hoverkraft commitlint configuration

Shared Conventional Commits policy for commit messages and pull request titles.

Requires Node.js 24 or later. Install a published version with commitlint:

```bash
npm install --save-dev --save-exact @commitlint/cli @hoverkraft/commitlint-config
```

Configure `.commitlintrc.json` at the repository root:

```json
{
  "extends": ["@hoverkraft/commitlint-config"]
}
```

The preset extends `@commitlint/config-conventional`. Subject casing and lines
longer than 100 characters produce warnings. Other conventional rules retain their
severities. The same policy applies to every author, including dependency bots.

- [Usage and Dependabot configuration](docs/usage/commits.md)
- [Development and validation](docs/development/validation.md)
- [Releasing](docs/development/releasing.md)

Licensed under [MIT](LICENSE).

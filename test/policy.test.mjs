import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import lint from "@commitlint/lint";
import load from "@commitlint/load";

const preset = fileURLToPath(new URL("../index.json", import.meta.url));
const config = await load({ extends: [preset] });

const cases = [
	["feature", "feat: add a validator", [], []],
	["breaking change", "feat(api)!: require a release tag", [], []],
	[
		"capitalized dependency update",
		"build(deps): Bump a dependency",
		[],
		["subject-case"],
	],
	["long header", "fix: ".padEnd(101, "x"), [], ["header-max-length"]],
	[
		"missing prefix",
		"update dependencies",
		["subject-empty", "type-empty"],
		[],
	],
	["missing subject", "fix:", ["subject-empty", "type-empty"], []],
	[
		"unknown type with a style warning",
		"unknown: Bump a dependency",
		["type-enum"],
		["subject-case"],
	],
	[
		"uppercase type",
		"FIX: update dependencies",
		["type-case", "type-enum"],
		[],
	],
	["trailing period", "fix: update dependencies.", ["subject-full-stop"], []],
	["header whitespace", "fix: update dependencies ", ["header-trim"], []],
	[
		"long body and footer",
		`build(deps): update dependencies\n\n${"dependency details ".repeat(10)}\n\nBREAKING CHANGE: ${"migration details ".repeat(10)}`,
		[],
		["body-max-line-length", "footer-max-line-length"],
	],
];

for (const [name, message, errors, warnings] of cases) {
	test(name, async () => {
		const result = await lint(message, config.rules, {
			parserOpts: config.parserPreset?.parserOpts,
			defaultIgnores: false,
		});
		assert.equal(result.valid, errors.length === 0);
		assert.deepEqual(result.errors.map(({ name }) => name).sort(), errors);
		assert.deepEqual(result.warnings.map(({ name }) => name).sort(), warnings);
	});
}

test("repository overrides can keep a blocking length limit", async () => {
	const strict = await load({
		extends: [preset],
		rules: { "header-max-length": [2, "always", 100] },
	});
	const result = await lint(
		"build(deps): Bump a dependency ".padEnd(101, "x"),
		strict.rules,
		{
			parserOpts: strict.parserPreset?.parserOpts,
			defaultIgnores: false,
		},
	);
	assert.equal(result.valid, false);
	assert.deepEqual(
		result.errors.map(({ name }) => name),
		["header-max-length"],
	);
	assert.deepEqual(
		result.warnings.map(({ name }) => name),
		["subject-case"],
	);
});

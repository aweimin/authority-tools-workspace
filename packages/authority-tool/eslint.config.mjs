import tseslint from "typescript-eslint";

export default tseslint.config(
	{
		ignores: ["dist/**", "out/**", "cc/**", "node_modules/**", "**/*.d.ts"],
	},
	...tseslint.configs.recommended,
	{
		files: ["src/**/*.ts"],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: "module",
		},
		rules: {
			"@typescript-eslint/naming-convention": "warn",
			curly: "warn",
			eqeqeq: "warn",
			"no-throw-literal": "warn",
			semi: "warn",
		},
	}
);

import { defineConfig } from "@rsbuild/core";

export default defineConfig({
	source: {
		entry: {
			extension: "./src/extension.ts",
		},
	},
	output: {
		target: "node",
		// VS Code loads extensions with require(), so the bundle must be CommonJS.
		module: false,
		// Node targets are not minified by default in production.
		minify: { js: true },
		distPath: {
			root: "dist",
			js: ".",
			jsAsync: ".",
		},
		filename: {
			js: "[name].js",
		},
		// 'vscode' only exists inside the extension host at runtime.
		externals: {
			vscode: "commonjs vscode",
		},
		sourceMap: {
			js: "nosources-source-map",
		},
		// dist/webview holds prebuilt, checked-in webview assets.
		cleanDistPath: false,
	},
});

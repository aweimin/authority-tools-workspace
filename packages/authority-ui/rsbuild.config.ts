import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginSvgr } from "@rsbuild/plugin-svgr";
import { pluginSass } from "@rsbuild/plugin-sass";
import path from "path";
import fs from "fs";
const dirName = __dirname;
const srcSubDirs = fs
	.readdirSync(`${dirName}/src`)
	.filter((name: string) => name !== "node_modules" && fs.statSync(`${dirName}/src/${name}`).isDirectory());

export default defineConfig({
	plugins: [pluginReact(), pluginSvgr({ mixedImport: true }), pluginSass()],
	html: {
		template: "./public/index.html",
	},
	output: {
		distPath: {
			root: "build",
			html: "./",
		},
		assetPrefix: "./",
	},
	resolve: {
		alias: {
			"~/": path.resolve(dirName, "./src/"),
			...srcSubDirs.reduce((acc: any, cur: string) => {
				acc[`~/${cur}`] = path.resolve(dirName, `./src/${cur}`);
				return acc;
			}, {}),
		},
	},
	server: {
		publicDir: [
			{
				name: path.join(dirName, "public"),
			},
		],
	},
});

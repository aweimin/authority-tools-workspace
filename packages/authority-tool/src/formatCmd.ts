import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";
import { exec } from "child_process";

let filePath: string = "";
let packagePath: string = "";
const setFilePath = (file: string) => {
	filePath = file;
};

const findPackage = (file: string): void => {
	const st = fs.existsSync(path.resolve(file, "package.json"));
	if (st && file.indexOf("stoneOSUI") === -1) {
		packagePath = file;
	} else {
		const tmp = path.dirname(file);
		if (tmp !== file) {
			findPackage(tmp);
		}
	}
};
const isInstalled = (file: string) => {
	return fs.existsSync(path.resolve(file, "node_modules", "prettier"));
};
const existsLocalModules = (file: string) => {
	return fs.existsSync(path.resolve(file, "..", "node_modules_format"));
};

const runCmd = async () => {
	packagePath = "";
	findPackage(filePath);
	if (!packagePath) {
		vscode.window.showInformationMessage("没有找到package.json, 请检查目录是否正确 ");
		return "请检查目录是否正确";
	}
	const installed = isInstalled(packagePath);
	if (!installed) {
		if (existsLocalModules(packagePath)) {
			await copyLocalModules();
		} else {
			await runInstall();
		}
		await check();
	}
	await runFormat();
	return "ok";
};

const check = async (): Promise<void> => {
	return new Promise((resolve) => {
		let attempts = 0;
		const tId = setInterval(() => {
			attempts += 1;
			if (isInstalled(packagePath) || attempts >= 60) {
				clearInterval(tId);
				resolve();
			}
		}, 1000);
	});
};

const runFormat = async (): Promise<void> => {
	return new Promise((resolve) => {
		setTimeout(() => {
			exec("npm run format > format.log", { cwd: packagePath });
			setTimeout(resolve, 1000);
		}, 2000);
	});
};
const runInstall = async () => {
	return exec("npm install > install.log", { cwd: packagePath });
};
const copyLocalModules = async () => {
	exec("mkdir node_modules", { cwd: packagePath });
	const source = path.resolve(packagePath, "..", "node_modules_format");
	const target = path.resolve(packagePath, "node_modules");
	const copy = `xcopy /S /E /Y "${source}" "${target}" > copy.log`;
	return exec(copy, { cwd: packagePath });
};

export { setFilePath, runCmd };

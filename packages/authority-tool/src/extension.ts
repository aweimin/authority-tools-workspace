// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";
import { setFilePath } from "./file";
import { VscodeResponse, VscodeRequest } from "./DataType";
import { route } from "./route";
import { sorts } from "./jsonSort";
import * as checkFile from "./checkFile";
import * as formatCmd from "./formatCmd";
/**
 * 从某个HTML文件读取能被Webview加载的HTML内容
 * @param {*} context 上下文
 * @param {*} templatePath 相对于插件根目录的html文件相对路径
 */
const getWebViewContent = (
	context: vscode.ExtensionContext,
	templatePath: string,
	webview: vscode.Webview
) => {
	const resourcePath = path.join(context.extensionPath, templatePath);
	let html = fs.readFileSync(resourcePath, "utf-8");
	// vscode不支持直接加载本地资源，需要替换成其专有路径格式，这里只是简单的将样式和JS的路径替换
	// html = html.replace(/(<link.+?href="|<script.+?src="|<iframe.+?src="|<img.+?src=")(.+?)"/g, (m, $1, $2) => {
	// 	const url =
	//
	// 		vscode.Uri.file(path.resolve(dirPath, "." + $2))
	// 			.with({ scheme: "vscode-file" })
	// 			.toString();
	// 	return $1 + url + '"';
	// });
	html = html.replace(
		/(<link.+?href="|<script.+?src="|<iframe.+?src="|<img.+?src=")(.+?)"/g,
		(m, $1, $2) => {
			const url = vscode.Uri.joinPath(context.extensionUri, "dist/webview", $2);
			return $1 + webview.asWebviewUri(url) + '"';
		}
	);
	return html;
};

const showStatError = (err: NodeJS.ErrnoException | null, fsPath: string) => {
	vscode.window.showErrorMessage(`无法访问 ${fsPath}: ${err?.message ?? "未知错误"}`);
};

// this method is called when your extension is activated
// your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	// Track open webviews so VS Code theme changes can be broadcast to all of them.
	const activePanels = new Set<vscode.WebviewPanel>();
	const broadcastTheme = (kind: vscode.ColorThemeKind) => {
		for (const panel of activePanels) {
			void panel.webview.postMessage({ type: "vscode-theme", kind });
		}
	};
	context.subscriptions.push(
		vscode.window.onDidChangeActiveColorTheme((colorTheme) => {
			broadcastTheme(colorTheme.kind);
		})
	);
	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	// console.log('Congratulations, your extension "authority-tool" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	const authority = vscode.commands.registerCommand("aweimin.webview.authority", (uri: vscode.Uri | undefined) => {
		// The code you place here will be executed every time your command is executed
		// Display a message box to the user
		// vscode.window.showInformationMessage("Hello World from wangzhen!");
		if (uri) {
			const { fsPath } = uri;
			// if (!fsPath.endsWith(".json")) {
			// 	return;
			// }
			// const fileName = path.basename(fsPath);

			fs.stat(fsPath, function (err, stats) {
				if (err || !stats) {
					showStatError(err, fsPath);
					return;
				}
				let filePath = "";
				if (stats.isDirectory()) {
					filePath = fsPath;
				} else {
					// return;
					filePath = path.dirname(fsPath);
				}
				const fileName = path.basename(filePath);
				setFilePath(filePath);
				const panel = vscode.window.createWebviewPanel(
					"Authority", // viewType
					"Authority " + fileName, // 视图标题
					vscode.ViewColumn.One, // 显示在编辑器的哪个部位
					{
						enableScripts: true, // 启用JS，默认禁用
						retainContextWhenHidden: true, // webview被隐藏时保持状态，避免被重置
						localResourceRoots: [
							vscode.Uri.joinPath(context.extensionUri, "dist"),
							// vscode.Uri.joinPath(extensionUri, 'dist'),
						],
					}
				);

				panel.webview.html = getWebViewContent(
					context,
					"dist/webview/index.html",
					panel.webview
				);
				activePanels.add(panel);
				void panel.webview.postMessage({
					type: "vscode-theme",
					kind: vscode.window.activeColorTheme.kind,
				});
				const handleMessage = (request: VscodeRequest) => {
					const response: VscodeResponse = { seq: request.seq };
					route(request)
						.then((body) => {
							response.body = body;
							sendMessage(response);
						})
						.catch((error: unknown) => {
							response.body = {
								success: false,
								error: error instanceof Error ? error.message : String(error),
							};
							sendMessage(response);
						});
				};
				const sendMessage = (message: VscodeResponse) => {
					panel.webview.postMessage(message);
				};
				panel.webview.onDidReceiveMessage(handleMessage, null, context.subscriptions);
				// 参考 https://blog.csdn.net/yehuozhili/article/details/111224295
				panel.onDidDispose(
					() => {
						activePanels.delete(panel);
						panel.dispose();
					},
					null,
					context.subscriptions
				);
			});
		}
	});
	const jsonsort = vscode.commands.registerCommand("aweimin.webview.jsonsort", (uri: vscode.Uri | undefined) => {
		if (uri) {
			const { fsPath } = uri;

			fs.stat(fsPath, (err, stats) => {
				if (err || !stats) {
					showStatError(err, fsPath);
					return;
				}
				const files: string[] = [];
				if (stats.isDirectory()) {
					const filesTmp = fs.readdirSync(fsPath);
					filesTmp.forEach((filetmp) => {
						const tmp = path.join(fsPath, filetmp);
						const statsSub = fs.statSync(tmp);
						if (statsSub.isFile()) {
							files.push(tmp);
						} else {
						}
					});
				} else {
					files.push(fsPath);
				}
				const lastFiles = files.filter((file) => path.extname(file) === ".json");
				sorts(lastFiles);
				vscode.window.showInformationMessage("successfully");
			});
		}
	});
	const filecheck = vscode.commands.registerCommand("aweimin.webview.filecheck", (uri: vscode.Uri | undefined) => {
		if (uri) {
			const { fsPath } = uri;

			fs.stat(fsPath, (err, stats) => {
				if (err || !stats) {
					showStatError(err, fsPath);
					return;
				}
				let tmpPath = "";
				if (stats.isDirectory()) {
					tmpPath = fsPath;
				} else {
					tmpPath = path.dirname(fsPath);
				}
				checkFile.setFilePath(tmpPath);
				const str = checkFile.find();
				vscode.window.showInformationMessage(
					"Report successfully! Please view the file: " + str
				);
			});
		}
	});
	const format = vscode.commands.registerCommand("aweimin.webview.format", (uri: vscode.Uri | undefined) => {
		if (uri) {
			const { fsPath } = uri;

			fs.stat(fsPath, (err, stats) => {
				if (err || !stats) {
					showStatError(err, fsPath);
					return;
				}
				let tmpPath = "";
				if (stats.isDirectory()) {
					tmpPath = fsPath;
				} else {
					tmpPath = path.dirname(fsPath);
				}
				formatCmd.setFilePath(tmpPath);
				formatCmd
					.runCmd()
					.then((str) => {
						vscode.window.showInformationMessage("Format successfully! " + str);
					})
					.catch((error: unknown) => {
						vscode.window.showErrorMessage(
							"Format failed: " + (error instanceof Error ? error.message : String(error))
						);
					});
			});
		}
	});

	context.subscriptions.push(authority);
	context.subscriptions.push(jsonsort);
	context.subscriptions.push(filecheck);
	context.subscriptions.push(format);
}

export function deactivate() {}

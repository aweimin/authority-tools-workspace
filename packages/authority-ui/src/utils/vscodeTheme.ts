export type VscodeThemeMode = "light" | "dark";

/** vscode.ColorThemeKind: Light = 1, Dark = 2, HighContrast = 3, HighContrastLight = 4 */
const mapColorThemeKind = (kind: unknown): VscodeThemeMode =>
	kind === 2 || kind === 3 ? "dark" : "light";

/** VS Code automatically adds theme classes to webview body. */
export const getModeFromBody = (): VscodeThemeMode => {
	const classes = document.body.classList;
	if (classes.contains("vscode-high-contrast-light")) {
		return "light";
	}
	return classes.contains("vscode-dark") || classes.contains("vscode-high-contrast")
		? "dark"
		: "light";
};

/** Subscribe to both extension theme messages and VS Code body class updates. */
export const subscribeVscodeTheme = (
	callback: (mode: VscodeThemeMode) => void
): (() => void) => {
	const onMessage = (event: MessageEvent) => {
		const data = event.data as { type?: unknown; kind?: unknown } | null;
		if (data?.type === "vscode-theme") {
			callback(mapColorThemeKind(data.kind));
		}
	};
	window.addEventListener("message", onMessage);

	const observer = new MutationObserver(() => callback(getModeFromBody()));
	observer.observe(document.body, {
		attributes: true,
		attributeFilter: ["class", "data-vscode-theme-id"],
	});

	callback(getModeFromBody());
	return () => {
		window.removeEventListener("message", onMessage);
		observer.disconnect();
	};
};

import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { HashRouter as Router } from "react-router";
import "./index.css";
import "./scss/index";
import App from "./page/App";
import zh_CN from "antd/lib/locale/zh_CN";
import { ConfigProvider } from "antd";
import { store } from "./store";
import "./utils/tooltip";
import { buildTheme } from "./utils/theme";
import {
	getModeFromBody,
	subscribeVscodeTheme,
	type VscodeThemeMode,
} from "./utils/vscodeTheme";

const Root = () => {
	const [mode, setMode] = useState<VscodeThemeMode>(() => getModeFromBody());
	useEffect(() => subscribeVscodeTheme(setMode), []);
	return (
		<Router>
			<Provider store={store}>
				<ConfigProvider locale={zh_CN} theme={buildTheme(mode)}>
					<App />
				</ConfigProvider>
			</Provider>
		</Router>
	);
};

const container = document.getElementById("root");
const root = createRoot(container as Element);
root.render(
	<React.StrictMode>
		<Root />
	</React.StrictMode>
);

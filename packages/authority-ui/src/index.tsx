import React from "react";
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
import reportWebVitals from "./reportWebVitals";
import theme from "./utils/theme";

const container = document.getElementById("root");
const root = createRoot(container as Element);
root.render(
	<React.StrictMode>
		<Router>
			<Provider store={store}>
				<ConfigProvider locale={zh_CN} theme={theme}>
					<App />
				</ConfigProvider>
			</Provider>
		</Router>
	</React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

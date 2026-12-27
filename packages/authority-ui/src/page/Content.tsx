import styles from "./style/index.module.scss";
import { Navigate, Route, Routes } from "react-router";
import Tool from "./tool";

const Content = () => {
	return (
		<div className={styles.appContent}>
			<Routes>
				<Route path="/" element={<Tool />} />
				<Route path="*" element={<Navigate to={"/"} replace />} />
			</Routes>
		</div>
	);
};
export default Content;

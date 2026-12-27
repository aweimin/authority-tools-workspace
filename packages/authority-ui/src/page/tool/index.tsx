import { Tabs } from "antd";
import AuthorityTable from "./AuthorityTable";
import styles from "./style/index.module.scss";

const Tool = () => {
	const contentList = [
		{
			key: "group-rule",
			label: "Group Rule",
			children: <AuthorityTable dataType="group" />,
		},
		{
			key: "module-rule",
			label: "Module Rule",
			children: <AuthorityTable dataType="module" />,
		},
		{
			key: "url-rule",
			label: "URL Rule",
			children: <AuthorityTable dataType="url" />,
		},
	];
	return (
		<div className={styles.tool}>
			<Tabs defaultActiveKey="group-rule" size="small" items={contentList}></Tabs>
		</div>
	);
};

export default Tool;

import { Drawer, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getRefModuleURLData } from "./Action";
import { RefModuleURL, RefModuleURLProps } from "./DataType";
import styles from "./style/index.module.scss";

const columns: ColumnsType<RefModuleURL> = [
	{
		title: "URL",
		dataIndex: "url",
		key: "url",
		width: 500,
		fixed: "left",
	},
];

const RefModuleURLTable = (props: RefModuleURLProps) => {
	const { record, open, onClose } = props;

	const dispatch: any = useDispatch();
	const stateId = `ref-module-url-data`;
	const dataSource = useSelector((state: any) => {
		if (state.data && state.data[stateId]) {
			const data = state.data[stateId];
			if (data.success) {
				return data.result || [];
			}
			return [];
		} else {
			return [];
		}
	});

	const getData = useCallback(() => {
		const query: string | undefined = "refModule=" + encodeURIComponent(record.name);
		const action: any = getRefModuleURLData(stateId, query);
		if (action) {
			dispatch(action);
		}
	}, [dispatch, record.name, stateId]);

	useEffect(() => {
		if (open) {
			getData();
		}
	}, [getData, open]);

	return (
		<Drawer open={open} onClose={onClose} width={600}>
			<div className={styles.tarbar}>Module Name : {record.name}</div>
			<Table columns={columns} dataSource={dataSource} size="small" scroll={{ y: 440 }} />
		</Drawer>
	);
};

export default RefModuleURLTable;

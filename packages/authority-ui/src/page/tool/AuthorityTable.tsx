import { Button, Input, message, Modal, Space, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
	deleteModuleData,
	deleteRefData,
	deleteURLData,
	getModuleData,
	getRefData,
	getURLData,
	reportURL,
} from "./Action";
import { Authority, TableProps } from "./DataType";
import EditAuthority from "./EditAuthority";
import ModuleSelect from "./ModuleSelect";
import RefModuleURLTable from "./RefModuleURLTable";
import { getColor } from "./RoleSelect";
import styles from "./style/index.module.scss";
import { DataState } from "../../object";

const reader = (props: string | string[] = "") => {
	if (!props) {
		return "";
	}
	if (typeof props === "string") {
		return <Tag color={getColor(props, 0)}>{props}</Tag>;
	} else {
		return (
			<div className={`${styles.tags} not-tip`}>
				{props.map((str, index) => {
					return (
						<Tag key={`${str}-${index}`} color={getColor(str, index)}>
							{str}
						</Tag>
					);
				})}
			</div>
		);
	}
};
const columns: ColumnsType<Authority> = [
	{
		title: "Name",
		dataIndex: "name",
		key: "name",
		width: 240,
		fixed: "left",
	},
	{
		title: "Description",
		dataIndex: "description",
		key: "description",
		width: 180,
	},
	{
		title: "Ref Group",
		dataIndex: "refGroup",
		key: "group",
		width: 200,
	},
	{
		title: "Ref Module",
		dataIndex: "refModule",
		key: "module",
		width: 140,
	},
	{
		title: "PID",
		dataIndex: "pid",
		key: "pid",
		width: 140,
	},
	{
		title: "Standard",
		children: [
			{
				title: "GET",
				dataIndex: "standard.get",
				key: "standard.get",
				width: 240,
				render: (value, record) => {
					return reader(record.standard?.get);
				},
			},
			{
				title: "POST",
				dataIndex: "standard.post",
				key: "standard.post",
				width: 160,
				render: (value, record) => {
					return reader(record.standard?.post);
				},
			},
			{
				title: "PUT",
				dataIndex: "standard.put",
				key: "standard.put",
				width: 160,
				render: (value, record) => {
					return reader(record.standard?.put);
				},
			},
			{
				title: "DELETE",
				dataIndex: "standard.delete",
				key: "standard.delete",
				width: 160,
				render: (value, record) => {
					return reader(record.standard?.delete);
				},
			},
		],
	},
	{
		title: "Shemi",
		children: [
			{
				title: "GET",
				dataIndex: "shemi.get",
				key: "shemi.get",
				width: 160,
				render: (value, record) => {
					return reader(record.shemi?.get);
				},
			},
			{
				title: "POST",
				dataIndex: "shemi.post",
				key: "shemi.post",
				width: 160,
				render: (value, record) => {
					return reader(record.shemi?.post);
				},
			},
			{
				title: "PUT",
				dataIndex: "shemi.put",
				key: "shemi.put",
				width: 160,
				render: (value, record) => {
					return reader(record.shemi?.put);
				},
			},
			{
				title: "DELETE",
				dataIndex: "shemi.delete",
				key: "shemi.delete",
				width: 160,
				render: (value, record) => {
					return reader(record.shemi?.delete);
				},
			},
		],
	},
	{
		title: "Guodian",
		children: [
			{
				title: "GET",
				dataIndex: "guodian.get",
				key: "guodian.get",
				width: 160,
				render: (value, record) => {
					return reader(record.guodian?.get);
				},
			},
			{
				title: "POST",
				dataIndex: "guodian.post",
				key: "guodian.post",
				width: 160,
				render: (value, record) => {
					return reader(record.guodian?.post);
				},
			},
			{
				title: "PUT",
				dataIndex: "guodian.put",
				key: "guodian.put",
				width: 160,
				render: (value, record) => {
					return reader(record.guodian?.put);
				},
			},
			{
				title: "DELETE",
				dataIndex: "guodian.delete",
				key: "standard.delete",
				width: 160,
				render: (value, record) => {
					return reader(record.guodian?.delete);
				},
			},
		],
	},
];
const urlColumns = columns
	.map((item) => {
		return { ...item };
	})
	.filter((item: any) => item.dataIndex !== "description");
urlColumns.forEach((item: any) => {
	if (item.dataIndex === "name") {
		item.width = 300;
	}
});
const groupdColumns = columns.filter(
	(item: any) => item.dataIndex !== "refModule" && item.dataIndex !== "pid" && item.dataIndex !== "refGroup"
);

const moduleColumns = columns.filter((item: any) => item.dataIndex !== "pid" && item.dataIndex !== "refModule");
const initData: Authority = {
	key: 0,
	name: "",
	standard: {},
	type: "custom",
};

// const d: any = {
// 	"/rest/api/edit_password": {
// 		ref: "whilelist_edit_password",
// 	},
// 	"/rest/api/login": {
// 		ref: "whilelist_login",
// 	},
// 	"/rest/api/logout": {
// 		ref: "whilelist_logout",
// 	},
// 	"/rest/api/password_policy": {
// 		ref: "whilelist_read_only",
// 	},
// 	"/rest/api/sso": {
// 		ref: "whilelist_login",
// 	},
// 	"/rest/before_login": {
// 		ref: "whilelist_read_only",
// 	},
// 	"/rest/captcha": {
// 		ref: "whilelist_read_only",
// 	},
// 	"/rest/doc/login": {
// 		ref: "whilelist_login",
// 	},
// 	"/rest/edit_password": {
// 		ref: "whilelist_edit_password",
// 	},
// };
// const keys = Object.keys(d);
// const dataSource: AuthorityType[] = keys.map((key) => {
// 	const a: any = d[key];
// 	return {
// 		name: key,
// 		key: key,
// 		standard: { get: ["admin", "operator", "auditor", "admin-read-only"] },
// 		...a,
// 	};
// });
const AuthorityTable = (props: TableProps) => {
	const { dataType } = props;
	const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
	const [open, setOpen] = useState(false);
	const [refVisible, setRefVisible] = useState(false);
	const [isEdit, setIsEdit] = useState(false);
	const [editKey, setEditKey] = useState("");
	const [search, setSearch] = useState("");
	const [module, setModule] = useState("");
	const [selectItem, setSelectItem] = useState(initData);
	const dispatch: any = useDispatch();
	const stateId = `user-defined-${dataType}-data`;
	const dataSource = useSelector((state: DataState) => {
		return state?.data?.[stateId]?.result ?? [];
	});

	const getData = useCallback(() => {
		let query: string | undefined = undefined;
		const arr: string[] = [];
		if (search) {
			arr.push("name=" + encodeURIComponent(search));
		}
		if (module) {
			arr.push("refModule=" + encodeURIComponent(module));
		}
		if (arr.length > 0) {
			query = arr.join("&");
		}
		let action: any;
		switch (dataType) {
			case "group": {
				action = getRefData(stateId, query);
				break;
			}
			case "module": {
				action = getModuleData(stateId, query);
				break;
			}
			case "url": {
				action = getURLData(stateId, query);
				break;
			}
		}
		if (action) {
			dispatch(action);
		}
	}, [dataType, dispatch, module, search, stateId]);

	useEffect(() => {
		getData();
	}, [getData]);
	const onSearch = (value: string) => {
		setSearch(value);
	};

	const onClose = () => {
		setOpen(false);
		getData();
	};
	const onRefClose = () => {
		setRefVisible(false);
	};
	const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
		// console.log("selectedRowKeys changed: ", selectedRowKeys);
		setSelectedRowKeys(newSelectedRowKeys);
	};

	const rowSelection = {
		selectedRowKeys,
		onChange: onSelectChange,
	};
	const addHandler = () => {
		setEditKey(Math.random() * 100000 + "");
		const item: Authority = { ...initData };
		if (dataType === "group") {
			item.type = "custom";
		} else {
			item.type = "group";
		}
		setSelectItem(item);
		setIsEdit(false);
		setOpen(true);
	};
	const editHandler = () => {
		setEditKey(Math.random() * 100000 + "");
		const tmp: Authority[] = dataSource.filter((item: any) => item.key === selectedRowKeys[0]);
		if (tmp.length > 0) {
			const record = tmp[0];
			const item: Authority = { ...record };
			if (dataType === "group") {
				item.type = "custom";
			} else {
				if (record.refModule) {
					item.type = "module";
				} else if (record.refGroup) {
					item.type = "group";
				} else {
					item.type = "custom";
				}
			}
			setSelectItem(item);
		}
		setIsEdit(true);
		setOpen(true);
	};
	const deleteData = () => {
		let action: any;
		switch (dataType) {
			case "group": {
				action = deleteRefData(selectedRowKeys);
				break;
			}
			case "module": {
				action = deleteModuleData(selectedRowKeys);
				break;
			}
			case "url": {
				action = deleteURLData(selectedRowKeys);
				break;
			}
		}
		if (action) {
			dispatch(action)
				.then(() => {
					getData();
					setSelectedRowKeys([]);
					message.success("delete success");
				})
				.catch(() => {
					message.error("delete error");
				});
		}
	};
	const deleteHandler = () => {
		Modal.confirm({
			title: `Are you sure delete the item  ${selectedRowKeys.length > 1 ? "s" : ""}  ?`,
			// icon: <ExclamationCircleOutlined />,
			content: selectedRowKeys.join(","),
			okText: "Yes",
			okType: "danger",
			cancelText: "No",
			onOk: deleteData,
			onCancel: () => {
				// console.log("Cancel");
			},
		});
	};

	const refUrlHandler = () => {
		const tmp: Authority[] = dataSource.filter((item: any) => item.key === selectedRowKeys[0]);
		if (tmp.length > 0) {
			const record = tmp[0];
			const item: Authority = { ...record };
			setSelectItem(item);
		}
		setRefVisible(true);
	};
	const reportHandler = () => {
		const action: any = reportURL();

		if (action) {
			dispatch(action)
				.then(() => {
					message.success("report success");
				})
				.catch(() => {
					message.error("report error");
				});
		}
	};
	const deleteEnable = selectedRowKeys.length > 0;
	const editEnable = selectedRowKeys.length === 1;
	return (
		<div>
			<div className={styles.tarbar}>
				<Space>
					<Button type="primary" onClick={addHandler} size="small">
						Add
					</Button>
					<Button type="primary" disabled={!editEnable} size="small" onClick={editHandler}>
						Edit
					</Button>
					<Button type="primary" disabled={!deleteEnable} size="small" onClick={deleteHandler}>
						Delete
					</Button>

					{dataType === "module" && (
						<Button type="primary" disabled={!editEnable} size="small" onClick={refUrlHandler}>
							Ref URL
						</Button>
					)}
					{dataType === "url" && (
						<Button type="primary" size="small" onClick={reportHandler}>
							Report
						</Button>
					)}
				</Space>
				<div className={styles.space}></div>
				<Space>
					{dataType === "url" && (
						<>
							Module
							<ModuleSelect style={{ width: 200 }} allowClear size="middle" onChange={setModule} />
						</>
					)}
					<div className={styles.search}>
						<Input.Search
							placeholder="input search name"
							allowClear
							enterButton="Search"
							size="small"
							onSearch={onSearch}
						/>
					</div>
				</Space>
			</div>

			<Table
				columns={dataType === "url" ? urlColumns : dataType === "module" ? moduleColumns : groupdColumns}
				onRow={(record) => {
					return {
					onClick: () => {
						// const index = selectedRowKeys.indexOf(record.key);
							// let tmp: React.Key[] = [];
							// if (index > -1) {
							// 	tmp = selectedRowKeys.filter((key) => key !== record.key);
							// } else {
							// 	tmp = [...selectedRowKeys, record.key];
							// }
							setSelectedRowKeys([record.key]);
						},
					};
				}}
				dataSource={dataSource}
				// pagination={{ pageSize: 50 }}
				size="small"
				rowSelection={rowSelection}
				scroll={{ y: 440 }}
			/>
			<EditAuthority
				onClose={onClose}
				open={open}
				key={editKey}
				isEdit={isEdit}
				record={selectItem}
				dataType={dataType}
			/>
			{dataType === "module" && (
				<RefModuleURLTable record={selectItem} open={refVisible} onClose={onRefClose}></RefModuleURLTable>
			)}
		</div>
	);
};

export default AuthorityTable;

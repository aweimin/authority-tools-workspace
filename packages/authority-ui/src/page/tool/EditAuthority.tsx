import { Button, Collapse, Drawer, Form, Input, message, Radio, Space } from "antd";
import { useDispatch } from "react-redux";
import { postModuleData, postRefData, postURLData, putModuleData, putRefData, putURLData } from "./Action";
import { EditProps } from "./DataType";
import GroupSelect from "./GroupSelect";
import RoleSelect from "./RoleSelect";
import ModuleSelect from "./ModuleSelect";
import styles from "./style/index.module.scss";

const layout = {
	labelCol: { span: 4 },
	wrapperCol: { span: 20 },
};
const tailLayout = {
	wrapperCol: { offset: 17, span: 7 },
};
const inputLayout = {
	wrapperCol: { span: 19 },
};

const EditView = (props: EditProps) => {
	const { onClose, open, isEdit, record, dataType } = props;
	const [form] = Form.useForm();
	const dispatch: any = useDispatch();

	// const onGenderChange = (value: string) => {
	// 	switch (value) {
	// 		case "male":
	// 			form.setFieldsValue({ note: "Hi, man!" });
	// 			return;
	// 		case "female":
	// 			form.setFieldsValue({ note: "Hi, lady!" });
	// 			return;
	// 		case "other":
	// 			form.setFieldsValue({ note: "Hi there!" });
	// 	}
	// };

	const onFinish = (values: any) => {
		const tmp = { ...record, ...values };
		// console.log(tmp);
		// console.log(values);
		let action: any;
		switch (dataType) {
			case "group": {
				action = isEdit ? putRefData(tmp) : postRefData(tmp);
				break;
			}
			case "module": {
				action = isEdit ? putModuleData(tmp) : postModuleData(tmp);
				break;
			}
			case "url": {
				action = isEdit ? putURLData(tmp) : postURLData(tmp);
				break;
			}
		}
		if (action) {
			if (isEdit) {
				dispatch(action)
					.then(() => {
						onClose();
						message.success("update success");
					})
					.catch(() => {
						message.error("update error");
					});
			} else {
				dispatch(action)
					.then(() => {
						onClose();
						message.success("add success");
					})
					.catch(() => {
						message.error("add error");
					});
			}
		}
	};

	// const onReset = () => {
	//   form.resetFields();
	// };

	// console.log(record);
	return (
		<Drawer
			onClose={onClose}
			open={open}
			title={`Configuration ${
				dataType === "group" ? "Group" : dataType === "module" ? "Module" : "URL"
			} Authority`}
			width={720}
			className={styles.tool}
		>
			<Form {...layout} form={form} name="authority" onFinish={onFinish} size="middle" initialValues={record}>
				<Form.Item
					name="name"
					label="Name"
					{...inputLayout}
					rules={[{ required: true, message: "Please input name!" }]}
				>
					<Input disabled={isEdit} showCount maxLength={64} placeholder="Please input name!" />
				</Form.Item>
				{dataType === "url" && (
					<Form.Item name="pid" label="PID" {...inputLayout}>
						<Input placeholder="Please input PID!" showCount maxLength={64} />
					</Form.Item>
				)}
				{dataType === "module" && (
					<Form.Item name="description" label="Description" {...inputLayout}>
						<Input placeholder="Please input Description!" showCount maxLength={64} />
					</Form.Item>
				)}
				{dataType === "group" ? (
					<Form.Item name="description" label="Description" {...inputLayout}>
						<Input.TextArea showCount maxLength={128} />
					</Form.Item>
				) : (
					<Form.Item name="type" label="Type" {...inputLayout}>
						<Radio.Group>
							<Radio.Button value={"group"}>Reference Group</Radio.Button>
							{dataType === "url" && <Radio.Button value={"module"}>Reference Module</Radio.Button>}
							<Radio.Button value={"custom"}>User-defined</Radio.Button>
						</Radio.Group>
					</Form.Item>
				)}
				<Form.Item noStyle shouldUpdate={(prevValues, currentValues) => prevValues.type !== currentValues.type}>
					{({ getFieldValue }) => {
						if (getFieldValue("type") === "group") {
							return (
								<Form.Item
									name="refGroup"
									label="Group"
									rules={[{ required: true, message: "Please Select Group!" }]}
									{...inputLayout}
								>
									<GroupSelect allowClear placeholder="Please Select Group" />
								</Form.Item>
							);
						} else if (getFieldValue("type") === "module") {
							return (
								<Form.Item
									name="refModule"
									label="Module"
									rules={[{ required: true, message: "Please Select Module!" }]}
									{...inputLayout}
								>
									<ModuleSelect allowClear placeholder="Please Select Module" />
								</Form.Item>
							);
						} else {
							return (
								<Collapse defaultActiveKey={0} ghost bordered={false}>
									<Collapse.Panel header="Standard" key={0} forceRender>
										<Form.Item
											name={["standard", "get"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="GET"
										>
											<RoleSelect type={0} />
										</Form.Item>
										<Form.Item
											name={["standard", "post"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="POST"
										>
											<RoleSelect type={0} />
										</Form.Item>
										<Form.Item
											name={["standard", "put"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="PUT"
										>
											<RoleSelect type={0} />
										</Form.Item>
										<Form.Item
											name={["standard", "delete"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="DELETE"
										>
											<RoleSelect type={0} />
										</Form.Item>
									</Collapse.Panel>
									<Collapse.Panel header="Shemi" key={1} forceRender>
										<Form.Item
											name={["shemi", "get"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="GET"
										>
											<RoleSelect type={1} />
										</Form.Item>
										<Form.Item
											name={["shemi", "post"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="POST"
										>
											<RoleSelect type={1} />
										</Form.Item>
										<Form.Item
											name={["shemi", "put"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="PUT"
										>
											<RoleSelect type={1} />
										</Form.Item>
										<Form.Item
											name={["shemi", "delete"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="DELETE"
										>
											<RoleSelect type={1} />
										</Form.Item>
									</Collapse.Panel>
									<Collapse.Panel header="Guodian" key={2} forceRender>
										<Form.Item
											name={["guodian", "get"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="GET"
										>
											<RoleSelect type={1} />
										</Form.Item>
										<Form.Item
											name={["guodian", "post"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="POST"
										>
											<RoleSelect type={1} />
										</Form.Item>
										<Form.Item
											name={["guodian", "put"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="PUT"
										>
											<RoleSelect type={1} />
										</Form.Item>
										<Form.Item
											name={["guodian", "delete"]}
											rules={[{ required: true, message: "Please Select role!" }]}
											label="DELETE"
										>
											<RoleSelect type={1} />
										</Form.Item>
									</Collapse.Panel>
								</Collapse>
							);
						}
					}}
				</Form.Item>
				{dataType === "module" && (
					<Form.Item
						name={["xiaoxu", "refGroup"]}
						label="XiaoXu"
						rules={[{ message: "Please Select Group!" }]}
						{...inputLayout}
					>
						<GroupSelect allowClear placeholder="Please Select Group" />
					</Form.Item>
				)}
				<Form.Item {...tailLayout}>
					<Space align="end">
						<Button type="primary" htmlType="submit" size="small">
							Submit
						</Button>
						<Button onClick={onClose} size="small" type="default">
							Cancle
						</Button>
					</Space>
				</Form.Item>
			</Form>
		</Drawer>
	);
};

export default EditView;

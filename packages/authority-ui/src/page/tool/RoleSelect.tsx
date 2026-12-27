import { Checkbox } from "antd";
import { useState } from "react";
const CheckboxGroup = Checkbox.Group;
const ALLOW_ALL = "*";
const DENY_ALL = "-";
const colors: string[] = ["green", "red", "gold", "blue", "purple", "cyan"];
const roles: string[] = [ALLOW_ALL, DENY_ALL, "admin", "operator", "auditor", "admin-read-only"];
export const getColor = (value: string, index: number) => {
	const t = roles.indexOf(value);
	if (t > -1) {
		return colors[t % colors.length];
	} else {
		return colors[index % colors.length];
	}
};
const RoleSelect = (props: any = {}) => {
	const { type = 0, onChange } = props;
	const [selectItems, setSelectItems] = useState<string[]>([]);
	const options: any[] = [];
	options.push({ value: ALLOW_ALL, label: "*" });
	options.push({ value: DENY_ALL, label: "Deny" });
	options.push({ value: "admin", label: "Admin" });
	options.push({ value: "operator", label: "Operator" });
	options.push({ value: "auditor", label: "Auditor" });
	if (type === 0) {
		options.push({ value: "admin-read-only", label: "Admin Read Only" });
	}
	const changeHandler = (value: any) => {
		if (typeof onChange === "function") {
			if (Array.isArray(value)) {
				if (value.length > selectItems.length) {
					// 勾选
					const tmp = value.filter((item) => !selectItems.includes(item));
					const [selectItem] = tmp;
					if (selectItem === ALLOW_ALL || selectItem === DENY_ALL) {
						value = [selectItem];
					} else {
						value = value.filter((item) => item !== ALLOW_ALL && item !== DENY_ALL);
					}
				} else if (value.length < selectItems.length) {
					//去勾选
				}
				setSelectItems(value);
			}
			onChange(value);
		}
	};
	return (
		<CheckboxGroup
			mode="tags"
			{...props}
			placeholder="Please Select Role"
			options={options}
			onChange={changeHandler}
		/>
	);
};
export default RoleSelect;

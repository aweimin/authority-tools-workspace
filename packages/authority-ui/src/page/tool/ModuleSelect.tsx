import { Select } from "antd";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getModuleData } from "./Action";
const ModuleSelect = (props: any = {}) => {
	const stateId = "group-select-list";
	const options = useSelector((state: any) => {
		if (state.data && state.data[stateId]) {
			const data = state.data[stateId];
			if (data.success && Array.isArray(data.result)) {
				return data.result.map((item: any) => {
					const { name, description } = item;
					let label = name;
					if (description) {
						label = name + "(" + description + ")";
					}
					return { label, value: name };
				});
			}
			return [];
		} else {
			return [];
		}
	});
	const dispatch: any = useDispatch();
	useEffect(() => {
		dispatch(getModuleData(stateId));
	}, [dispatch, stateId]);
	return <Select {...props} options={options} />;
};
export default ModuleSelect;

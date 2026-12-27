import { Select } from "antd";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getRefData } from "./Action";
const GroupSelect = (props: any = {}) => {
	const stateId = "group-select-list";
	const options = useSelector((state: any) => {
		if (state.data && state.data[stateId]) {
			const data = state.data[stateId];
			if (data.success && Array.isArray(data.result)) {
				return data.result.map((item: any) => {
					const { name } = item;
					return { label: name, value: name };
				});
			}
			return [];
		} else {
			return [];
		}
	});
	const dispatch: any = useDispatch();
	useEffect(() => {
		dispatch(getRefData(stateId));
	}, [dispatch, stateId]);
	return <Select {...props} options={options} />;
};
export default GroupSelect;

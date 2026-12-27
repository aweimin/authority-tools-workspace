import { dataError, dataSuccess } from "../store/dataSlice";
import { mask, unmask } from "../store/loadingSlice";
import store from "../store/store";
import { FetchOption, vscodePostMessage } from "./RequestManage";

const { dispatch } = store;

export const vsFetch = async (options: FetchOption) => {
	const { stateId = "unknown", ...obj } = options;
	dispatch(mask({ stateId }));
	try {
		const data = await vscodePostMessage(obj);
		if (data.ok) {
			dispatch(dataSuccess({ stateId, data: data.body }));
		} else {
			dispatch(dataError({ stateId }));
		}
		dispatch(unmask({ stateId }));
		return data;
	} catch (data) {
		dispatch(dataError({ stateId }));
		dispatch(unmask({ stateId }));
		throw data;
	}
};

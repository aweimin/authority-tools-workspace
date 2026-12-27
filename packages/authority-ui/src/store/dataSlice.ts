import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const initDataState: {
	[stateId: string]: any;
} = {};

const dataSlice = createSlice({
	name: 'data',
	initialState: initDataState,
	reducers: {
		dataSuccess: (state, action: PayloadAction<any>) => {
			const { stateId, data } = action.payload;
			state[stateId] = data;
		},
		dataError: (state, action: PayloadAction<any>) => {
			const { stateId } = action.payload;
			state[stateId] = null;
		},
	},
});

export const { dataSuccess, dataError } = dataSlice.actions;
export default dataSlice.reducer;

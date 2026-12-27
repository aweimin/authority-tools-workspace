import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const initLoadingState: {
	[stateId: string]: any;
} = {};

const loadingSlice = createSlice({
	name: 'loading',
	initialState: initLoadingState,
	reducers: {
		mask: (state, action: PayloadAction<{ stateId: string }>) => {
			const { stateId } = action.payload;
			state[stateId] = (state[stateId] || 0) + 1;
		},
		unmask: (state, action: PayloadAction<{ stateId: string }>) => {
			const { stateId } = action.payload;
			state[stateId] = (state[stateId] || 0) - 1;
		},
		maskExt: (state, action: PayloadAction<{ stateId: string }>) => {
			const { stateId } = action.payload;
			state[stateId] = true;
		},
		unmaskExt: (state, action: PayloadAction<{ stateId: string }>) => {
			const { stateId } = action.payload;
			state[stateId] = false;
		},
	},
});

export const { mask, unmask, maskExt, unmaskExt } = loadingSlice.actions;
export default loadingSlice.reducer;

import { PayloadAction, createSlice } from "@reduxjs/toolkit";
const initLangState: {
	[key: string]: any;
} = {};

const langSlice = createSlice({
	name: "lang",
	initialState: initLangState,
	reducers: {
		setGlobalLang: (state, action: PayloadAction<string>) => {
			const payload = action.payload;
			state["language"] = payload;
		},
	},
});

export const { setGlobalLang } = langSlice.actions;
export default langSlice.reducer;

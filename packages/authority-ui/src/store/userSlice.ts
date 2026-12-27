import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const initUserState: {
	topMenuHistoryMap: any;
	isLock: boolean;
	reactModule: any[];
	loginState: string;
	menuData: any[];
	topMenuSelectedItem: any;
	leftMenuSelectedItem: any;
	user: any;
} = {
	topMenuHistoryMap: {},
	isLock: false,
	reactModule: [],
	loginState: '',
	menuData: [],
	topMenuSelectedItem: null,
	leftMenuSelectedItem: null,
	user: null,
};

const userSlice = createSlice({
	name: 'user',
	initialState: initUserState,
	reducers: {
		setUser: (state, action: PayloadAction<any>) => {
			state.user = action.payload;
		},
		loackUser: (state, action: PayloadAction<boolean>) => {
			state.isLock = action.payload;
		},
		loginState: (state, action: PayloadAction<string>) => {
			state.loginState = action.payload;
		},
		menuData: (state, action: PayloadAction<any[]>) => {
			state.menuData = action.payload;
		},
		topMenuSelectedItem: (state, action: PayloadAction<any>) => {
			const { topMenuHistoryMap } = state;
			const { selectedItem, url } = action.payload;
			const { locale } = selectedItem || {};
			state.topMenuSelectedItem = selectedItem;
			if (url) {
				state.topMenuHistoryMap = { ...topMenuHistoryMap, [locale]: url };
			}
		},
		leftMenuSelectedItem: (state, action: PayloadAction<any>) => {
			const { selectedItem } = action.payload;
			state.leftMenuSelectedItem = selectedItem;
		},
		reactModule: (state, action: PayloadAction<any[]>) => {
			state.reactModule = action.payload;
		},
	},
});

export const { setUser, loackUser, loginState, menuData, reactModule, topMenuSelectedItem, leftMenuSelectedItem } =
	userSlice.actions;
export default userSlice.reducer;

import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const initSessionState: {
	state: string;
} = { state: 'checking' };

const sessionSlice = createSlice({
	name: 'session',
	initialState: initSessionState,
	reducers: {
		setSessionState: (state, action: PayloadAction<string>) => {
			state.state = action.payload;
		},
	},
});

export const { setSessionState } = sessionSlice.actions;
export default sessionSlice.reducer;

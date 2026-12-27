import { configureStore, ReducersMapObject } from '@reduxjs/toolkit';
import { createReducerManager } from './reducerManager';
import langReducer from './langSlice';
import sessionReducer from './sessionSlice';
import userReducer from './userSlice';
import dataReducer from './dataSlice';
import loadingReducer from './loadingSlice';

const syncReducers: ReducersMapObject<any, any> = {
	lang: langReducer,
	session: sessionReducer,
	user: userReducer,
	data: dataReducer,
	loading: loadingReducer,
};

const reducerManager = createReducerManager(syncReducers);
const store = configureStore({
	reducer: reducerManager.reduce,
});
(store as any).reducerManager = reducerManager;

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type Dispatch = typeof store.dispatch;
export { reducerManager };

import { combineReducers, ActionFromReducersMapObject } from 'redux';
import { ReducersMapObject } from '@reduxjs/toolkit';
import store from './store';
export function createReducerManager(initialReducers: ReducersMapObject<any, any>) {
	// Create an object which maps keys to reducers
	const reducers: ReducersMapObject<any, any> = { ...initialReducers };

	// Create the initial combinedReducer
	let combinedReducer = combineReducers(reducers);

	// An array which is used to delete state keys when reducers are removed
	let keysToRemove: any = [];

	return {
		getReducerMap: () => reducers,

		// The root reducer function exposed by this object
		// This will be passed to the store
		reduce: (state: any, action: ActionFromReducersMapObject<any>) => {
			// If any reducers have been removed, clean up their state first
			if (keysToRemove.length > 0) {
				state = { ...state };
				for (const key of keysToRemove) {
					delete state[key];
				}
				keysToRemove = [];
			}

			// Delegate to the combined reducer
			return combinedReducer(state, action);
		},

		// Adds a new reducer with the specified key
		add: (key: string, reducer: any) => {
			if (!key || reducers[key]) {
				return;
			}

			// Add the reducer to the reducer mapping
			reducers[key] = reducer;

			// Generate a new combined reducer
			combinedReducer = combineReducers(reducers);
		},
		injectReducer: (asyncReducer: ReducersMapObject<any, any>) => {
			for (const o in asyncReducer) {
				if (Object.prototype.hasOwnProperty.call(asyncReducer, o)) {
					reducers[o] = asyncReducer[o];
				}
			}
			combinedReducer = combineReducers(reducers);
			store.replaceReducer(combinedReducer);
		},
		// Removes a reducer with the specified key
		remove: (key: string) => {
			if (!key || !reducers[key]) {
				return;
			}

			// Remove it from the reducer mapping
			delete reducers[key];

			// Add the key to the list of keys to clean up
			keysToRemove.push(key);

			// Generate a new combined reducer
			combinedReducer = combineReducers(reducers);
		},
	};
}

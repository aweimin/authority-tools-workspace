const setGloableValue = (storage: any) => (key: string, value: any) => {
	storage.setItem(key, JSON.stringify(value));
};
const getGloableValue = (storage: any) => (key: string) => {
	const localStorageValue = storage.getItem(key);
	try {
		return JSON.parse(localStorageValue);
	} catch {
		return localStorageValue;
	}
};
const removeGloableValue = (storage: any) => (key: string) => {
	storage.removeItem(key);
};
const clearGloableValue = (storage: any) => () => {
	storage.clear();
};
export const getGloableValekey = (storage: any) => (key: string) => storage.key(key);

export const setGloableLocalVariable = setGloableValue(localStorage);
export const getGloableLocalVariable = getGloableValue(localStorage);
export const removeGloableLocalVariable = removeGloableValue(localStorage);
export const clearGloableLocalVariable = clearGloableValue(localStorage);
export const getGloableLocalVariablekey = getGloableValekey(localStorage);

export const setLocalStorage = setGloableValue(localStorage);
export const getLocalStorage = getGloableValue(localStorage);
export const removeLocalStorage = removeGloableValue(localStorage);
export const clearLocalStorage = clearGloableValue(localStorage);

export const setGloableSessionVariable = setGloableValue(sessionStorage);
export const getGloableSessionVariable = getGloableValue(sessionStorage);
export const removeGloableSessionVariable = removeGloableValue(sessionStorage);
export const clearGloableSessionVariable = clearGloableValue(sessionStorage);
export const getGloableSessionVariablekey = getGloableValekey(sessionStorage);

export const setGloableVariable = setGloableValue(sessionStorage);
export const getGloableVariable = getGloableValue(sessionStorage);
export const removeGloableVariable = removeGloableValue(sessionStorage);
export const clearGloableVariable = clearGloableValue(sessionStorage);
export const getGloableVariablekey = getGloableValekey(sessionStorage);

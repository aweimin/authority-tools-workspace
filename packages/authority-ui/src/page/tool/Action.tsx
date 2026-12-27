import { vsFetch } from "../../utils/VSFecth";
export const getRefData = (stateId?: string, query?: any) => () => {
	return vsFetch({
		url: "user-defined-ref",
		method: "GET",
		stateId,
		query,
	});
};
export const postRefData = (data: any) => () => {
	return vsFetch({
		url: "user-defined-ref",
		method: "POST",
		body: data,
	});
};
export const putRefData = (data: any) => () => {
	return vsFetch({
		url: "user-defined-ref",
		method: "PUT",
		body: data,
	});
};
export const deleteRefData = (data: any) => () => {
	return vsFetch({
		url: "user-defined-ref",
		method: "DELETE",
		body: data,
	});
};

export const getURLData = (stateId?: string, query?: any) => () => {
	return vsFetch({
		url: "user-defined-url",
		method: "GET",
		stateId,
		query,
	});
};
export const postURLData = (data: any) => () => {
	return vsFetch({
		url: "user-defined-url",
		method: "POST",
		body: data,
	});
};
export const putURLData = (data: any) => () => {
	return vsFetch({
		url: "user-defined-url",
		method: "PUT",
		body: data,
	});
};
export const deleteURLData = (data: any) => () => {
	return vsFetch({
		url: "user-defined-url",
		method: "DELETE",
		body: data,
	});
};

export const getModuleData = (stateId?: string, query?: any) => () => {
	return vsFetch({
		url: "user-defined-module",
		method: "GET",
		stateId,
		query,
	});
};
export const postModuleData = (data: any) => () => {
	return vsFetch({
		url: "user-defined-module",
		method: "POST",
		body: data,
	});
};
export const putModuleData = (data: any) => () => {
	return vsFetch({
		url: "user-defined-module",
		method: "PUT",
		body: data,
	});
};
export const deleteModuleData = (data: any) => () => {
	return vsFetch({
		url: "user-defined-module",
		method: "DELETE",
		body: data,
	});
};
export const reportURL = (data?: any) => () => {
	return vsFetch({
		url: "report-url-data",
		method: "POST",
		body: data,
	});
};

export const getRefModuleURLData = (stateId?: string, query?: any) => () => {
	return vsFetch({
		url: "ref-module-url",
		method: "GET",
		stateId,
		query,
	});
};

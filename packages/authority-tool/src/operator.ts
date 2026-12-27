import { spawn } from "child_process";
import { JsonRecord, QueryProps } from "./DataType";
import { getData, getReportFile, writeFile } from "./file";

interface ListItem extends JsonRecord {
	key: string;
	name: string;
}

interface UrlRefItem {
	key: string;
	url: string;
	refModule: string;
}

interface OperatorResult<T = ListItem[]> {
	success: boolean;
	result?: T;
}

export const unfoundURI = async (): Promise<OperatorResult> => {
	return { success: false };
};

const asRecord = (value: unknown): JsonRecord | undefined => {
	if (typeof value === "object" && value !== null && !Array.isArray(value)) {
		return value as JsonRecord;
	}
	return undefined;
};

const filterByQuery = (result: ListItem[], query?: QueryProps[]): ListItem[] => {
	let r: ListItem[] = [];
	if (query && query.length > 0) {
		r = result.filter((item) => {
			const count = query.reduce((p, q: QueryProps) => {
				const value = item[q.key];
				if (typeof value === "string") {
					if (value.toLocaleLowerCase().indexOf(q.value.toLocaleLowerCase()) > -1) {
						return p + 1;
					}
				}
				return p;
			}, 0);
			return count === query.length;
		});
	} else {
		r = [...result];
	}
	return r;
};

const toList = (obj: JsonRecord): ListItem[] => {
	return Object.keys(obj).map((key) => {
		return { ...(asRecord(obj[key]) ?? {}), key, name: key };
	});
};

const sortObj = (obj: JsonRecord): JsonRecord => {
	const keys = Object.keys(obj).sort((a, b) => {
		const upperA = a.toUpperCase();
		const upperB = b.toUpperCase();
		if (upperA < upperB) {
			return -1;
		} else if (upperA > upperB) {
			return 1;
		} else {
			return 0;
		}
	});
	return keys.reduce<JsonRecord>((newObj, key) => {
		newObj[key] = obj[key];
		return newObj;
	}, {});
};

const deleteKeys = (obj: JsonRecord, data: unknown): boolean => {
	if (Array.isArray(data)) {
		data.forEach((item) => {
			if (typeof item === "string") {
				delete obj[item];
			}
		});
		return true;
	}
	if (typeof data === "string") {
		delete obj[data];
		return true;
	}
	return false;
};

export const getRefData = async (query?: QueryProps[]): Promise<OperatorResult> => {
	return { success: true, result: filterByQuery(toList(await getData()), query) };
};

export const postRefData = async (data: unknown): Promise<OperatorResult> => {
	const obj = await getData();
	const payload = asRecord(data);
	if (!payload || typeof payload.name !== "string") {
		return { success: false, result: [] };
	}
	const { name, description, standard, shemi, guodian } = payload;
	obj[name] = { description, standard, shemi, guodian };
	writeFile(sortObj(obj));
	return { success: true, result: [] };
};

export const putRefData = async (data: unknown): Promise<OperatorResult> => {
	return postRefData(data);
};

export const deleteRefData = async (data: unknown): Promise<OperatorResult> => {
	const obj = await getData();
	if (!deleteKeys(obj, data)) {
		return { success: false, result: [] };
	}
	writeFile(obj);
	return { success: true, result: [] };
};

export const getURLData = async (query?: QueryProps[]): Promise<OperatorResult> => {
	return { success: true, result: filterByQuery(toList(await getData()), query) };
};

const writeURLData = async (data: unknown): Promise<OperatorResult> => {
	const obj = await getData();
	const payload = asRecord(data);
	if (!payload || typeof payload.name !== "string") {
		return { success: false, result: [] };
	}
	const { name, type, pid, refGroup, refModule, standard, shemi, guodian } = payload;
	if (type === "group") {
		obj[name] = { pid, refGroup };
	} else if (type === "module") {
		obj[name] = { pid, refModule };
	} else {
		obj[name] = { pid, standard, shemi, guodian };
	}
	writeFile(sortObj(obj));
	return { success: true, result: [] };
};

export const postURLData = async (data: unknown): Promise<OperatorResult> => {
	return writeURLData(data);
};

export const putURLData = async (data: unknown): Promise<OperatorResult> => {
	return writeURLData(data);
};

export const deleteURLData = async (data: unknown): Promise<OperatorResult> => {
	const obj = await getData();
	if (!deleteKeys(obj, data)) {
		return { success: false, result: [] };
	}
	writeFile(obj);
	return { success: true, result: [] };
};

export const getModuleData = async (query?: QueryProps[]): Promise<OperatorResult> => {
	return { success: true, result: filterByQuery(toList(await getData()), query) };
};

const writeModuleData = async (data: unknown): Promise<OperatorResult> => {
	const obj = await getData();
	const payload = asRecord(data);
	if (!payload || typeof payload.name !== "string") {
		return { success: false, result: [] };
	}
	const { name, description, type, refGroup, standard, shemi, guodian } = payload;
	if (type === "group") {
		obj[name] = { description, refGroup };
	} else {
		obj[name] = { description, standard, shemi, guodian };
	}
	const xiaoxu = asRecord(payload.xiaoxu);
	if (xiaoxu && Object.keys(xiaoxu).length > 0) {
		obj[name] = { ...(asRecord(obj[name]) ?? {}), xiaoxu };
	}
	writeFile(sortObj(obj));
	return { success: true, result: [] };
};

export const postModuleData = async (data: unknown): Promise<OperatorResult> => {
	return writeModuleData(data);
};

export const putModuleData = async (data: unknown): Promise<OperatorResult> => {
	return writeModuleData(data);
};

export const deleteModuleData = async (data: unknown): Promise<OperatorResult> => {
	const obj = await getData();
	if (!deleteKeys(obj, data)) {
		return { success: false, result: [] };
	}
	writeFile(obj);
	return { success: true, result: [] };
};

export const getRefModuleURL = async (
	query?: QueryProps[]
): Promise<OperatorResult<UrlRefItem[]>> => {
	const obj = await getData();
	let result: UrlRefItem[] = Object.keys(obj).map((key) => {
		const entry = asRecord(obj[key]) ?? {};
		const refModule = typeof entry.refModule === "string" ? entry.refModule : "";
		return { key, url: key, refModule };
	});

	if (query && query.length > 0) {
		const q = query[0];
		result = result.filter((item) => item.refModule === q.value);
	}
	return { success: true, result };
};

export const reportURLDataHTML = async (): Promise<OperatorResult> => {
	const cmd = getReportFile("report.cmd");
	return new Promise((resolve) => {
		const workerProcess = spawn(cmd, [], { shell: true });
		workerProcess.stdout.on("data", (data: Buffer) => {
			console.log("************** stdout **************");
			console.log(data ? data.toString() : "");
		});
		workerProcess.stderr.on("data", (data: Buffer) => {
			console.log("************** stderr **************");
			console.log(data ? data.toString() : "");
		});
		workerProcess.on("error", (err) => {
			console.error(err);
			resolve({ success: false, result: [] });
		});
		workerProcess.on("close", (code) => {
			resolve({ success: code === 0, result: [] });
		});
	});
};

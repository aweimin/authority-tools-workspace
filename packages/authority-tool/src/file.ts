import * as fs from "fs";
import * as path from "path";
import { JsonRecord } from "./DataType";

let filePath = "";
export const setFilePath = (path: string) => {
	filePath = path;
};
export const getFilePath = () => {
	return filePath;
};

export const getReportFile = (file: string) => {
	return path.resolve(filePath, file);
};
let fileName = "url.json";
export const setFileName = (name: string) => {
	fileName = name;
};
export const writeFile = (data: JsonRecord) => {
	fs.writeFile(
		path.resolve(filePath, fileName),
		JSON.stringify(data || {}, null, "\t"),
		(err) => {
			if (err) {
				throw err;
			}
			console.log("Saved successfully"); //文件被保存
		}
	);
};
export const getData = async (): Promise<JsonRecord> => {
	try {
		const str = await fs.promises.readFile(path.resolve(filePath, fileName), {
			encoding: "utf8",
		});
		if (str) {
			return (JSON.parse(str) || {}) as JsonRecord;
		}
	} catch {
		// 文件不存在或内容无效时，返回空数据
	}
	return {};
};

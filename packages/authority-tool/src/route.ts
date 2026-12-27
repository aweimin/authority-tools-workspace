import { QueryProps, VscodeRequest } from "./DataType";
import { setFileName } from "./file";
import {
	deleteModuleData,
	deleteRefData,
	deleteURLData,
	getModuleData,
	getRefData,
	getURLData,
	postModuleData,
	postRefData,
	postURLData,
	putModuleData,
	putRefData,
	putURLData,
	unfoundURI,
	getRefModuleURL,
	reportURLDataHTML,
} from "./operator";
export const route = async (message: VscodeRequest) => {
	let query: QueryProps[] | undefined = undefined;
	if (message.query && typeof message.query === "string") {
		const queryStr = message.query;
		const tmpArray: string[] = queryStr.split("&");
		query = tmpArray
			.map((str) => {
				const [key, ...rest] = str.split("=");
				const rawValue = rest.join("=");
				let value = "";
				try {
					value = decodeURIComponent(rawValue);
				} catch {
					value = rawValue;
				}
				return { key, value };
			})
			.filter((item) => !!item.key && !!item.value);
	}
	switch (message.url) {
		case "user-defined-ref":
			{
				setFileName("group.json");
				switch (message.method) {
					case "GET":
						return getRefData(query);
					case "POST":
						return postRefData(message.body);
					case "PUT":
						return putRefData(message.body);
					case "DELETE":
						return deleteRefData(message.body);
					default:
						return getRefData(query);
				}
			}
			break;
		case "user-defined-url":
			{
				setFileName("url.json");
				switch (message.method) {
					case "GET":
						return getURLData(query);
					case "POST":
						return postURLData(message.body);
					case "PUT":
						return putURLData(message.body);
					case "DELETE":
						return deleteURLData(message.body);
					default:
						return getURLData(query);
				}
			}
			break;
		case "user-defined-module":
			{
				setFileName("module.json");
				switch (message.method) {
					case "GET":
						return getModuleData(query);
					case "POST":
						return postModuleData(message.body);
					case "PUT":
						return putModuleData(message.body);
					case "DELETE":
						return deleteModuleData(message.body);
					default:
						return getModuleData(query);
				}
			}
			break;
		case "ref-module-url":
			{
				setFileName("url.json");
				switch (message.method) {
					case "GET":
						return getRefModuleURL(query);
					default:
						return getRefModuleURL(query);
				}
			}
			break;
		case "report-url-data":
			{
				switch (message.method) {
					case "GET":
						return reportURLDataHTML();
					default:
						return reportURLDataHTML();
				}
			}
			break;
		//report-url-data
		default:
			return unfoundURI();
			break;
	}
};

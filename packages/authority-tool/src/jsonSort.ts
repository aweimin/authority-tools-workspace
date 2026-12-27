import * as path from "path";
import * as fs from "fs";

const getData = async (file: string): Promise<unknown> => {
	try {
		const str = await fs.promises.readFile(path.resolve(file), { encoding: "utf8" });
		return str ? JSON.parse(str) : {};
	} catch {
		return {};
	}
};

const writeData = (file: string, data: string) => {
	fs.writeFile(path.resolve(file), data, (err: NodeJS.ErrnoException | null) => {
		if (err) {
			throw err;
		}
	});
};

export const sort = async (file: string): Promise<void> => {
	const json = await getData(file);
	if (typeof json !== "object" || json === null || Array.isArray(json)) {
		return;
	}
	const record = json as Record<string, unknown>;
	const keys = Object.keys(record);
	keys.sort((a, b) => {
		const upperA = a.toUpperCase();
		const upperB = b.toUpperCase();
		if (upperA === upperB) {
			return 0;
		}
		return upperA < upperB ? -1 : 1;
	});
	const last = keys.reduce<Record<string, unknown>>((pre, curr) => {
		pre[curr] = record[curr];
		return pre;
	}, {});
	const jsonStr = JSON.stringify(last, null, "\t");
	// JSON.stringify 输出 LF，仅补一个结尾换行，保持 LF 格式
	const str = jsonStr + "\n";
	writeData(file, str);
};

export const sorts = (files: string[]): void => {
	files.forEach((file) => {
		void sort(file);
	});
};

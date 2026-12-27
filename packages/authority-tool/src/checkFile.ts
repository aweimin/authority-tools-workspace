import * as path from "path";
import * as fs from "fs";
import { JsonRecord } from "./DataType";

let filePath: string = "";
let dirPath: string = "";
const setFilePath = (file: string) => {
	filePath = file;
	const stat = fs.statSync(filePath);
	if (stat.isFile()) {
		dirPath = path.dirname(file);
	} else {
		dirPath = file;
	}
};

interface MatchResult {
	file: string;
	length?: number;
}

const findFile = (file: string, exp: RegExp): MatchResult[] => {
	const st = fs.statSync(file);
	const arr: MatchResult[] = [];
	if (st.isDirectory()) {
		const files: string[] = fs.readdirSync(file);
		const flatArr: MatchResult[][] = files.map((item) => {
			const tFile = path.join(file, item);
			return findFile(tFile, exp);
		});
		arr.push(...flatArr.flatMap((item) => item));
	} else {
		if (file.endsWith(".js")) {
			const content = fs.readFileSync(file, { encoding: "utf-8" });
			if (exp.test(content)) {
				arr.push({ file, length: content.match(exp)?.length });
			}
		}
	}

	return arr;
};

const FN = (type: number): JsonRecord => {
	let strExp: RegExp;
	if (type === 1) {
		strExp = /var /g;
	} else if (type === 2) {
		strExp = / == /g;
	} else {
		strExp = / != /g;
	}
	const arr = findFile(filePath, strExp);
	const obj: JsonRecord = {};
	arr.forEach((item) => {
		obj[item.file] = item.length;
	});
	return obj;
};

const find = () => {
	const s1 = FN(1);
	const s2 = FN(2);
	const s3 = FN(3);
	const keys = [...Object.keys(s1), ...Object.keys(s2), ...Object.keys(s3)];
	const set = new Set(keys);
	const arr: string[] = [];
	const title = "key,var,==,!=";
	arr.push(title);
	set.forEach((item) => {
		const str = `${item},${s1[item] ?? 0},${s2[item] ?? 0},${s3[item] ?? 0}`;
		arr.push(str);
	});
	arr.push(`sum,=sum(B2:B${set.size + 1}),=sum(C2:C${set.size + 1}),=sum(D2:D${set.size + 1})`);

	const reportPath = path.join(dirPath, "report.csv");
	fs.writeFileSync(reportPath, arr.join("\n"));
	return reportPath;
};

export { setFilePath, find };

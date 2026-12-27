const win: any = window;
let vscode: any = null;
if (win.acquireVsCodeApi) {
	vscode = win.acquireVsCodeApi();
}
export const vscodePostMessage = async (options: FetchOption): Promise<MessageBody> => {
	const seq = new Date().getTime() + "" + Math.round(Math.random() * 1000);
	const { method = "GET", ...others } = options;
	const request: VscodeRequest = {
		method,
		...others,
		seq,
	};
	const response = await send(request);
	if (response.status) {
		return {
			ok: true,
			body: response.body || {},
		};
	} else {
		return {
			ok: false,
			body: response.body || {},
		};
	}
};
export interface FetchOption {
	url: string;
	method?: "GET" | "POST" | "PUT" | "DELETE";
	body?: any;
	stateId?: string;
	query?: string;
}
interface MessageBody {
	ok: boolean;
	body: any;
}
interface VscodeRequest extends FetchOption {
	seq: string;
	method: "GET" | "POST" | "PUT" | "DELETE";
}
interface VscodeResponse {
	seq?: string;
	body?: any;
	status: boolean;
	time: number;
}
interface RequestMap {
	[key: string]: VscodeResponse;
}
const send = (request: VscodeRequest): Promise<VscodeResponse> => {
	const promise: Promise<VscodeResponse> = new Promise((resolve, reject) => {
		requsetMap[request.seq] = {
			status: false,
			time: 0,
		};
		if (vscode) {
			vscode.postMessage(request);
		} else if (window.parent) {
			window.parent.postMessage(request);
		}
		const tId = setInterval(() => {
			if (requsetMap[request.seq]) {
				const response = requsetMap[request.seq];
				if (response.status) {
					clearInterval(tId);
					delete requsetMap[request.seq];
					resolve(response);
				}
				if (response.time > 60 * 1000) {
					clearInterval(tId);
					delete requsetMap[request.seq];
					reject(response);
				}
				response.time += 100;
			} else {
				clearInterval(tId);
				const response: VscodeResponse = {
					status: false,
					time: 0,
				};
				reject(response);
			}
		}, 100);
	});
	return promise;
};
const requsetMap: RequestMap = {};
window.addEventListener("message", (message) => {
	if (message.data.seq) {
		const seq = message.data.seq;
		if (requsetMap[seq]) {
			const response = requsetMap[seq];
			response.status = true;
			response.body = message.data.body || {};
		} else {
			//
		}
	}
});

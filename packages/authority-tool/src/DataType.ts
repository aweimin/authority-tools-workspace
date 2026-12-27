export interface QueryProps {
	key: string;
	value: string;
}

export type JsonRecord = Record<string, unknown>;

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export interface FetchOption {
	url: string;
	method?: HttpMethod;
	body?: unknown;
	query?: string;
}
export interface MessageBody {
	ok: boolean;
	body: unknown;
}
export interface VscodeRequest extends FetchOption {
	seq: string;
	method: HttpMethod;
}
export interface VscodeResponse {
	seq: string;
	body?: unknown;
}

import { Result } from './Result';
export interface HashMap<T> {
	[key: string]: T;
}
export interface Dictionary<T> {
	[key: string]: T;
}
export interface DataState {
	router: any;
	lang: any;
	session: any;
	user: any;
	data: Dictionary<Result>;
	loading: Dictionary<number>;
	config: any;
	[key: string]: any;
}

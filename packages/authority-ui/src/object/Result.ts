export interface Result<T = any> {
	total?: number;
	result?: T[];
	success?: boolean;
	exception?: any;
}

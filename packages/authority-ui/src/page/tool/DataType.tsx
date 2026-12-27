export interface MethodType {
	get?: string | [];
	post?: string | [];
	put?: string | [];
	delete?: string | [];
}
export interface Authority {
	key: React.Key;
	name: string;
	description?: string;
	pid?: string;
	type: "custom" | "group" | "module";
	refGroup?: string;
	refModule?: string;
	standard?: MethodType;
	guodian?: MethodType;
	shemi?: MethodType;
}
export type DataType = "group" | "module" | "url";

export interface EditProps {
	onClose: any;
	open: boolean;
	isEdit?: boolean;
	record?: Authority;
	dataType: DataType;
}
export interface TableProps {
	dataType: DataType;
}

export interface RefModuleURLProps {
	onClose: any;
	open: boolean;
	record: Authority;
}
export interface RefModuleURL {
	key: React.Key;
	refModule: string;
	url: string;
}

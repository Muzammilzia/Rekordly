import { ICompany } from "./company.interface";

export interface IUser {
    id: string;
    name: string;
    email: string;
    company: ICompany;
    
    status: string;
}

export interface ICreateUser extends IUser {
    password: string
}

export interface IUpdateUser extends Partial<ICreateUser> {}
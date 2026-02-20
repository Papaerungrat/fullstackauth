import { Model } from "sequelize-typescript";
export declare class User extends Model {
    fullName: string;
    age: number;
    email: string;
    role: string;
    password: string;
}

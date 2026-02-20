import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table
export class User extends Model {
    @Column ({
        type: DataType.STRING,
        allowNull: false,
    })
    fullName:string;

    @Column ({
        type: DataType.INTEGER,
        allowNull: false,
    })
    age:number;

    @Column ({
        type: DataType.STRING,
        allowNull: false,
        unique: true, 
    })
    email:string;
    
    @Column ({
        type: DataType.STRING,
        allowNull: false,
    })
    role:string;

    @Column ({
        type: DataType.STRING,
        allowNull: false,
    })
    password:string;
        

}

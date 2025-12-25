import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

interface UserAttributes{
    id: string;
    gender: string;
    nickname: string;
    kurs: number
}

interface UserCreationAttributes extends Optional<UserAttributes, "id" >{}

export class User extends Model <UserAttributes, UserCreationAttributes> implements UserAttributes{
    declare id: string;
    declare gender: string;
    declare nickname: string;
    declare kurs: number;
}

User.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    gender:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    nickname:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    kurs:{
        type: DataTypes.INTEGER,
        allowNull: false
    },

},{
    sequelize,
    tableName: "user",
    timestamps: true
})
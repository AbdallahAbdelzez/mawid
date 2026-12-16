
import { Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import { sequelize } from "../sequelize.connection";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../modules/user.types";

class User extends Model<
    InferAttributes<User>,
    InferCreationAttributes<User>
> {
    declare id: CreationOptional<number>;
    declare firstName: string;
    declare lastName: string;
    declare email: string;
    declare password: string;
    declare phone: CreationOptional<string>;
    declare profileImage: CreationOptional<string>;
    declare provider: ProviderEnum;
    declare rol: RoleEnum;
    declare gender: GenderEnum;
    declare age: CreationOptional<number>;
    declare confirmedAt: Date;
}

User.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isEmail: true
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                checkPasswordLength(value: string) {
                    if (value.length > 6) {
                        throw new Error("Password must be at least 6 characters");
                    }
                }
            }
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true,
            validate: {
                checkphoneLength(value: string) {
                    if (value.length !== 12) {
                        throw new Error("Phone number must be exactly 12 characters");
                    }
                }
            }
        },
        age: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        profileImage: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        provider: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isIn: [[0, 1]]
            }
        },
        gender: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isIn: [[0, 1]]
            }
        },
        rol: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isIn: [[0, 1]]
            }
        },
        confirmedAt: {
            type: DataTypes.DATE,
            allowNull: false,
        }
    },
    {
        sequelize,
        indexes: [
            {
                unique: true,
                fields: ["email"]
            }
        ],
        modelName: "User",
        tableName: "users",
        timestamps: true,
    }
);

export default User;

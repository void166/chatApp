import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";


interface MessageAttributes {
  id: string;
  message: string;
  roomId: string;
  userId: string;
}


interface MessageCreationAttributes
  extends Optional<MessageAttributes, "id" | "userId"> {}

export class Message
  extends Model<MessageAttributes, MessageCreationAttributes>
  implements MessageAttributes
{
  declare id: string;
  declare message: string;
  declare roomId: string;
  declare userId: string;
}

Message.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    message: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    roomId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: "messages",
    timestamps: true,
  }
);

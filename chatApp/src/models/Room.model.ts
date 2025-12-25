import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";
import { allowedNodeEnvironmentFlags } from "process";

interface RoomAttributes {
  id: string;
  participants: string[];
  lastMessageAt: Date;
}

interface RoomCreationAttributes
  extends Optional<RoomAttributes, "id" | "lastMessageAt"> {}

export class Room
  extends Model<RoomAttributes, RoomCreationAttributes>
  implements RoomAttributes
{
  declare id: string;
  declare participants: string[];
  declare lastMessageAt: Date;
}

Room.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    participants: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
    },
    lastMessageAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: "rooms",
    timestamps: true,
  }
);

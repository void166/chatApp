import { Message } from "./Message.model";
import { User } from "./User.model";
import { Room } from "./Room.model";


export const association = ()=>{
    Message.belongsTo(User, { foreignKey: "userId", as: "userMessage"});
    Room.belongsTo(User, { as: "user1", foreignKey: "user1Id" });
    Room.belongsTo(User, { as: "user2", foreignKey: "user2Id" });
    User.hasMany(Room, { as: "roomsAsUser1", foreignKey: "user1Id" });
    User.hasMany(Room, { as: "roomsAsUser2", foreignKey: "user2Id" });   
}
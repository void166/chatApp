import { User } from "../../models/User.model";
import { userService } from "../../services/userService"

const {createUser, updateUser, deleteUser} = userService;

export const userResolver ={
    Query: {
        getUsers: async(_:any)=>{
            return User.findAll();
        }
    },
    Mutation: {
        createUser: async(_:any, {input}: any)=>{
            return createUser(input);
        },
        updateUser: async(_:any, {input}:any)=>{
            return updateUser(input);
        },
        deleteUser: async(_:any, {input}:any)=>{
            return deleteUser(input);
        }
    }
}
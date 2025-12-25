import { roomService } from "../../services/roomService";

const { createRoom, getRoomById, changeRoom, getRooms, deleteRoom, leaveRoom } = roomService;

export const roomResolver = {
    Query: {
        seeRoom: async (_: any, { id }: any) => {
            return getRoomById(id);
        },
        seeRooms: async(_:any)=>{
            return getRooms();
        }
    },
    Mutation: {
        createRoom: async (_: any, { input }: any) => {
            return createRoom(input);
        },
        changeRoom: async (_: any, { userId }: any) => {
            return changeRoom(userId);
        },
        deleteRoom: async(_:any, id: string)=>{
            return deleteRoom(id);
        },
        leaveRoom: async(_:any, {input}: any)=>{
            return leaveRoom(input);
        }
        
    }
};

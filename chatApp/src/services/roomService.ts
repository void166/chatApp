import { Room } from "../models/Room.model";
import { User } from "../models/User.model";

export const roomService = {
    async createRoom(input: { user1Id: string; user2Id: string }) {
        const { user1Id, user2Id } = input;

        const newRoom = await Room.create({
            participants: [user1Id, user2Id],
            lastMessageAt: new Date()
        });

        return newRoom;
    },
    async changeRoom(userId: string) {


      console.log("userid: ", userId);
      

        let room = await Room.findOne({
          where: Room.sequelize!.literal(`array_length(participants, 1) = 1`)
        });
      
        if (!room) {
          room = await Room.create({
            participants: [userId],
            lastMessageAt: new Date()
          });
        } else {
          const participants = [...room.participants, userId];
          await room.update({ participants });
        }
      

        const allRooms = await Room.findAll();
        for (const prevRoom of allRooms) {
          if (prevRoom.id !== room.id && prevRoom.participants.includes(userId)) {
            const newParticipants = prevRoom.participants.filter(id => id !== userId);
            await prevRoom.update({ participants: newParticipants });
          }
        }
      
        return room;
      },
      async deleteRoom(input:any){
        const {roomId}= input;
        console.log(roomId);
        const room = await Room.findByPk(roomId);
        if(!room)
            throw new Error("room oldsongu");

        const roomParticipantsId: string[] = room.participants;

        if(roomParticipantsId.length > 0){
            await User.destroy({
                where:{
                    id: roomParticipantsId
                }
            });
        }

        await room.destroy();
         return room;
      },
      async leaveRoom(input: any) {
        const { roomId, userId } = input;  // <-- ЗӨВ
      
        console.log("roomId: ", roomId);
        console.log("userId: ", userId);
      
        const room = await Room.findByPk(roomId);   // <-- ЗӨВ
        if (!room) throw new Error("Room олдсонгүй");
      
        const participants = room.participants;
      
        if (!participants.includes(userId)) {
          throw new Error("Энэ хэрэглэгч энэ өрөөнд байхгүй байна");
        }
      
        const updatedParticipants = participants.filter((p) => p !== userId);
      
        if (updatedParticipants.length === 0) {
          await room.destroy();
          return room;
        }
      
        await room.update({ participants: updatedParticipants });
      
        return room;
      }
      
,      
      
    async getRoomById(id: string) {
        return await Room.findByPk(id);
    },
    async getRooms(){
        return await Room.findAll();
    }
};

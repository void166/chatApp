import { Sequelize } from "sequelize";
import { Room } from "../models/Room.model";
import { User } from "../models/User.model";

export const userService = {
    async createUser(input: any) {
        const { nickname, kurs, gender } = input;
        console.log("nickname: ", nickname);
        console.log("kurs: ", kurs);
        console.log("gender: ", gender);


        if (!nickname || !kurs || !gender)
            throw new Error("ta nickname bolon kursee buglunu uu");
    
        // 1. Шинэ user үүсгэх
        const newUser = await User.create({
            nickname,
            kurs,
            gender
        });
    
        // 2. 1 хүнтэй хоосон room хайх
        let room = await Room.findOne({
            where: Sequelize.literal(`array_length(participants, 1) = 1`)
        });
    
        if (room) {
            // Байвал user-г room-д нэмэх
            const participants = [...room.participants, newUser.id];
            await room.update({ participants });
        } else {
            // Байхгүй бол шинэ room үүсгэх
            room = await Room.create({
                participants: [newUser.id],
                lastMessageAt: new Date()
            });
        }
    

        return {
  id: newUser.id,
  nickname: newUser.nickname,
  gender: newUser.gender,
  kurs: newUser.kurs,
  roomId: room.id
};

    },
    
    async updateUser(input:any){
        const {id, nickname} = input;
        const user =  await User.findByPk(id);
        if(!user)
            throw new Error("hereglegch alga");
        return await user.update(input);
    },
     async deleteUser (input:any){
        const {id}= input;
        const user = await User.findByPk(id);
        if(!user)
            throw new Error("hreglegch algo");

        return await user.destroy();
     }
}
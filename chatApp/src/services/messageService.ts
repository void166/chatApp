import { Message } from "../models/Message.model";
import EventEmitter from "events";

export const messageEvents = new EventEmitter();

export const messageService = {
    async createMessage(input: {text: string; roomId: string; userId: string}){
        const {text, roomId, userId} = input;

        const newMessage = await Message.create({
            message: text,
            roomId,
            userId
        });

        messageEvents.emit("NEW_MESSAGE", newMessage);
        return newMessage;
    }
}
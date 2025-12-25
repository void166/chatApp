import { subscribe } from "diagnostics_channel";
import { messageService, messageEvents } from "../../services/messageService"
import {GraphQLObjectType, GraphQLString} from 'graphql';

export const messageResolver = {
    Mutation: {
        createMessage: async (_: any, { input }: any) => {
            return messageService.createMessage(input);
        }
    },

    Subscription: {
        newMessage: {
            subscribe: async function* () {
                const queue: any[] = [];
                const listener = (msg: any) => queue.push(msg);

                messageEvents.on("NEW_MESSAGE", listener);

                try {
                    while (true) {
                        if (queue.length > 0) {
                            yield { newMessage: queue.shift() };
                        } else {
                            await new Promise((r) => setTimeout(r, 50));
                        }
                    }
                } finally {
                    messageEvents.off("NEW_MESSAGE", listener);
                }
            }
        }
    }
}

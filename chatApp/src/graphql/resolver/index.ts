import { messageResolver } from "./message.resolver";
import { roomResolver } from "./room.resolver";
import { userResolver } from "./user.resolver";

export const resolvers = {
    Query:{
        ...userResolver.Query,
        ...roomResolver.Query
    },
    Mutation: {
        ...userResolver.Mutation,
        ...messageResolver.Mutation,
        ...roomResolver.Mutation
        
    },
    Subscription:{
        ...messageResolver.Subscription
    }
}
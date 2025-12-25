import { messageType } from "./message.schema"
import { roomType } from "./room.schema"
import { userType } from "./user.schema"

export const typeDefs = `#graphql


${messageType}
${userType}
${roomType}
`
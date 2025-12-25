export const roomType = `#graphql
scalar Date

type Room { 
  id: ID!
  participants: [ID!]!
  lastMessageAt: Date
}

input CreateRoomInput {
  user1Id: ID!
  user2Id: ID!
}
input LeaveRoomInput{
  userId: String!
  roomId: String!
}

type Query {
  seeRoom(id: ID!): Room
  seeRooms: [Room!]!
}

type Mutation {
  createRoom(input: CreateRoomInput!): Room!
  changeRoom(userId: ID!): Room!
  deleteRoom(roomId: ID!): Room!
  leaveRoom(input: LeaveRoomInput!): Room!
}
`;

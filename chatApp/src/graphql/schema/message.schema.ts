export const messageType = `#graphql
type Message {
  id: ID!
  message: String!
  roomId: ID!
  userId: ID!
  createdAt: String!
}

input CreateMessageInput {
  text: String!
  roomId: ID!
  userId: ID!
}


type Mutation {
  createMessage(input: CreateMessageInput!): Message!
}

type Subscription {
  newMessage: Message!
}
`;

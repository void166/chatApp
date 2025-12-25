export const userType  = `#graphql
    type User {
  id: ID!
  nickname: String!
  gender: String!
  kurs: Int!
}


input CreateUserInput {
  nickname: String!
  gender: String!
  kurs: Int!
}


input UpdateUserInput {
  id: ID!
  nickname: String
  gender: String
  kurs: Int
}
type UserRoomPayload{
  id: ID!
  nickname: String!,
  gender: String!,
  kurs: Int!,
  roomId: ID!
}


input DeleteUserInput {
  id: ID!
}

type Query{
  getUsers: [User!]!
}
 
type Mutation {
  createUser(input: CreateUserInput!): UserRoomPayload!
  updateUser(input: UpdateUserInput!): User!
  deleteUser(input: DeleteUserInput!): User!
}


`

export const typeDefs = `#graphql
  type Reward {
    id: Int!
    date: String!
    status: String!
    type: String!
    reason: String!
    description: String!
    comments: String
    createdAt: String!
    updatedAt: String!
  }

  input CreateRewardInput {
    date: String!
    status: String!
    type: String!
    reason: String!
    description: String!
    comments: String
  }

  type Query {
    rewards: [Reward!]!
  }

  input UpdateRewardInput {
    date: String
    status: String
    type: String
    reason: String
    description: String
    comments: String
  }

  type Mutation {
    createReward(input: CreateRewardInput!): Reward!
    updateReward(id: Int!, input: UpdateRewardInput!): Reward!
    deleteReward(id: Int!): Reward!
  }
`;

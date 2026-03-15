import prisma from "../lib/prisma";

export const resolvers = {
    Query: {
        rewards: () =>
            prisma.reward.findMany({ orderBy: { createdAt: "desc" } }),
    },
    Mutation: {
        createReward: (_, { input }) =>
            prisma.reward.create({
                data: {
                    date: new Date(input.date),
                    status: input.status,
                    type: input.type,
                    reason: input.reason,
                    description: input.description,
                    comments: input.comments,
                },
            }),
        updateReward: (_, { id, input }) => {
            const data = { ...input };
            if (data.date) data.date = new Date(data.date);
            return prisma.reward.update({ where: { id }, data });
        },
        deleteReward: (_, { id }) => prisma.reward.delete({ where: { id } }),
    },
};

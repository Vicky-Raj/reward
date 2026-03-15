import prisma from "../../lib/prisma";

export default async function handler(req, res) {
    if (req.method === "POST") {
        const input = req.body;
        await prisma.reward.create({
            data: {
                date: new Date(input.date),
                status: input.status,
                type: input.type,
                reason: input.reason,
                description: input.description,
                comments: input.comments,
            },
        });
        return res.status(201).json({
            created: true,
        });
    }
    if (req.method === "DELETE") {
        const input = req.body;
        await prisma.reward.delete({
            where: {
                id: input.id,
            },
        });
        return res.status(200).json({
            deleted: true,
        });
    }
    if(req.method === "PUT") {
        //implement update
    }
    res.status(200).json({
        rewards: await prisma.reward.findMany({
            orderBy: { createdAt: "desc" },
        }),
    });
}

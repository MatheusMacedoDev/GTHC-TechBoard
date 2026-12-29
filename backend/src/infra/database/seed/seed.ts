import bcrypt from "bcrypt";

import type { PrismaClient } from "../../../../generated/prisma/client";
import { candidateSeed, jobSeeds, recruiterSeed } from "./data";

const DEFAULT_PASSWORD = "TechBoardDev123!";

export default async function seed(prisma: PrismaClient) {
    const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 10);

    await prisma.$transaction(async (transaction) => {
        await transaction.savedJob.deleteMany();
        await transaction.job.deleteMany();
        await transaction.user.deleteMany();

        const recruiter = await transaction.user.create({
            data: {
                ...recruiterSeed,
                password: passwordHash,
            },
        });

        const candidate = await transaction.user.create({
            data: {
                ...candidateSeed,
                password: passwordHash,
            },
        });

        for (const { quickNote, ...jobData } of jobSeeds) {
            const job = await transaction.job.create({
                data: {
                    ...jobData,
                    recruiterUserId: recruiter.id,
                },
            });

            await transaction.savedJob.create({
                data: {
                    userId: candidate.id,
                    jobId: job.id,
                    quickNote,
                },
            });
        }
    });
}

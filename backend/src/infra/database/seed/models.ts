import type {
    JobLevel,
    JobModel,
    JobStatus,
    Role,
} from "../../../../generated/prisma/client";

export type UserSeed = {
    name: string;
    email: string;
    role: Role;
};

export type JobSeed = {
    title: string;
    description: string;
    location: string;
    company: string;
    jobModel: JobModel;
    jobLevel: JobLevel;
    jobStatus: JobStatus;
    salary?: string;
    requirements: string[];
    applicationEmail?: string;
    applicationLink?: string;
    applicationDeadline: Date;
    quickNote: string;
};

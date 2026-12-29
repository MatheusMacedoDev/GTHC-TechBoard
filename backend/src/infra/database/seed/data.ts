import type { JobSeed, UserSeed } from "./models";

const daysFromNow = (days: number) =>
    new Date(Date.now() + days * 24 * 60 * 60 * 1000);

export const recruiterSeed: UserSeed = {
    name: "Camila Rocha",
    email: "camila.rocha@techboard.example",
    role: "RECRUITER",
};

export const candidateSeed: UserSeed = {
    name: "Luiza Ribeiro",
    email: "luiza.ribeiro@techboard.example",
    role: "CANDIDATE",
};

export const jobSeeds: JobSeed[] = [
    {
        title: "Desenvolvedor(a) Front-end Jr",
        description:
            "Buscamos uma pessoa desenvolvedora em início de carreira para construir interfaces acessíveis com React.",
        location: "Brasil",
        company: "Orbit Bank",
        jobModel: "REMOTE",
        jobLevel: "JUNIOR",
        jobStatus: "ACTIVE",
        salary: "R$ 4.500–6.000",
        requirements: ["React", "TypeScript"],
        applicationLink: "https://example.com/apply/orbit-bank-frontend-jr",
        applicationDeadline: daysFromNow(11),
        quickNote: "Revisar portfólio e destacar projeto de acessibilidade.",
    },
    {
        title: "Estágio em Engenharia de Software",
        description:
            "Uma oportunidade para aprender desenvolvimento de software com acompanhamento de uma equipe experiente.",
        location: "São Paulo, SP",
        company: "Nuvem Lab",
        jobModel: "HYBRID",
        jobLevel: "INTERN",
        jobStatus: "ACTIVE",
        salary: "R$ 2.200",
        requirements: ["Node", "PostgreSQL", "Estágio"],
        applicationLink: "https://example.com/apply/nuvem-lab-estagio",
        applicationDeadline: daysFromNow(5),
        quickNote: "Pedir indicação para a Marina antes de enviar.",
    },
    {
        title: "Pessoa Desenvolvedora Python Jr",
        description:
            "Ajude a desenvolver APIs e serviços de dados usando Python e Django.",
        location: "América Latina",
        company: "Cora Data",
        jobModel: "REMOTE",
        jobLevel: "JUNIOR",
        jobStatus: "ACTIVE",
        salary: "R$ 5.000–6.500",
        requirements: ["Python", "Django", "Jr"],
        applicationLink: "https://example.com/apply/cora-data-python-jr",
        applicationDeadline: daysFromNow(3),
        quickNote: "Separar case da API de finanças pessoais.",
    },
    {
        title: "Estágio Front-end — Design Systems",
        description:
            "Apoie a criação e manutenção de componentes reutilizáveis para produtos digitais.",
        location: "Curitiba, PR",
        company: "Pixelhaus",
        jobModel: "HYBRID",
        jobLevel: "INTERN",
        jobStatus: "ACTIVE",
        salary: "R$ 2.000",
        requirements: ["React", "Figma", "Estágio"],
        applicationLink: "https://example.com/apply/pixelhaus-design-systems",
        applicationDeadline: daysFromNow(17),
        quickNote: "Acompanhar retorno da candidatura na próxima semana.",
    },
];

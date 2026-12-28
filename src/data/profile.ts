export const links = {
    linkedin: 'https://www.linkedin.com/in/guilherme-freitas-do-nascimento-53b804266/',
    github: 'https://github.com/srfreitass',
};

export const experience = [
    {
        role: 'Desenvolvedor front-end',
        company: 'Squadra Digital',
        url: 'https://squadra.com.br',
        period: 'dez. 2025 – atual',
        description: 'Interfaces em React para diferentes clientes, dentro das rotinas ágeis dos times.',
        stack: ['React'],
    },
    {
        role: 'Cofundador',
        company: 'OrionXS',
        url: 'https://orionxs.com.br',
        period: 'atual',
        description: 'Software sob medida para a indústria de autopeças.',
        stack: [],
    },
    {
        role: 'Desenvolvedor full-stack',
        company: 'Baikal Security',
        url: 'https://baikalsec.com',
        period: 'ago. 2025 – dez. 2025',
        description: 'Manutenção e novas funcionalidades do CyberTracker, plataforma de gestão da superfície de ataque.',
        stack: ['Ruby on Rails', 'React'],
    },
    {
        role: 'Desenvolvedor mobile',
        company: 'Gerente Boviplan (Gerbov)',
        url: 'https://www.gerbov.com.br/',
        period: 'dez. 2024 – jun. 2025',
        description: 'Manutenção e novas funcionalidades do app Gerbov, um ERP para propriedades rurais.',
        stack: ['Kotlin', 'Android SDK', 'Room', 'MVVM'],
    },
];

export const projects = [
    {
        name: 'Black Friday Scaling',
        url: 'https://github.com/SrFreitass/black-friday-scaling',
        description: 'Teste de carga de uma loja com pico de 2.826 req/s. Com 4 réplicas, a vazão foi de 919 para 2.648 req/s.',
        stack: ['Fastify', 'Nginx', 'Prometheus', 'k6'],
    },
    {
        name: 'Mecânico Premiado',
        url: 'https://mecanicopremiado.originallparts.com.br',
        description: 'Plataforma de prêmios para os clientes que mais compram produtos OriginALLParts.',
        stack: ['Next.js', 'Fastify', 'PostgreSQL', 'Prisma'],
    },
    {
        name: 'Encurtador de URL',
        url: 'https://github.com/SrFreitass/url.shortener.clj',
        description: 'Encurtador de links escrito em Clojure, com os endereços guardados no Datomic.',
        stack: ['Clojure', 'Datomic', 'Docker'],
    },
    {
        name: 'Bookmark',
        url: 'https://github.com/SrFreitass/bookmark.freitasdev.com.br',
        description: 'Gestão de biblioteca que funciona offline, com livros, usuários e empréstimos.',
        stack: ['Electron', 'Next.js', 'Firebase'],
    },
];

export const stack = [
    { area: 'Front-end', items: ['TypeScript', 'JavaScript', 'React', 'Next.js'] },
    { area: 'Back-end', items: ['Node.js', 'Fastify', 'PHP', 'Python', 'Ruby on Rails'] },
    { area: 'Mobile', items: ['Kotlin'] },
    { area: 'Dados e infra', items: ['PostgreSQL', 'MySQL', 'Docker', 'Linux'] },
    { area: 'IA', items: ['Claude Code'] },
];

export const education = [
    { course: 'Ciência da Computação', school: 'Universidade Católica Dom Bosco', url: 'https://ucdb.br', period: 'cursando' },
    { course: 'Técnico em Desenvolvimento de Sistemas', school: 'Senac Hub Academy', url: 'https://ms.senac.br', period: 'mar. 2024 – jan. 2026' },
];

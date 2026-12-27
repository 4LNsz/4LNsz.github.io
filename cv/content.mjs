/**
 * What the CV says that the page does not.
 *
 * [CV] Every sentence is Alan's own, from his LinkedIn profile as it
 * stood on 2026-04-14, in Portuguese and in English. This file keeps the
 * wording, so it is also the record the [CV] marks in the locale files
 * point to. Only the setting changed: a list LinkedIn runs together into
 * one paragraph is a list again. LinkedIn's "top skills" field is not
 * here, for the reason given in the locale files.
 *
 * [AL] Lisboa Group and Vibe Group are not on that profile yet: the work
 * there is what Alan said on 2026-12-27, set as a list and not in his
 * voice, because he did not write the sentences.
 *
 * Roles, companies, dates, the stack, the languages and the contact
 * channels are not here: build.mjs reads them from the locale files and
 * src/config.js, so the page and the CV cannot disagree. `jobs` is keyed
 * by `org` in `path.rows`, and build.mjs stops if one has no match.
 */
export default {
  pt: {
    doc: "Currículo",
    fullName: "Alan Renan Soares Sobral Sena",
    headline: ["Engenheiro de Software", "Especialista em Lua", "Sistemas de Alta Performance & Escala", "Otimização de CPU e RAM"],
    heads: { summary: "Resumo", work: "Experiência", study: "Formação", site: "Portfólio", name: "Nome", place: "Local" },
    summary: [
      "Mais do que apenas escrever código, meu foco é a saúde e a eficiência do software. Sou um Engenheiro de Software focado em Back-end e sistemas de simulação em tempo real, onde o maior desafio é manter ambientes estáveis e performáticos para centenas de usuários simultâneos.",
      "Gosto de lidar com o que está “debaixo do capô”. Minha rotina envolve arquitetar lógicas complexas e, principalmente, resolver gargalos de performance. Tenho o hábito de analisar sistemas sob estresse para encontrar formas de reduzir o consumo de hardware (CPU/RAM), transformando infraestruturas pesadas em soluções leves e escaláveis. Além da parte técnica, tenho experiência gerenciando equipes e definindo roadmaps, garantindo que a entrega técnica esteja alinhada aos objetivos do negócio.",
    ],
    points: [
      "Especialista em lógica para ambientes de alta concorrência.",
      "Histórico real em reduzir custos operacionais através de refatoração de sistemas críticos.",
      "Embora meu foco seja Back-end, possuo total autonomia para transitar em React e Vue.js, integrando interfaces modernas ao núcleo do sistema com agilidade.",
      "Experiência em MySQL/MariaDB, monitoramento de servidores e arquitetura de software de ponta a ponta.",
    ],
    jobs: {
      "Lisboa Group": {
        points: [
          "Novas funcionalidades e sistemas para os servidores.",
          "Otimização de performance: redução do consumo de CPU e memória e resolução de gargalos.",
          "Manutenção do que já existe e correção de falhas.",
        ],
      },
      "Vibe Group": {
        points: ["Em paralelo à Lisboa Group, com o mesmo trabalho: novas funcionalidades, otimização de performance, manutenção e correção."],
      },
      WinsVue: {
        lead: "Atuei no desenvolvimento e sustentação de ecossistemas de alta complexidade voltados para sistemas de simulação em tempo real (Roleplay) com alta concorrência de usuários. Meu foco principal foi garantir a estabilidade e a escalabilidade de ambientes virtuais dinâmicos, equilibrando a entrega de novas funcionalidades com a saúde da infraestrutura.",
        points: [
          "Projetei e implementei sistemas robustos utilizando Lua, TypeScript e JavaScript, focando em lógica de back-end para processamento de dados em tempo real e persistência de estados complexos.",
          "Liderei iniciativas de refatoração que resultaram em reduções drásticas no consumo de CPU e memória em diversos sistemas críticos, elevando a fluidez da experiência do usuário e reduzindo custos operacionais de infraestrutura.",
          "Auxiliei ativamente nas tomadas de decisão técnicas e no planejamento de novos sistemas, utilizando uma visão analítica para antecipar gargalos e definir a arquitetura de software mais eficiente.",
          "Desenvolvi soluções de back-end integradas a interfaces reativas em React e Vue.js, assegurando uma comunicação performática e intuitiva entre o núcleo do servidor e o front-end.",
          "Implementei rotinas de monitoramento e diagnósticos de servidor, atuando na resolução ágil de problemas complexos e garantindo a alta disponibilidade do ambiente.",
          "Colaborei no roadmap de atualizações, traduzindo necessidades da comunidade em soluções técnicas sustentáveis e inovadoras.",
        ],
      },
      Energy: {
        points: [
          "Liderei o gerenciamento de uma equipe de desenvolvimento back-end, distribuindo funções, definindo objetivos e garantindo a qualidade do produto.",
          "Atuei como desenvolvedor back-end focado na implantação de novas funcionalidades, otimizações de sistemas e resolução de problemas operacionais.",
          "Implementei novas lógicas de programação que resultaram em códigos mais eficientes.",
          "Reestruturei a parte operacional dos sistemas, criando um fluxo mais limpo e de fácil entendimento para a equipe.",
        ],
      },
      "Garty Group": {
        points: [
          "Desempenhei um papel como desenvolvedor back-end para uma empresa focada em FiveM.",
          "Fui responsável pela implantação de novas funcionalidades, otimizações e soluções para problemas operacionais.",
          "Prestei suporte a 4 servidores distintos, oferecendo soluções e funcionalidades personalizadas que atendiam às necessidades de cada um.",
        ],
      },
    },
  },

  en: {
    doc: "CV",
    fullName: "Alan Renan Soares Sobral Sena",
    headline: ["Software Engineer", "Lua Specialist", "High-Performance Systems & Scalability", "Back-end Optimization"],
    heads: { summary: "Summary", work: "Experience", study: "Education", site: "Portfolio", name: "Name", place: "Based in" },
    summary: [
      "I’m a Back-end Software Engineer focused on what’s “under the hood.” My expertise lies in Lua and high-concurrency simulation systems—environments where the challenge isn’t just making the code work, but ensuring it runs flawlessly for hundreds of simultaneous users.",
      "I thrive on solving performance headaches. My routine involves architecting complex logic and, more importantly, hunting down bottlenecks. I have a proven track record of analyzing systems under stress to find ways to slash hardware consumption (CPU/RAM), turning resource-heavy infrastructures into lean, scalable solutions. Beyond the technical side, I have experience leading teams and defining roadmaps, ensuring that technical delivery stays aligned with business goals.",
    ],
    points: [
      "Deep knowledge of building logic for real-time environments with high user density.",
      "Real-world experience in reducing operational costs and latency through intelligent refactoring.",
      "While my heart is in the Back-end, I am fully autonomous in React and Vue.js, allowing me to integrate modern interfaces into the core system without missing a beat.",
      "Solid experience with MySQL/MariaDB, server monitoring, and end-to-end software architecture.",
    ],
    jobs: {
      "Lisboa Group": {
        points: [
          "New features and systems for the servers.",
          "Performance optimization: lower CPU and memory consumption, and bottlenecks resolved.",
          "Maintenance of what already exists, and fixes.",
        ],
      },
      "Vibe Group": {
        points: ["Alongside Lisboa Group, with the same work: new features, performance optimization, maintenance and fixes."],
      },
      WinsVue: {
        lead: "I worked on the development and maintenance of high-complexity ecosystems for real-time simulation systems (Roleplay) with high user concurrency. My primary focus was ensuring the stability and scalability of dynamic virtual environments, effectively balancing the delivery of new features with infrastructure health.",
        points: [
          "Designed and implemented robust systems using Lua, TypeScript, and JavaScript, focusing on back-end logic for real-time data processing and complex state persistence.",
          "Led refactoring initiatives that resulted in drastic reductions in CPU and memory consumption across several critical systems, significantly enhancing user experience fluidity and reducing operational costs.",
          "Actively contributed to technical decision-making and system planning, leveraging an analytical mindset to anticipate bottlenecks and define efficient software architectures.",
          "Developed back-end solutions integrated with reactive interfaces in React and Vue.js, ensuring high-performance and intuitive communication between the server core and the front-end.",
          "Implemented server monitoring and diagnostic routines, providing agile resolution for complex issues and ensuring high environment availability under heavy load.",
          "Partnered on the update roadmap, translating community needs into sustainable, innovative, and user-centric technical solutions.",
        ],
      },
      Energy: {
        points: [
          "I led the management of a back-end development team, distributing roles, defining objectives, and ensuring product quality.",
          "I worked as a back-end developer focused on implementing new functionalities, system optimizations, and resolving operational issues.",
          "I implemented new programming logic that resulted in more efficient code.",
          "I restructured the operational part of the systems, creating a cleaner and more easily understandable workflow for the team.",
        ],
      },
      "Garty Group": {
        points: [
          "I played a role as a back-end developer for a company focused on FiveM.",
          "I was responsible for implementing new functionalities, optimizations, and solutions for operational problems.",
          "I provided support for 4 distinct servers, offering personalized solutions and functionalities that met the needs of each one.",
        ],
      },
    },
  },
};

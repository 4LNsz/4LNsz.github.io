/**
 * TODO o conteúdo deste arquivo é rastreável a uma das duas fontes:
 *   [CV]  Currículo do LinkedIn (PT-BR e ENG)
 *   [GH]  github.com/4LNsz
 *   [AL]  Confirmado diretamente por Alan nesta conversa
 *   [SIM] Descreve o que motion/field.js faz, não o Alan; muda junto
 *         com aquele código
 *
 * Nada é inferido, arredondado ou "preenchido para compor". Se um fato
 * não estiver em nenhuma das duas, ele não entra aqui — mesmo que soe
 * plausível. Ao adicionar algo, cite a fonte no comentário.
 */
export default {
  __meta: { order: 1, code: "PT", name: "Português", locale: "pt-BR", htmlLang: "pt-BR", region: "BR", title: "Alan Sena — Engenheiro de Software",
    // O que um resultado de busca e um link compartilhado dizem. [CV]
    description: "Engenheiro de software back-end. Sistemas de alta concorrência e simulação em tempo real." },

  nav: { profile: "Perfil", practice: "Atuação", bench: "Bancada", stack: "Stack", path: "Trajetória", contact: "Contato" },
  meta: { based: "Base", time: "Horário local" },
  ui: {
    toDark: "Mudar para o tema escuro",
    toLight: "Mudar para o tema claro",
    menu: "Abrir o menu",
    menuClose: "Fechar o menu",
    skip: "Ir para o conteúdo",
    // Enquanto o app é chamado (core/applink.js). {app} é o nome do
    // canal. A frase é uma só, com o lugar do nome marcado: cada idioma
    // põe o nome e o artigo onde a própria gramática pede.
    opening: "Abrindo o {app}…",
    language: "Idioma",
  },

  hero: {
    // [CV] Primeira frase do resumo do LinkedIn, na íntegra. Estava com
    // duas frases e ocupava seis linhas antes do ALAN, o que deixava a
    // primeira tela pesada — o resto do resumo está no PDF, a um clique.
    statement: "Mais do que apenas escrever código, meu foco é a saúde e a eficiência do software.",
    role: "Engenheiro de Software",              // [CV] título do perfil
    // [CV] Da headline do perfil, palavra por palavra: "Engenheiro de
    // Software | Especialista em Lua | Sistemas de Alta Performance &
    // Escala | Otimização de CPU e RAM | TS · React · Vue". Mora aqui,
    // na primeira tela, e saiu das Especialidades: é a palavra que um
    // recrutador procura e que quem contrata um projeto contrata.
    spec: "Especialista em Lua",
    based: "Caruaru, PE — Brasil",               // [CV] localidade
    focus: "Back-end / Tempo real",              // [CV] resumo
    // Rótulos do painel do hero. Os VALORES são medidos em tempo de
    // execução por motion/field.js — nenhum é escrito aqui.
    hud: {
      sessions: "Sessões",
      tick: "Tick",
      jitter: "Desvio",
      budget: "Do orçamento",
      load: "+ Carga",
      reset: "Reiniciar",
    },
    // [SIM] As quatro legendas descrevem o que motion/field.js faz, e
    // só isso. Mudou o código, muda a legenda.
    figLabel: "Simulação ao vivo: cada ponto é uma sessão.",
    // [SIM] Um clique (ou toque) no campo adiciona sessões onde foi dado
    // (motion/field.js). Nada na página dizia isso.
    press: {
      click: "Clique no círculo para adicionar sessões",
      tap: "Toque no círculo para adicionar sessões",
    },
    fig: [
      { t: "Sessão", d: "cada ponto é uma, e todas andam a cada tick" },
      { t: "Vizinhança", d: "busca em grade espacial, nunca todos contra todos" },
      { t: "Tick medido", d: "passo e desenho, cronometrados neste navegador" },
      { t: "Orçamento do quadro", d: "a volta inteira são 16,7 ms, um quadro a 60 Hz" },
    ],
    // [SIM] A escala do registro é fixa em 2 ms; o quadro de 16,7 ms
    // fica 8,35 vezes acima dela. Mudou TRACE_MAX_MS, muda a frase.
    strip: {
      title: "Registro do tick",
      // Uma frase só, guardada em duas orações para que cada uma quebre
      // de linha por conta própria.
      note: ["um ponto por quadro;", "a linha só sobe quando entra carga"],
      total: "tick",
      step: "passo",
      scale: "O orçamento do quadro, 16,7 ms, fica oito vezes acima desta escala",
      mark: "carga",
    },
    // [AL] Os dois públicos, em peso igual: quem contrata para um
    // projeto e quem contrata para uma vaga.
    doors: {
      project: { t: "Para um projeto", d: "Discord, o canal principal" },
      role: { t: "Para uma vaga", d: "Currículo em PDF" },
    },
  },

  /**
   * A seção 01 é dirigida por dados. `about` é um array de parágrafos e
   * `blocks` um array de listas — acrescentar uma segunda formação, uma
   * certificação nova ou mais uma especialidade é acrescentar um item,
   * sem tocar em CSS ou renderizador. Um bloco vazio some sozinho.
   *
   * O texto é o resumo do LinkedIn, na íntegra, a partir da segunda
   * frase — a primeira já é o statement do hero.
   */
  profile: {
    about: [
      "Sou um Engenheiro de Software focado em Back-end e sistemas de simulação em tempo real, onde o maior desafio é manter ambientes estáveis e performáticos para centenas de usuários simultâneos.",
      "Gosto de lidar com o que está “debaixo do capô”. Minha rotina envolve arquitetar lógicas complexas e, principalmente, resolver gargalos de performance. Tenho o hábito de analisar sistemas sob estresse para encontrar formas de reduzir o consumo de hardware (CPU/RAM), transformando infraestruturas pesadas em soluções leves e escaláveis.",
      // Um terceiro parágrafo ficava aqui — "Além da parte técnica,
      // tenho experiência gerenciando equipes e definindo roadmaps…".
      // O fato não sumiu da página: a seção 04 registra a gestão da
      // equipe de back-end na Energy, que é onde ela aconteceu. Aqui
      // era a mesma informação contada uma segunda vez.
    ],
    /**
     * Cinco blocos curtos, não seis longos.
     *
     * Esta lista chegou a ter vinte itens, e o efeito era o oposto do
     * pretendido: uma parede de tópicos que ninguém lê, repetindo o que
     * as seções 02, 03 e 04 já dizem. Duas regras a mantêm curta:
     *
     *   1. Se o fato já aparece em outra seção, ele NÃO se repete aqui.
     *   2. Fato de duas palavras vira `chips`, não `items` — o
     *      renderizador emite pílulas em vez de linhas com marcador.
     *
     * Nada foi reescrito para encurtar, só removido: cada linha que
     * sobrou continua idêntica à fonte que a marca.
     */
    blocks: [
      {
        // [AL] Nacionalidade e o início em 2018, confirmados por Alan.
        // [CV] O vínculo formal começa na Garty Group, janeiro de 2022.
        //
        // As duas datas ficam juntas de propósito. Só "desde 2022"
        // apagava quatro anos de prática; só "desde 2018" divergiria do
        // LinkedIn, onde o primeiro cargo é 2022 — e divergência entre o
        // site e o perfil vira pergunta na entrevista. Juntas, contam a
        // trajetória inteira sem que nenhuma das duas possa ser
        // contestada.
        //
        // Ano de início, nunca contagem de anos: "6 anos de experiência"
        // fica errado sozinho a cada aniversário.
        //
        // A frase "desenvolvendo desde 2018 · profissionalmente desde
        // 2022" morava aqui. Ela não sumiu: virou `path.since` e
        // rotula o trecho tracejado do diagrama da Trajetória, que é
        // onde esse período aparece desenhado. Um fato, um lugar.
        title: "Dados",
        items: [
          "Nacionalidade brasileira",
        ],
      },
      {
        // [CV] Os dois itens seguintes da headline do perfil, palavra por
        // palavra e em caixa de frase ("Sistemas de Alta Performance &
        // Escala | Otimização de CPU e RAM"), e um do resumo ("lógica para
        // ambientes de alta concorrência", "simulação em tempo real").
        // "Especialista em Lua", o primeiro da headline, subiu para a
        // primeira tela (hero.spec) e não se repete aqui.
        //
        // Saíram daqui outras quatro, todas por repetição e nenhuma por
        // dúvida sobre o fato: React/Vue.js (linha Front-end da seção
        // 02), MySQL/MariaDB (linha Dados da 02), monitoramento e
        // arquitetura de ponta a ponta (painéis 03 e 04 da seção 03),
        // FiveM (linha Plataforma da 02 e a Garty Group na 04) e
        // redução de custo operacional (painel 02 da seção 03).
        title: "Especialidades",
        items: [
          "Sistemas de alta performance e escala",
          "Otimização de CPU e RAM",
          "Alta concorrência e tempo real",
        ],
      },
      {
        // [AL] Nativo primeiro, depois por relevância para trabalho
        // internacional. Em `chips` porque são rótulos de duas palavras:
        // como linhas de lista ocupavam três linhas inteiras para dizer
        // o que três pílulas dizem de relance.
        title: "Idiomas",
        chips: ["PT · nativo", "EN · intermediário", "ES · intermediário"],
      },
      {
        // [AL] Aceita qualquer arranjo. Três palavras, sem hierarquia
        // entre elas.
        //
        // Havia um "· preferência" no remoto e um quarto chip,
        // "Disponível para mudança". Alan mandou tirar os dois, e a
        // leitura melhora: a preferência transformava uma lista de
        // opções abertas num pedido, e anunciar disponibilidade para
        // mudar responde uma pergunta que ninguém fez ainda — é assunto
        // de conversa, não de vitrine. Os dois fatos continuam
        // verdadeiros; só não são publicados. Não reintroduzir sem ele
        // pedir.
        title: "Disponibilidade",
        chips: ["Remoto", "Presencial", "Híbrido"],
      },
      {
        // [CV] Seção Certifications. Fica aqui e NÃO na seção 04: são
        // credenciais que crescem em número, e lista é a forma certa
        // para isso. A formação em si vive na linha do tempo do 04 —
        // repetir nos dois lugares era a duplicação que Alan apontou.
        title: "Certificações",
        items: ["IV Semana Nacional da Área da Tecnologia da Informação — 5 certificados"],
      },
      // Dois blocos saíram inteiros.
      //
      // "Principais competências" vinha do campo Top Skills do LinkedIn
      // — TypeScript, UX e Figma. Alan confirmou que não são as
      // competências principais dele: aquele campo é derivado de
      // endossos, não curado. Não repopular a partir dele.
      //
      // "Como eu trabalho" tinha quatro linhas de método já ditas em
      // outro lugar: "analisar sistemas sob estresse" é o segundo
      // parágrafo da apresentação, e antecipar gargalos, arquitetura e
      // alinhamento com o negócio são os painéis 02 e 03 da seção 03.
    ],
  },

  // Só o que tem fonte: o currículo, o perfil do GitHub ou, desde
  // 2026-12-27, o que Alan mandou acrescentar do trabalho de hoje [AL].
  // Desse último entrou o que o código dele usa em peso: Vite, oxmysql,
  // vRP, Turborepo, pnpm e Vitest. Ficou de fora o que aparece pouco
  // (Tailwind, Pinia) e o que ele ainda não disse que sustenta numa
  // entrevista (Python, PowerShell). Vue vem antes de React porque é o
  // que ele usa hoje.
  stack: {
    rows: [
      { name: "Back-end",    items: ["Lua", "Node.js", "TypeScript", "JavaScript"] }, // [CV] WinsVue + [GH]
      { name: "Front-end",   items: ["Vue.js", "React", "Vite"] }, // [CV] resumo + [GH] + [AL] Vite
      { name: "Dados",       items: ["MySQL", "MariaDB", "oxmysql"] }, // [CV] resumo + [GH] + [AL] oxmysql
      { name: "Plataforma",  items: ["FiveM", "CFX.RE", "vRP"] }, // [GH] + [AL] vRP
      { name: "Ferramentas", items: ["Git", "VS Code", "Figma", "Turborepo", "pnpm", "Vitest"] }, // [GH] + [CV] competências + [AL] Turborepo, pnpm, Vitest
    ],
  },

  // Domínios de atuação descritos a partir do que o currículo relata em
  // cada cargo. Continuam sendo capacidades, não sistemas nomeados —
  // ver a seção Privacy do CLAUDE.md.
  practice: {
    items: [
      {
        title: "Simulação em tempo real",
        desc: "Ecossistemas de alta complexidade com centenas de usuários simultâneos. Processamento de dados em tempo real e persistência de estados complexos, mantendo ambientes dinâmicos estáveis sob carga.",
        tags: ["Lua", "Alta concorrência", "Estado persistente"],
      },
      {
        title: "Otimização de performance",
        desc: "Análise de sistemas sob estresse para encontrar formas de reduzir o consumo de hardware. Refatoração de sistemas críticos com redução de CPU e memória e queda de custo operacional de infraestrutura.",
        tags: ["CPU / RAM", "Refatoração", "Custo operacional"],
      },
      {
        title: "Arquitetura e decisão técnica",
        desc: "Planejamento de novos sistemas e arquitetura de software de ponta a ponta, antecipando gargalos antes que virem problema, e integração entre o núcleo do servidor e interfaces reativas.",
        tags: ["Arquitetura", "React", "Vue.js"],
      },
      {
        title: "Monitoramento e diagnóstico",
        desc: "Rotinas de monitoramento e diagnóstico de servidor, com resolução ágil de problemas complexos para garantir a alta disponibilidade do ambiente.",
        tags: ["Monitoramento", "Disponibilidade", "MySQL"],
      },
    ],
  },

  // [SIM] A bancada (motion/bench.js) mede no aparelho do visitante a
  // busca que o mostrador usa contra a forma ingênua. Todo número da
  // frase `result` vem da medição; nenhum é escrito aqui.
  bench: {
    say: "Quais sessões estão perto umas das outras? O mostrador refaz essa pergunta a cada quadro. Comparar todos contra todos dá a resposta, mas o custo cresce com o quadrado das sessões. A grade só compara cada uma com as células vizinhas.",
    fig: "Gráfico do custo das duas buscas, em milissegundos, conforme o número de sessões. A tabela ao lado traz os mesmos números.",
    sessions: "Sessões",
    all: "Todos contra todos",
    grid: "Grade",
    frame: "Um quadro, {ms}\u00a0ms",
    result: "Com {n} sessões, {allTests} comparações viram {gridTests}, e {all}\u00a0ms viram {grid}\u00a0ms. As duas buscas acham os mesmos {pairs} pares.",
    run: "Medir",
    again: "Medir de novo",
    running: "Medindo…",
  },

  // [CV] Períodos, títulos e ordem exatamente como no currículo. Os
  // meses ficam porque a Garty Group durou três meses dentro de 2022, o
  // mesmo ano em que a Energy começou.
  path: {
    cv: "Currículo completo",
    cvView: "Visualizar",
    cvGet: "Baixar",
    cols: { when: "Período", who: "Função e empresa", what: "Serviço executado" },
    // [AL] A frase é a dele, inteira. Ela morava no bloco "Dados" da
    // seção Perfil; agora rotula o trecho tracejado do diagrama.
    since: "Desenvolvendo desde 2018 · profissionalmente desde 2022",
    sinceYear: 2018,
    // [CV] Não é afirmação nova: é o que as datas abaixo já dizem,
    // lido no diagrama.
    together: "As duas linhas correm juntas",
    fig: "Diagrama da trajetória: trabalho e curso ao longo dos anos.",
    // `from` e `to` são [ano, mês] e repetem `when` em forma que o
    // diagrama consegue ler. Mudou um, muda o outro. Trabalho atual não
    // tem `to`.
    rows: [
      {
        // [AL, 2026-12-27] Empresas, início, função e serviço ditos por
        // ele. Sem `to`: ainda está lá, e o diagrama desenha a linha até
        // o dia de hoje.
        when: "ago 2026 — hoje",
        from: [2026, 8],
        role: "Desenvolvedor Back-end",
        org: "Lisboa Group",
        note: "Novas funcionalidades, otimização de performance, manutenção e correção.",
      },
      {
        // [AL, 2026-12-27] As duas ao mesmo tempo, com o mesmo serviço.
        when: "ago 2026 — hoje",
        from: [2026, 8],
        role: "Desenvolvedor Back-end",
        org: "Vibe Group",
        note: "Em paralelo à Lisboa Group: novas funcionalidades, otimização de performance, manutenção e correção.",
      },
      {
        when: "ago 2025 — abr 2026",
        from: [2025, 8], to: [2026, 4],
        role: "Desenvolvedor Back-end",
        org: "WinsVue",
        note: "Ecossistemas de simulação em tempo real com alta concorrência de usuários. Refatorações que reduziram consumo de CPU e memória em sistemas críticos, além de rotinas de monitoramento e diagnóstico de servidor.",
      },
      {
        when: "ago 2022 — jun 2025",
        from: [2022, 8], to: [2025, 6],
        role: "Desenvolvedor de Software",
        org: "Energy",
        note: "Gestão da equipe de back-end — distribuição de funções, definição de objetivos e qualidade do produto — somada ao desenvolvimento de novas funcionalidades e à reestruturação operacional dos sistemas.",
      },
      {
        when: "jan — mar 2022",
        from: [2022, 1], to: [2022, 3],
        role: "Desenvolvedor de Software",
        org: "Garty Group",
        note: "Back-end em empresa focada em FiveM, atendendo quatro servidores distintos com funcionalidades sob medida, otimizações e resolução de problemas operacionais.",
      },
      {
        when: "2020 — 2024",
        from: [2020, 1], to: [2024, 12], kind: "study",
        role: "Ciência da Computação",
        org: "UniFavip Wyden — Bacharelado",
        // Sem nota de propósito. A ementa que estava aqui era invenção,
        // e as certificações que a substituíram passaram para a seção
        // 01, onde crescem como lista. `note` é opcional — o
        // renderizador omite a coluna quando ela falta.
      },
    ],
  },

  // A página 404 (404.html): o endereço pedido não existe aqui.
  notFound: {
    title: "Página não encontrada",
    body: "Este endereço não existe aqui. O portfólio está na página inicial.",
    home: "Ir para o portfólio",
  },

  contact: {
    big: "VAMOS CONVERSAR",
    primary: "Canal principal",
  },
};

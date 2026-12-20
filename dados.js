// Altere o conteúdo aqui e atualize a página. Deixe em branco os contatos que não quiser mostrar.
window.portfolio = {
  nome: "Wagner Marques",
  foto: "perfil.webp",
  cargo: "Desenvolvedor Full-Stack & Unity",
  local: "Rio Grande do Sul, Brasil",
  disponibilidade: "Disponível para freelas e estágio",
  bio: "Sou desenvolvedor full-stack, UX/UI designer, web designer e game designer. Crio jogos, sistemas web e interfaces, da experiência de quem usa até o código que roda por trás.",
  contato: {
    linkedin: "",
    github: "https://github.com/wagnermarquesdev",
    instagram: "https://www.instagram.com/wagnermarquesdev/",
    whatsapp: "5551985930040",
    email: "",
    itchio: "",
  },
  sobre: [
    "Estudo Engenharia de Software na Anhanguera desde 2022. Trabalho como freelancer com desenvolvimento web, design e arte 3D. Minha experiência em suporte técnico me ensinou a olhar para o software do ponto de vista de quem vai usá-lo.",
    "Começo pela parte que dá para testar. Em um jogo, experimento a mecânica antes da arte final. Em uma ferramenta, monto primeiro a tela que resolve o problema e acompanho como as pessoas usam cada função.",
    "Nos projetos autorais, cuido do conceito e do desenvolvimento. Em Sculkito’s Field, parte dos recursos visuais foi criada com auxílio de IA sob minha direção de arte.",
  ],
  habilidades: {
    Linguagens: "C#, C++, TypeScript, JavaScript, Python, Lua e HTML/CSS",
    Ferramentas: "Unity 6, PixiJS, Tauri, Node.js, Blockbench, Blender e Maya",
    Idiomas: "Português nativo, inglês avançado e espanhol intermediário",
  },
  projetos: [
    {
      id: "crimson",
      nome: "Crimson Tales",
      grupo: ["Jogos"],
      estado: "Em desenvolvimento",
      tipo: "RPG de ação",
      tags: ["Voxel", "Game design", "Blockbench", "Unity", "Unreal Engine"],
      resumo:
        "Um RPG de ação isométrico em que o próprio desenvolvedor é o vilão. Preso na Vila dos Heróis, o jogador perde a memória a cada derrota.",
      detalhes: [
        "Criei o roteiro, os sistemas de jogo e a programação. Modelei os personagens e preparei seus esqueletos no Blockbench.",
        "Cinco origens dão acesso a uma teia de habilidades. Espadas, adagas, arcos, cajados e marretas oferecem combos e ataques aéreos. Os golpes evoluem com o nível.",
        "O projeto inclui emboscadas de seis ondas com chefe, contratos, masmorras, refino de equipamentos e um editor de mapas próprio. A versão atual é um protótipo web jogável. As versões em Unity 6 e Unreal Engine estão planejadas.",
      ],
      fotos: [
        ["ct-portal.webp", "O portal e a missão do Caçador"],
        ["ct-ponte.webp", "Exploração da ponte e da cachoeira"],
        ["ct-ferreiro.webp", "Forja do ferreiro Brokk"],
        ["ct-vila.webp", "Praça da vila"],
        ["ct-inventario.webp", "Inventário e Espada Profana"],
        ["ct-humano.webp", "Criação de personagem · Humano"],
        ["ct-elfo.webp", "Criação de personagem · Elfo"],
        ["ct-vampiro.webp", "Criação de personagem · Vampiro"],
      ],
    },
    {
      id: "sculkito",
      nome: "Sculkito’s Field",
      grupo: ["Jogos"],
      estado: "Em desenvolvimento",
      tipo: "Simulação",
      tags: ["JavaScript", "Pixel art", "UI de jogo"],
      resumo:
        "Um jogo de fazenda em pixel art. O jogador cria sua personagem, escolhe entre três mapas e cuida da plantação enquanto o clima e a hora mudam.",
      detalhes: [
        "O inventário reúne equipamentos, categorias, lixeira e duas moedas. A barra de atalhos tem dez espaços. O progresso fica salvo para a próxima partida.",
        "Criação, game design, direção de arte e desenvolvimento de Wagner Marques. Parte dos elementos visuais foi produzida com auxílio de IA. © Wagner Marques · Crimson Genesis Studio.",
      ],
      fotos: ["gameplay", "inventario", "menu", "criacao", "novo-jogo"].map(
        (x, i) => [
          "sculkito-" + x + ".webp",
          [
            "Fazenda",
            "Inventário",
            "Menu inicial",
            "Criação da personagem",
            "Novo jogo",
          ][i],
        ],
      ),
    },
    {
      id: "finance",
      nome: "CrimsonFinance",
      grupo: ["Web", "Ferramentas"],
      estado: "Código aberto",
      tipo: "Full-stack",
      tags: ["React", "TypeScript", "Fastify", "PostgreSQL", "Electron"],
      repo: "https://github.com/wagnermarquesdev/crimsonfinance",
      resumo:
        "Gerenciador de gastos com faturas do cartão, compras parceladas e gráficos. Funciona offline no navegador e sincroniza com uma API própria em Node, Fastify e PostgreSQL, com login por JWT e testes automáticos.",
      detalhes: [
        "Rendas e gastos por método de pagamento (débito, crédito, dinheiro e Pix), compras parceladas de 2x a 24x e faturas com dia de fechamento configurável. O saldo só desconta o crédito quando a fatura é paga.",
        "Os dados ficam no navegador com IndexedDB (Dexie). A conta na nuvem é opcional e sincroniza pela API, com detecção de conflito entre dispositivos e exclusão de conta conforme a LGPD.",
        "Valores guardados em centavos inteiros para evitar erros de arredondamento, 33 testes (app e API) rodando no GitHub Actions a cada push e versão desktop para Windows com Electron.",
      ],
      fotos: [
        ["finance-painel.webp", "Painel com saldo, crédito pendente, lançamento rápido e gráficos por categoria e por método de pagamento"],
        ["finance-lancamentos.webp", "Lançamentos do mês com filtro, edição e exclusão"],
        ["finance-credito.webp", "Faturas do cartão em aberto, com as compras de cada uma e o botão para marcar como paga"],
        ["finance-config.webp", "Configurações de categorias, dia de fechamento do cartão, backup em JSON e reset protegido"],
      ],
    },
    {
      id: "assetmaker",
      nome: "CrimsonAssetMaker",
      curto: "Crimson AssetMaker",
      grupo: ["Ferramentas", "Jogos"],
      estado: "Em desenvolvimento",
      tipo: "Ferramenta para devs",
      tags: ["Pixel art", "Godot", "Unity", "Game design"],
      resumo:
        "Um app offline para criar itens de jogo, como armas, armaduras e materiais, com atributos, raridade e sprite em pixel art, e exportar tudo pronto para projetos Godot ou Unity.",
      detalhes: [
        "Cada item tem identidade, classificação, combate, atributos fixos ou percentuais e dados de inventário. Uma prévia mostra o tooltip como ele vai aparecer no jogo, e a validação avisa o que falta antes de exportar.",
        "O editor de sprite tem pincel, linha, retângulo, balde, conta-gotas, espelhamento, desfazer e paleta, em 16×16 ou 32×32. A exportação gera os dados e instala os scripts de importação no projeto Godot, no projeto Unity ou numa pasta avulsa para as duas engines.",
      ],
      fotos: [
        ["asset-dados.webp", "Ficha do item com raridade, atributos, inventário e prévia do tooltip no jogo"],
        ["asset-sprite.webp", "Editor de sprite em pixel art com ferramentas de desenho e paleta"],
        ["asset-exportar.webp", "Exportação direto para projetos Godot, Unity ou uma pasta avulsa com os importadores"],
      ],
    },
    {
      id: "vitrine",
      nome: "Vitrine de afiliados",
      grupo: ["Web", "Ferramentas"],
      estado: "Publicado",
      site: "https://vitrine.crimsongenesis.com.br/",
      tipo: "Automação",
      tags: ["APIs", "Gemini", "Telegram"],
      resumo:
        "Criei o Mais uma compra, uma vitrine de ofertas que se atualiza sozinha. O sistema roda no meu próprio PC, sem servidor pago, coleta os produtos mais vendidos, filtra com IA e publica no site e no Telegram.",
      etapas: [
        [
          "Coleta",
          "A cada 15 minutos, o sistema consulta a API da Shopee em busca dos produtos mais vendidos.",
        ],
        [
          "Seleção",
          "O Gemini ajuda a filtrar as ofertas. Também posso aprovar produtos manualmente pelo painel.",
        ],
        [
          "Publicação",
          "A vitrine e o canal do Telegram recebem a seleção. A compra é feita na Shopee.",
        ],
      ],
      fotos: [
        ["vitrine-site.webp", "Mais uma compra no ar, com 1.123 produtos atualizados automaticamente, busca, categorias e achado do dia"],
      ],
    },
    {
      id: "sites",
      nome: "Sites para pequenos negócios",
      curto: "Sites locais",
      grupo: ["Web"],
      estado: "3 sites",
      tipo: "Sites",
      tags: ["HTML e CSS", "JavaScript", "UX"],
      resumo:
        "Três marcas fictícias, três experiências. O cliente pode estimar o custo do conserto, marcar uma consulta ou calcular o preço do banho do pet.",
      detalhes: [
        "Cada fluxo prepara uma mensagem para WhatsApp com os dados escolhidos.",
      ],
      fotos: [
        ["oficina-pistao.webp", "Pistão Auto Center"],
        ["clinica-lumen.webp", "Lumen Odontologia"],
        ["petshop-patas.webp", "Patas & Bolhas"],
      ],

    },
    {
      id: "social",
      nome: "Crimson Genesis Social",
      curto: "CG Social",
      grupo: ["Web"],
      estado: "Publicado",
      tipo: "Rede social",
      tags: ["JavaScript", "GitHub Pages"],
      resumo:
        "Uma rede social para empresas com comunidades privadas, canais de conversa, agenda e um feed público de publicações.",
      detalhes: [
        "Cada comunidade tem tabelas e uma lista de membros com cargos. A demonstração abre um espaço de exemplo sem exigir uma conta.",
      ],
      fotos: ["feed", "conversas", "tabelas", "login", "membros", "config"].map(
        (x, i) => [
          "cgs-" + x + ".webp",
          [
            "Feed",
            "Conversas",
            "Tabelas",
            "Entrada",
            "Membros",
            "Configurações",
          ][i],
        ],
      ),
      links: [
        ["Abrir demo", "https://wagnermarquesdev.github.io/crimson-genesis-social/"],
      ],
    },
  ],
  lab: [
    [
      "Void Survivors",
      "Jogo de sobrevivência espacial em pixel art 2.5D para Android, com ondas de inimigos e uma nave-mãe.",
      "Mobile",
    ],
    [
      "Vagrant Chronicles",
      "RPG de ação isométrico para navegador com progressão contínua.",
      "Game design",
    ],
    [
      "Eldorian Immortal",
      "Documento de design de um RPG 2.5D em Unity e C#, base para sistemas de outros projetos.",
      "GDD",
    ],
    [
      "Mundo virtual 2D",
      "Avatares, cenários e chat inspirados em jogos em Flash dos anos 2000.",
      "Protótipo",
    ],
    [
      "Gerador de VFX",
      "Biblioteca com prévia e exportação de efeitos para jogos.",
      "Web",
    ],
    [
      "Secure Password Generator",
      "Gerador de senhas configurável.",
      "Utilitário",
    ],
    [
      "Windows Cleanup Utility",
      "Script de limpeza e manutenção para Windows.",
      "Utilitário",
    ],
  ],
};


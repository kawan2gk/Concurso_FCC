
/* Catálogo de disciplinas e temas.
   Cada tema poderá ter um arquivo de leitura e um arquivo de questões.
*/

window.STUDY_CATALOG = [

  {
    id: 'geografia-historia-maranhao',
    name: 'Geografia e História do Maranhão',
    description: 'Estude os aspectos geográficos, históricos, sociais e culturais do Maranhão.',
    topics: []
  },

  {
    id: 'lingua-portuguesa',
    name: 'Língua Portuguesa',
    description: 'Organize os estudos de gramática, interpretação e compreensão textual.',
    topics: []
  },

  {
    id: 'nocoes-informatica',
    name: 'Noções de Informática',
    description: 'Estude os principais conteúdos de informática cobrados em concursos públicos.',
    topics: [

      {
        id: 'hardware-software',
        name: '01. Hardware e Software',
        description: 'Estudo dos componentes físicos e lógicos do computador.',
        readingFile: 'leituras/nocoes-informatica/hardware-software.js',
        readingSet: 'hardware-software',
        file: 'questoes/nocoes-informatica/hardware-software/blocos.js',
        questionSet: 'hardware-software',
        blocks: 5,
        questionsPerBlock: 10
      },

      {
        id: 'sistemas-operacionais-windows',
        name: '02. Sistemas operacionais – Windows',
        description: 'Funcionamento do Windows, recursos, configurações e ferramentas.',
        readingFile: 'leituras/nocoes-informatica/sistemas-operacionais-windows.js',
        readingSet: 'sistemas-operacionais-windows',
        file: 'questoes/nocoes-informatica/sistemas-operacionais-windows/blocos.js',
        questionSet: 'sistemas-operacionais-windows',
        blocks: 5,
        questionsPerBlock: 10
      },

      {
        id: 'dispositivos-entrada-saida-armazenamento',
        name: '03. Dispositivos de entrada, saída e armazenamento',
        description: 'Periféricos, dispositivos de entrada e saída e unidades de armazenamento.'
        readingFile: 'leituras/nocoes-informatica/dispositivos-entrada-saida-armazenamento.js',
        readingSet: 'dispositivos-entrada-saida-armazenamento',

      },

      {
        id: 'gerenciamento-arquivos-pastas',
        name: '04. Gerenciamento de arquivos e pastas',
        description: 'Organização, criação, cópia, movimentação, exclusão e localização de arquivos.'
      },

      {
        id: 'softwares-utilitarios',
        name: '05. Softwares utilitários',
        description: 'Compactadores, antivírus, ferramentas de manutenção e programas auxiliares.'
      },

      {
        id: 'editores-texto',
        name: '06. Editores de texto – Word e Google Docs',
        description: 'Edição, formatação, revisão, tabelas, imagens e recursos de documentos.'
      },

      {
        id: 'planilhas-eletronicas',
        name: '07. Planilhas – Excel e Google Sheets',
        description: 'Células, fórmulas, funções, referências, gráficos e organização de dados.'
      },

      {
        id: 'apresentacoes',
        name: '08. Apresentações – PowerPoint e Google Slides',
        description: 'Criação e edição de apresentações, slides, animações e transições.'
      },

      {
        id: 'correio-eletronico',
        name: '09. Correio eletrônico – Gmail e Outlook',
        description: 'Envio e recebimento de mensagens, anexos, destinatários e organização de e-mails.'
      },

      {
        id: 'reunioes-virtuais',
        name: '10. Reuniões virtuais – Teams, Zoom e Meet',
        description: 'Videoconferências, compartilhamento de tela, reuniões e ferramentas colaborativas.'
      },

      {
        id: 'redes-computadores',
        name: '11. Redes de computadores – Internet e Intranet',
        description: 'Conceitos de redes, tipos de conexão, Internet, Intranet e protocolos.'
      },

      {
        id: 'navegadores-internet',
        name: '12. Navegadores de internet',
        description: 'Chrome, Edge, Firefox, guias, histórico, favoritos, cookies e configurações.'
      },

      {
        id: 'pesquisa-busca-avancada',
        name: '13. Pesquisa e busca avançada na internet',
        description: 'Mecanismos de busca, operadores, filtros e técnicas de pesquisa.'
      },

      {
        id: 'armazenamento-nuvem',
        name: '14. Armazenamento e compartilhamento na nuvem',
        description: 'Google Drive, OneDrive, sincronização, compartilhamento e permissões.'
      },

      {
        id: 'seguranca-informacao',
        name: '15. Segurança da informação',
        description: 'Ameaças digitais, malware, antivírus, firewall, senhas, backup e proteção de dados.'
      },

      {
        id: 'ia-generativa',
        name: '16. Inteligência artificial generativa – Copilot e Gemini',
        description: 'Conceitos, funcionamento e aplicações de ferramentas de inteligência artificial generativa.'
      },

      {
        id: 'uso-responsavel-ia',
        name: '17. Uso responsável da IA e proteção de informações',
        description: 'Ética, privacidade, verificação de informações e cuidados no uso da inteligência artificial.'
      },

      {
        id: 'lgpd',
        name: '18. Lei Geral de Proteção de Dados – LGPD',
        description: 'Princípios, conceitos, direitos dos titulares e tratamento de dados pessoais.'
      },

      {
        id: 'transformacao-digital-administracao-publica',
        name: '19. Transformação digital na Administração Pública',
        description: 'Governo digital, serviços públicos digitais, inovação e tecnologia na Administração Pública.'
      },

      {
        id: 'questoes-diversas-informatica',
        name: '20. Questões diversas em Noções de Informática',
        description: 'Simulado geral com questões variadas de informática, abrangendo os principais conteúdos estudados.',
        file: 'questoes/nocoes-informatica/questoes-diversas/blocos.js',
        questionSet: 'questoes-diversas-informatica',
        blocks: 5,
        questionsPerBlock: 10
      }

    ]
  }

];

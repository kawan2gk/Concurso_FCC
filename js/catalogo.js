
window.STUDY_CATALOG = [

    // ==========================================
    // DISCIPLINA 1 — GEOGRAFIA E HISTÓRIA DO MARANHÃO
    // ==========================================

    {
        id: 'geografia-historia-maranhao',
        name: 'Geografia e História do Maranhão',
        description: 'Conhecimentos sobre a formação histórica, geografia, economia, cultura e organização do Estado do Maranhão.',
        topics: []
    },

    // ==========================================
    // DISCIPLINA 2 — LÍNGUA PORTUGUESA
    // ==========================================

    {
        id: 'lingua-portuguesa',
        name: 'Língua Portuguesa',
        description: 'Estudo dos conteúdos previstos no programa de Língua Portuguesa do concurso.',

        topics: [

            // MÓDULO 1 — TEXTO E INTERPRETAÇÃO

            {
                id: 'compreensao-interpretacao-textos',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '01. Compreensão e interpretação de textos',
                description: 'Identificação de informações explícitas e implícitas, tema, tese, finalidade, inferências e leitura de gêneros variados.',
                readingFile: 'leituras/portugues/compreensao-interpretacao-textos.js',
                readingSet: 'compreensao-interpretacao-textos',
                file: 'questoes/portugues/compreensao-interpretacao-textos/blocos.js',
                questionSet: 'compreensao-interpretacao-textos',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'contexto-historico-texto',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '02. Relação do texto com seu contexto histórico',
                description: 'Relações entre produção textual, época, condições sociais, culturais e históricas.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'denotacao-conotacao',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '03. Denotação e conotação',
                description: 'Sentidos literal e figurado das palavras conforme o contexto.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'tipos-discurso',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '04. Discurso direto, indireto e indireto livre',
                description: 'Marcas linguísticas e efeitos de sentido dos diferentes modos de representar a fala e o pensamento.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'intertextualidade',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '05. Intertextualidade',
                description: 'Diálogo entre textos: citação, alusão, paráfrase, paródia e outras relações.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'figuras-linguagem',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '06. Figuras de linguagem',
                description: 'Recursos expressivos e efeitos de sentido produzidos pela linguagem figurada.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'sinonimia-antonimia',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '07. Sinonímia e antonímia',
                description: 'Relações de sentido entre palavras e expressões em diferentes contextos.',
                blocks: 5,
                questionsPerBlock: 10
            },

            // MÓDULO 2 — ORTOGRAFIA E CONVENÇÕES

            {
                id: 'ortografia-acentuacao',
                module: 2,
                moduleTitle: 'Ortografia e convenções',
                name: '08. Ortografia e acentuação',
                description: 'Emprego da grafia oficial, regras de acentuação e casos relevantes.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'crase',
                module: 2,
                moduleTitle: 'Ortografia e convenções',
                name: '09. Emprego do sinal indicativo de crase',
                description: 'Condições de ocorrência, casos obrigatórios, proibidos e facultativos.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'pontuacao',
                module: 2,
                moduleTitle: 'Ortografia e convenções',
                name: '10. Pontuação',
                description: 'Emprego dos sinais de pontuação e efeitos de sentido.',
                blocks: 5,
                questionsPerBlock: 10
            },

            // MÓDULO 3 — MORFOLOGIA

            {
                id: 'formacao-palavras',
                module: 3,
                moduleTitle: 'Morfologia',
                name: '11. Elementos estruturais e processos de formação de palavras',
                description: 'Radicais, afixos, composição, derivação e demais processos.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'pronomes',
                module: 3,
                moduleTitle: 'Morfologia',
                name: '12. Pronomes',
                description: 'Classificação, emprego, referenciação e colocação pronominal.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'flexao-nominal-verbal',
                module: 3,
                moduleTitle: 'Morfologia',
                name: '13. Flexão nominal e flexão verbal',
                description: 'Flexões de gênero, número, pessoa, tempo, modo e voz.',
                blocks: 5,
                questionsPerBlock: 10
            },

            // MÓDULO 4 — SINTAXE

            {
                id: 'morfossintaxe',
                module: 4,
                moduleTitle: 'Sintaxe',
                name: '14. Morfossintaxe',
                description: 'Relações entre classes de palavras e funções sintáticas.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'concordancia',
                module: 4,
                moduleTitle: 'Sintaxe',
                name: '15. Concordância nominal e verbal',
                description: 'Regras gerais e casos especiais de concordância.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'vozes-verbais',
                module: 4,
                moduleTitle: 'Sintaxe',
                name: '16. Vozes do verbo',
                description: 'Voz ativa, passiva e reflexiva; transformação e efeitos de sentido.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'correlacao-tempos-modos',
                module: 4,
                moduleTitle: 'Sintaxe',
                name: '17. Correlação de tempos e modos verbais',
                description: 'Articulação temporal e modal entre orações.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'regencia',
                module: 4,
                moduleTitle: 'Sintaxe',
                name: '18. Regência nominal e verbal',
                description: 'Relações de dependência e emprego de preposições.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'coordenacao-subordinacao',
                module: 4,
                moduleTitle: 'Sintaxe',
                name: '19. Coordenação e subordinação',
                description: 'Orações coordenadas e subordinadas e seus valores.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'conectivos',
                module: 4,
                moduleTitle: 'Sintaxe',
                name: '20. Conectivos',
                description: 'Conjunções, advérbios e expressões que estabelecem relações lógico-semânticas.',
                blocks: 5,
                questionsPerBlock: 10
            },

            // MÓDULO 5 — REDAÇÃO OFICIAL

            {
                id: 'redacao-oficial',
                module: 5,
                moduleTitle: 'Redação Oficial',
                name: '21. Redação Oficial',
                description: 'Princípios, características, padrão formal e comunicações oficiais.',
                blocks: 5,
                questionsPerBlock: 10
            },

            // MÓDULO 6 — REDAÇÃO E REESTRUTURAÇÃO

            {
                id: 'frases-corretas-incorretas',
                module: 6,
                moduleTitle: 'Redação e reestruturação',
                name: '22. Reconhecimento de frases corretas e incorretas',
                description: 'Análise de adequação gramatical, clareza e correção.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'organizacao-oracoes-periodos',
                module: 6,
                moduleTitle: 'Redação e reestruturação',
                name: '23. Organização e reorganização de orações e períodos',
                description: 'Ordenação, articulação e reestruturação sintática.',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'equivalencia-transformacao-estruturas',
                module: 6,
                moduleTitle: 'Redação e reestruturação',
                name: '24. Equivalência e transformação de estruturas',
                description: 'Reescrita com preservação de sentido, correção e relações sintáticas.',
                blocks: 5,
                questionsPerBlock: 10
            }

        ]
    },

    // ==========================================
    // DISCIPLINA 3 — NOÇÕES DE INFORMÁTICA
    // ==========================================

    {
        id: 'nocoes-informatica',
        name: 'Noções de Informática',
        description: 'Estudo dos principais conteúdos de informática, tecnologia, sistemas operacionais, aplicativos, redes e segurança da informação.',

        topics: [

            {
                id: 'hardware-software',
                name: '01. Hardware e Software',
                description: 'Componentes físicos e lógicos do computador, processador, memórias, dispositivos e programas.',
                readingFile: 'leituras/nocoes-informatica/hardware-software.js',
                readingSet: 'hardware-software',
                file: 'questoes/nocoes-informatica/hardware-software/blocos.js',
                questionSet: 'hardware-software',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'sistemas-operacionais-windows',
                name: '02. Sistemas Operacionais – Windows',
                description: 'Conceitos de sistemas operacionais, recursos do Windows, arquivos, pastas, ferramentas e segurança.',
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
                description: 'Periféricos, dispositivos de entrada e saída, memórias, mídias e tecnologias de armazenamento.',
                readingFile: 'leituras/nocoes-informatica/dispositivos-entrada-saida-armazenamento.js',
                readingSet: 'dispositivos-entrada-saida-armazenamento',
                file: 'questoes/nocoes-informatica/dispositivos-entrada-saida-armazenamento/blocos.js',
                questionSet: 'dispositivos-entrada-saida-armazenamento',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'gerenciamento-arquivos-pastas',
                name: '04. Gerenciamento de arquivos e pastas',
                description: 'Organização de arquivos, diretórios, extensões, caminhos, cópia, movimentação, exclusão e recuperação de arquivos.',
                readingFile: 'leituras/nocoes-informatica/gerenciamento-arquivos-pastas.js',
                readingSet: 'gerenciamento-arquivos-pastas',
                file: 'questoes/nocoes-informatica/gerenciamento-arquivos-pastas/blocos.js',
                questionSet: 'gerenciamento-arquivos-pastas',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'softwares-utilitarios',
                name: '05. Softwares utilitários',
                description: 'Compactadores, descompactadores, antivírus, ferramentas de manutenção e programas auxiliares.',
                readingFile: 'leituras/nocoes-informatica/softwares-utilitarios.js',
                readingSet: 'softwares-utilitarios',
                file: 'questoes/nocoes-informatica/softwares-utilitarios/blocos.js',
                questionSet: 'softwares-utilitarios',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'editores-texto',
                name: '06. Editores de texto',
                description: 'Microsoft Word, formatação, edição, parágrafos, tabelas, impressão e ferramentas de texto.',
                readingFile: 'leituras/nocoes-informatica/editores-texto.js',
                readingSet: 'editores-texto',
                file: 'questoes/nocoes-informatica/editores-texto/blocos.js',
                questionSet: 'editores-texto',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'planilhas-eletronicas',
                name: '07. Planilhas eletrônicas',
                description: 'Microsoft Excel, células, referências, fórmulas, funções, gráficos e organização de dados.',
                readingFile: 'leituras/nocoes-informatica/planilhas-eletronicas.js',
                readingSet: 'planilhas-eletronicas',
                file: 'questoes/nocoes-informatica/planilhas-eletronicas/blocos.js',
                questionSet: 'planilhas-eletronicas',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'apresentacoes',
                name: '08. Apresentações',
                description: 'Microsoft PowerPoint, slides, layouts, temas, animações, transições e apresentação de conteúdo.',
                readingFile: 'leituras/nocoes-informatica/apresentacoes.js',
                readingSet: 'apresentacoes',
                file: 'questoes/nocoes-informatica/apresentacoes/blocos.js',
                questionSet: 'apresentacoes',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'correio-eletronico',
                name: '09. Correio eletrônico',
                description: 'E-mail, envio e recebimento de mensagens, anexos, destinatários, cópia e cópia oculta.',
                readingFile: 'leituras/nocoes-informatica/correio-eletronico.js',
                readingSet: 'correio-eletronico',
                file: 'questoes/nocoes-informatica/correio-eletronico/blocos.js',
                questionSet: 'correio-eletronico',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'reunioes-virtuais',
                name: '10. Reuniões virtuais',
                description: 'Ferramentas de videoconferência, reuniões on-line, compartilhamento de tela, áudio, vídeo e colaboração.',
                readingFile: 'leituras/nocoes-informatica/reunioes-virtuais.js',
                readingSet: 'reunioes-virtuais',
                file: 'questoes/nocoes-informatica/reunioes-virtuais/blocos.js',
                questionSet: 'reunioes-virtuais',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'redes-computadores',
                name: '11. Redes de computadores',
                description: 'Conceitos de redes, classificação, equipamentos, topologias, protocolos e comunicação de dados.',
                readingFile: 'leituras/nocoes-informatica/redes-computadores.js',
                readingSet: 'redes-computadores',
                file: 'questoes/nocoes-informatica/redes-computadores/blocos.js',
                questionSet: 'redes-computadores',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'navegadores-internet',
                name: '12. Navegadores de internet',
                description: 'Navegação, endereços eletrônicos, abas, favoritos, histórico, downloads, cookies e configurações.',
                readingFile: 'leituras/nocoes-informatica/navegadores-internet.js',
                readingSet: 'navegadores-internet',
                file: 'questoes/nocoes-informatica/navegadores-internet/blocos.js',
                questionSet: 'navegadores-internet',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'pesquisa-busca-avancada',
                name: '13. Pesquisa e busca avançada',
                description: 'Mecanismos de busca, operadores de pesquisa, filtros e estratégias para localizar informações na internet.',
                readingFile: 'leituras/nocoes-informatica/pesquisa-busca-avancada.js',
                readingSet: 'pesquisa-busca-avancada',
                file: 'questoes/nocoes-informatica/pesquisa-busca-avancada/blocos.js',
                questionSet: 'pesquisa-busca-avancada',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'armazenamento-nuvem',
                name: '14. Armazenamento em nuvem',
                description: 'Computação em nuvem, armazenamento, sincronização, compartilhamento e serviços digitais.',
                readingFile: 'leituras/nocoes-informatica/armazenamento-nuvem.js',
                readingSet: 'armazenamento-nuvem',
                file: 'questoes/nocoes-informatica/armazenamento-nuvem/blocos.js',
                questionSet: 'armazenamento-nuvem',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'seguranca-informacao',
                name: '15. Segurança da informação',
                description: 'Princípios de segurança, ameaças, malware, phishing, antivírus, firewall, senhas e autenticação.',
                readingFile: 'leituras/nocoes-informatica/seguranca-informacao.js',
                readingSet: 'seguranca-informacao',
                file: 'questoes/nocoes-informatica/seguranca-informacao/blocos.js',
                questionSet: 'seguranca-informacao',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'ia-generativa',
                name: '16. Inteligência Artificial generativa',
                description: 'Conceitos de IA generativa, modelos de linguagem, geração de conteúdo, aplicações e limitações.',
                readingFile: 'leituras/nocoes-informatica/ia-generativa.js',
                readingSet: 'ia-generativa',
                file: 'questoes/nocoes-informatica/ia-generativa/blocos.js',
                questionSet: 'ia-generativa',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'uso-responsavel-ia',
                name: '17. Uso responsável da Inteligência Artificial',
                description: 'Ética, transparência, vieses, confiabilidade, privacidade e responsabilidade no uso de ferramentas de IA.',
                readingFile: 'leituras/nocoes-informatica/uso-responsavel-ia.js',
                readingSet: 'uso-responsavel-ia',
                file: 'questoes/nocoes-informatica/uso-responsavel-ia/blocos.js',
                questionSet: 'uso-responsavel-ia',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'lgpd',
                name: '18. Lei Geral de Proteção de Dados – LGPD',
                description: 'Lei nº 13.709/2018, dados pessoais, dados sensíveis, princípios, direitos dos titulares e agentes de tratamento.',
                readingFile: 'leituras/nocoes-informatica/lgpd.js',
                readingSet: 'lgpd',
                file: 'questoes/nocoes-informatica/lgpd/blocos.js',
                questionSet: 'lgpd',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'transformacao-digital-administracao-publica',
                name: '19. Transformação digital na Administração Pública',
                description: 'Serviços públicos digitais, governo eletrônico, inovação, acessibilidade e modernização administrativa.',
                readingFile: 'leituras/nocoes-informatica/transformacao-digital-administracao-publica.js',
                readingSet: 'transformacao-digital-administracao-publica',
                file: 'questoes/nocoes-informatica/transformacao-digital-administracao-publica/blocos.js',
                questionSet: 'transformacao-digital-administracao-publica',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'questoes-diversas-informatica',
                name: '20. Questões diversas de Informática',
                description: 'Revisão geral dos conteúdos de informática, integração de conhecimentos e questões no estilo FCC.',
                readingFile: 'leituras/nocoes-informatica/questoes-diversas-informatica.js',
                readingSet: 'questoes-diversas-informatica',
                file: 'questoes/nocoes-informatica/questoes-diversas/blocos.js',
                questionSet: 'questoes-diversas-informatica',
                blocks: 5,
                questionsPerBlock: 10
            }

        ]
    }

];

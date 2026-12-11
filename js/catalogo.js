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
                name: '01. Compreensão e interpretação de textos de gêneros variados',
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
                description: 'Relações entre produção textual, época, condições sociais, políticas, econômicas e culturais.',
                readingFile: 'leituras/portugues/contexto-historico-texto.js',
                readingSet: 'contexto-historico-texto',
                file: 'questoes/portugues/contexto-historico-texto/blocos.js',
                questionSet: 'contexto-historico-texto',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'denotacao-conotacao',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '03. Denotação e conotação',
                description: 'Sentidos literal e figurado das palavras conforme o contexto.',
                readingFile: 'leituras/portugues/denotacao-conotacao.js',
                readingSet: 'denotacao-conotacao',
                file: 'questoes/portugues/denotacao-conotacao/blocos.js',
                questionSet: 'denotacao-conotacao',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'tipos-discurso',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '04. Discurso direto, indireto e indireto livre',
                description: 'Marcas linguísticas e efeitos de sentido dos diferentes modos de representar a fala e o pensamento.',
                readingFile: 'leituras/portugues/tipos-discurso.js',
                readingSet: 'tipos-discurso',
                file: 'questoes/portugues/tipos-discurso/blocos.js',
                questionSet: 'tipos-discurso',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'intertextualidade',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '05. Intertextualidade',
                description: 'Diálogo entre textos: citação, alusão, paráfrase, paródia e outras relações.',
                readingFile: 'leituras/portugues/intertextualidade.js',
                readingSet: 'intertextualidade',
                file: 'questoes/portugues/intertextualidade/blocos.js',
                questionSet: 'intertextualidade',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'figuras-linguagem',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '06. Figuras de linguagem',
                description: 'Recursos expressivos e efeitos de sentido produzidos pela linguagem figurada.',
                readingFile: 'leituras/portugues/figuras-linguagem.js',
                readingSet: 'figuras-linguagem',
                file: 'questoes/portugues/figuras-linguagem/blocos.js',
                questionSet: 'figuras-linguagem',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'sinonimia-antonimia',
                module: 1,
                moduleTitle: 'Texto e interpretação',
                name: '07. Sinonímia e antonímia',
                description: 'Relações de sentido entre palavras e expressões em diferentes contextos.',
                readingFile: 'leituras/portugues/sinonimia-antonimia.js',
                readingSet: 'sinonimia-antonimia',
                file: 'questoes/portugues/sinonimia-antonimia/blocos.js',
                questionSet: 'sinonimia-antonimia',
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
                readingFile: 'leituras/portugues/ortografia-acentuacao.js',
                readingSet: 'ortografia-acentuacao',
                file: 'questoes/portugues/ortografia-acentuacao/blocos.js',
                questionSet: 'ortografia-acentuacao',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'crase',
                module: 2,
                moduleTitle: 'Ortografia e convenções',
                name: '09. Emprego do sinal indicativo de crase',
                description: 'Condições de ocorrência, casos obrigatórios, proibidos e facultativos.',
                readingFile: 'leituras/portugues/crase.js',
                readingSet: 'crase',
                file: 'questoes/portugues/crase/blocos.js',
                questionSet: 'crase',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'pontuacao',
                module: 2,
                moduleTitle: 'Ortografia e convenções',
                name: '10. Pontuação',
                description: 'Emprego dos sinais de pontuação e efeitos de sentido.',
                readingFile: 'leituras/portugues/pontuacao.js',
                readingSet: 'pontuacao',
                file: 'questoes/portugues/pontuacao/blocos.js',
                questionSet: 'pontuacao',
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
                readingFile: 'leituras/portugues/formacao-palavras.js',
                readingSet: 'formacao-palavras',
                file: 'questoes/portugues/formacao-palavras/blocos.js',
                questionSet: 'formacao-palavras',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'pronomes',
                module: 3,
                moduleTitle: 'Morfologia',
                name: '12. Pronomes',
                description: 'Classificação, emprego, referenciação e colocação pronominal.',
                readingFile: 'leituras/portugues/pronomes.js',
                readingSet: 'pronomes',
                file: 'questoes/portugues/pronomes/blocos.js',
                questionSet: 'pronomes',
                blocks: 5,
                questionsPerBlock: 10
            },

            {
                id: 'flexao-nominal-verbal',
                module: 3,
                moduleTitle: 'Morfologia',
                name: '13. Flexão nominal e flexão verbal',
                description: 'Flexões de gênero, número, pessoa, tempo, modo e voz.',
                readingFile: 'leituras/portugues/flexao-nominal-verbal.js',
                readingSet: 'flexao-nominal-verbal',
                file: 'questoes/portugues/flexao-nominal-verbal/blocos.js',
                questionSet: 'flexao-nominal-verbal',
                blocks: 5,
                questionsPerBlock: 10
            },


/* Catálogo de disciplinas e temas.
   Cada tema aponta para seus próprios arquivos de leitura e questões. */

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
        description: 'Estude os conteúdos de informática por tema.',
        topics: [
            {
                id: 'hardware-software',
                name: 'Hardware e Software',
                description: '50 questões organizadas em cinco blocos de estudo.',
                file: 'questoes/nocoes-informatica/hardware-software/blocos.js',
                questionSet: 'hardware-software',
                blocks: 5,
                questionsPerBlock: 10
            },
            {
                id: 'sistemas-operacionais-windows',
                name: 'Sistemas Operacionais – Windows',
                description: 'Material de leitura e 50 questões organizadas em cinco blocos.',
                readingFile: 'leituras/nocoes-informatica/sistemas-operacionais-windows.js',
                readingSet: 'sistemas-operacionais-windows',
                file: 'questoes/nocoes-informatica/sistemas-operacionais-windows/blocos.js',
                questionSet: 'sistemas-operacionais-windows',
                blocks: 5,
                questionsPerBlock: 10
            },
            {
                id: 'questoes-diversas-informatica',
                name: 'Questões diversas em Noções de Informática',
                description: '50 questões de conhecimentos gerais em informática, organizadas em cinco blocos.',
                file: 'questoes/nocoes-informatica/questoes-diversas/blocos.js',
                questionSet: 'questoes-diversas-informatica',
                blocks: 5,
                questionsPerBlock: 10
            }
        ]
    }
];


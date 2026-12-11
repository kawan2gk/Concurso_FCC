window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['morfossintaxe'] = {
    title: 'Morfossintaxe',
    intro: `
        A morfossintaxe estuda a relação entre a estrutura e a classificação das palavras
        (morfologia) e o papel que elas desempenham nas orações (sintaxe).
        Para compreender esse assunto, é fundamental distinguir classe gramatical de função sintática.
        Uma mesma palavra pode pertencer a determinada classe gramatical e exercer diferentes
        funções sintáticas, dependendo do contexto em que aparece.
    `,
    sections: [
        {
            heading: '1. O que é morfossintaxe?',
            content: `
                <p>A morfossintaxe reúne dois campos de estudo da língua portuguesa:</p>
                <ul>
                    <li><strong>Morfologia:</strong> estuda a classificação das palavras e suas flexões.</li>
                    <li><strong>Sintaxe:</strong> estuda a função das palavras e a relação entre os termos de uma oração.</li>
                </ul>
                <p>Na análise morfossintática, observamos tanto o que uma palavra é quanto a função que ela exerce na oração.</p>
                <p>É importante não confundir classe gramatical com função sintática.</p>
            `,
            example: `
                <p>Na frase: <strong>Os alunos estudiosos resolveram a atividade.</strong></p>
                <ul>
                    <li><strong>Estudiosos:</strong> classe gramatical: adjetivo; função sintática: adjunto adnominal.</li>
                    <li><strong>Alunos:</strong> classe gramatical: substantivo; função sintática: núcleo do sujeito.</li>
                    <li><strong>A atividade:</strong> expressão que exerce a função de objeto direto.</li>
                </ul>
            `
        },
        {
            heading: '2. Classes gramaticais',
            content: `
                <p>As palavras da língua portuguesa são tradicionalmente distribuídas em dez classes gramaticais:</p>
                <ol>
                    <li><strong>Substantivo:</strong> nomeia seres, objetos, lugares, sentimentos e ideias.</li>
                    <li><strong>Adjetivo:</strong> caracteriza ou atribui qualidade ao substantivo.</li>
                    <li><strong>Artigo:</strong> acompanha o substantivo, determinando-o ou indeterminando-o.</li>
                    <li><strong>Numeral:</strong> indica quantidade, ordem, multiplicação ou fração.</li>
                    <li><strong>Pronome:</strong> acompanha ou substitui o substantivo.</li>
                    <li><strong>Verbo:</strong> indica ação, estado, fenômeno ou processo.</li>
                    <li><strong>Advérbio:</strong> modifica verbo, adjetivo ou outro advérbio.</li>
                    <li><strong>Preposição:</strong> estabelece relações entre palavras ou orações.</li>
                    <li><strong>Conjunção:</strong> conecta orações ou termos de mesma função.</li>
                    <li><strong>Interjeição:</strong> expressa emoções, sensações ou reações.</li>
                </ol>
                <p>A classificação depende do emprego da palavra no contexto. Uma mesma forma pode pertencer a classes diferentes conforme seu uso.</p>
            `,
            example: `
                <p>Observe:</p>
                <ul>
                    <li><strong>O jovem</strong> chegou cedo. — jovem: substantivo.</li>
                    <li>O aluno <strong>jovem</strong> chegou cedo. — jovem: adjetivo.</li>
                    <li>Ele chegou <strong>cedo</strong>. — cedo: advérbio.</li>
                </ul>
            `
        },
        {
            heading: '3. Funções sintáticas',
            content: `
                <p>As funções sintáticas indicam o papel desempenhado pelos termos dentro da oração.</p>
                <p>Entre as principais funções, destacam-se:</p>
                <ul>
                    <li>Sujeito;</li>
                    <li>Predicado;</li>
                    <li>Objeto direto;</li>
                    <li>Objeto indireto;</li>
                    <li>Complemento nominal;</li>
                    <li>Agente da passiva;</li>
                    <li>Adjunto adnominal;</li>
                    <li>Adjunto adverbial;</li>
                    <li>Aposto;</li>
                    <li>Vocativo;</li>
                    <li>Predicativo do sujeito;</li>
                    <li>Predicativo do objeto.</li>
                </ul>
                <p>Uma palavra não exerce necessariamente a mesma função em todas as frases. A análise deve considerar a estrutura e o sentido do enunciado.</p>
            `,
            example: `
                <p>Na frase: <strong>O professor explicou a matéria aos alunos ontem.</strong></p>
                <ul>
                    <li>O professor: sujeito.</li>
                    <li>Explicou a matéria aos alunos ontem: predicado.</li>
                    <li>A matéria: objeto direto.</li>
                    <li>Aos alunos: objeto indireto.</li>
                    <li>Ontem: adjunto adverbial de tempo.</li>
                </ul>
            `
        },
        {
            heading: '4. Sujeito e predicado',
            content: `
                <p>O sujeito é o termo sobre o qual se declara algo ou com o qual o verbo estabelece concordância. O predicado é aquilo que se declara a respeito do sujeito.</p>
                <p><strong>Tipos de sujeito:</strong></p>
                <ul>
                    <li><strong>Simples:</strong> possui um único núcleo.</li>
                    <li><strong>Composto:</strong> possui dois ou mais núcleos.</li>
                    <li><strong>Oculto ou desinencial:</strong> não aparece expresso, mas pode ser identificado pela forma verbal ou pelo contexto.</li>
                    <li><strong>Indeterminado:</strong> não se identifica o sujeito da ação.</li>
                    <li><strong>Oração sem sujeito:</strong> ocorre com verbos impessoais.</li>
                </ul>
                <p>O predicado pode ser:</p>
                <ul>
                    <li><strong>Verbal:</strong> apresenta como núcleo um verbo significativo.</li>
                    <li><strong>Nominal:</strong> apresenta como núcleo um predicativo do sujeito, ligado por verbo de ligação.</li>
                    <li><strong>Verbo-nominal:</strong> apresenta dois núcleos: um verbo significativo e um predicativo.</li>
                </ul>
            `,
            example: `
                <ul>
                    <li><strong>Os servidores estudaram.</strong> — sujeito simples; predicado verbal.</li>
                    <li><strong>João e Maria chegaram.</strong> — sujeito composto.</li>
                    <li><strong>Estamos preparados.</strong> — sujeito oculto (nós); predicado nominal.</li>
                    <li><strong>Choveu durante a noite.</strong> — oração sem sujeito.</li>
                    <li><strong>Os candidatos saíram confiantes.</strong> — predicado verbo-nominal.</li>
                </ul>
            `
        },
        {
            heading: '5. Objeto direto e objeto indireto',
            content: `
                <p>Os objetos são complementos verbais, ou seja, termos que completam o sentido de determinados verbos transitivos.</p>
                <p><strong>Objeto direto:</strong> completa o sentido de um verbo transitivo direto, normalmente sem preposição obrigatória.</p>
                <p><strong>Objeto indireto:</strong> completa o sentido de um verbo transitivo indireto, com preposição exigida pelo verbo.</p>
                <p>Alguns verbos admitem dois complementos: um objeto direto e um objeto indireto. Nesse caso, são chamados de verbos transitivos diretos e indiretos.</p>
            `,
            example: `
                <ul>
                    <li><strong>O candidato resolveu a questão.</strong> — a questão: objeto direto.</li>
                    <li><strong>O candidato precisa de ajuda.</strong> — de ajuda: objeto indireto.</li>
                    <li><strong>O professor entregou o material aos alunos.</strong> — o material: objeto direto; aos alunos: objeto indireto.</li>
                </ul>
            `
        },
        {
            heading: '6. Complemento nominal e agente da passiva',
            content: `
                <p><strong>Complemento nominal:</strong> completa o sentido de um substantivo abstrato, adjetivo ou advérbio. É introduzido por preposição.</p>
                <p><strong>Agente da passiva:</strong> indica quem pratica a ação expressa pelo verbo na voz passiva. Geralmente é introduzido pelas preposições <em>por</em> ou <em>de</em>.</p>
                <p>Não confunda complemento nominal com objeto indireto: o objeto indireto completa um verbo; o complemento nominal completa um nome.</p>
            `,
            example: `
                <ul>
                    <li><strong>A necessidade de apoio</strong> era evidente. — de apoio: complemento nominal.</li>
                    <li><strong>Favorável à proposta.</strong> — à proposta: complemento nominal.</li>
                    <li><strong>O relatório foi elaborado pelos servidores.</strong> — pelos servidores: agente da passiva.</li>
                </ul>
            `
        },
        {
            heading: '7. Adjunto adnominal e adjunto adverbial',
            content: `
                <p><strong>Adjunto adnominal:</strong> acompanha e caracteriza ou determina um substantivo. Pode ser representado por artigo, adjetivo, pronome, numeral ou locução adjetiva.</p>
                <p><strong>Adjunto adverbial:</strong> modifica o sentido de um verbo, adjetivo ou advérbio, indicando circunstâncias como tempo, lugar, modo, causa, finalidade, intensidade e outras.</p>
                <p>O adjunto adnominal está relacionado a um substantivo; o adjunto adverbial expressa uma circunstância.</p>
            `,
            example: `
                <p>Na frase: <strong>Os dois servidores chegaram cedo ao trabalho.</strong></p>
                <ul>
                    <li>Os: adjunto adnominal de servidores.</li>
                    <li>Dois: adjunto adnominal de servidores.</li>
                    <li>Servidores: núcleo do sujeito.</li>
                    <li>Cedo: adjunto adverbial de tempo.</li>
                    <li>Ao trabalho: adjunto adverbial de lugar/destino.</li>
                </ul>
            `
        },
        {
            heading: '8. Aposto e vocativo',
            content: `
                <p><strong>Aposto:</strong> termo que explica, resume, especifica, enumera ou identifica outro termo da oração.</p>
                <p><strong>Vocativo:</strong> termo usado para chamar ou interpelar alguém. Não faz parte do sujeito nem do predicado.</p>
                <p>O vocativo costuma ser separado por vírgula.</p>
            `,
            example: `
                <ul>
                    <li><strong>Machado de Assis, grande escritor brasileiro, nasceu no Rio de Janeiro.</strong> — grande escritor brasileiro: aposto.</li>
                    <li><strong>Alunos, prestem atenção.</strong> — alunos: vocativo.</li>
                    <li><strong>Preciso de três materiais: lápis, borracha e caderno.</strong> — lápis, borracha e caderno: aposto enumerativo.</li>
                </ul>
            `
        },
        {
            heading: '9. Predicativo do sujeito e do objeto',
            content: `
                <p><strong>Predicativo do sujeito:</strong> atribui uma característica, estado ou condição ao sujeito.</p>
                <p><strong>Predicativo do objeto:</strong> atribui uma característica, estado ou condição ao objeto.</p>
                <p>O predicativo pode aparecer com verbo de ligação ou com verbo significativo, dependendo da construção.</p>
            `,
            example: `
                <ul>
                    <li><strong>Os candidatos estavam nervosos.</strong> — nervosos: predicativo do sujeito.</li>
                    <li><strong>A banca considerou a resposta correta.</strong> — correta: predicativo do objeto.</li>
                    <li><strong>Os servidores chegaram cansados.</strong> — cansados: predicativo do sujeito.</li>
                </ul>
            `
        },
        {
            heading: '10. A importância do contexto na análise morfossintática',
            content: `
                <p>Uma mesma palavra pode exercer diferentes funções sintáticas em frases distintas.</p>
                <p>Por isso, não é suficiente identificar a classe gramatical. É necessário observar a relação que a palavra estabelece com os demais termos da oração.</p>
                <p>Também é importante perceber que uma expressão pode mudar de função conforme o verbo empregado e a estrutura da frase.</p>
            `,
            example: `
                <ul>
                    <li><strong>O aluno estudioso passou.</strong> — estudioso: adjunto adnominal.</li>
                    <li><strong>O aluno é estudioso.</strong> — estudioso: predicativo do sujeito.</li>
                    <li><strong>O aluno respondeu rapidamente.</strong> — rapidamente: adjunto adverbial de modo.</li>
                </ul>
            `
        },
        {
            heading: '11. Como a FCC costuma cobrar morfossintaxe?',
            content: `
                <p>Nas questões de morfossintaxe, é comum a banca solicitar:</p>
                <ul>
                    <li>Identificação da classe gramatical de uma palavra no contexto.</li>
                    <li>Reconhecimento da função sintática de um termo destacado.</li>
                    <li>Distinção entre adjunto adnominal e complemento nominal.</li>
                    <li>Identificação de sujeito, predicado e complementos verbais.</li>
                    <li>Análise de predicativo do sujeito e do objeto.</li>
                    <li>Comparação entre estruturas sintáticas de frases diferentes.</li>
                    <li>Reconhecimento do efeito de sentido produzido pela organização dos termos.</li>
                </ul>
                <p>Uma estratégia eficiente é localizar primeiro o verbo, identificar seus complementos e, em seguida, analisar os demais termos.</p>
            `,
            example: `
                <p>Considere: <strong>A equipe considerou o resultado satisfatório.</strong></p>
                <ul>
                    <li>Verbo: considerou.</li>
                    <li>Sujeito: a equipe.</li>
                    <li>Objeto direto: o resultado.</li>
                    <li>Predicativo do objeto: satisfatório.</li>
                </ul>
                <p>A palavra <strong>satisfatório</strong> é um adjetivo quanto à classe gramatical e predicativo do objeto quanto à função sintática.</p>
            `
        }
    ],
    summary: [
        'Morfologia estuda a classificação e a estrutura das palavras.',
        'Sintaxe estuda a função dos termos na oração.',
        'Morfossintaxe relaciona morfologia e sintaxe.',
        'Classe gramatical e função sintática são conceitos diferentes.',
        'Substantivo nomeia seres, objetos, sentimentos e ideias.',
        'Adjetivo caracteriza o substantivo.',
        'Artigo determina ou indetermina o substantivo.',
        'Numeral indica quantidade, ordem, multiplicação ou fração.',
        'Pronome acompanha ou substitui o substantivo.',
        'Verbo indica ação, estado, fenômeno ou processo.',
        'Advérbio modifica verbo, adjetivo ou outro advérbio.',
        'Preposição estabelece relações entre termos.',
        'Conjunção conecta orações ou termos.',
        'Sujeito é o termo sobre o qual se declara algo.',
        'Predicado é aquilo que se declara sobre o sujeito.',
        'O sujeito pode ser simples, composto, oculto ou indeterminado.',
        'Orações sem sujeito apresentam verbos impessoais.',
        'O predicado pode ser verbal, nominal ou verbo-nominal.',
        'Objeto direto completa verbo transitivo direto.',
        'Objeto indireto completa verbo transitivo indireto.',
        'Complemento nominal completa o sentido de um nome.',
        'Agente da passiva indica quem pratica a ação na voz passiva.',
        'Adjunto adnominal acompanha e caracteriza ou determina um substantivo.',
        'Adjunto adverbial expressa circunstâncias.',
        'Aposto explica, resume, especifica ou enumera outro termo.',
        'Vocativo é utilizado para chamar ou interpelar alguém.',
        'Predicativo do sujeito atribui característica ao sujeito.',
        'Predicativo do objeto atribui característica ao objeto.',
        'Uma mesma palavra pode exercer funções sintáticas diferentes.',
        'A análise morfossintática depende do contexto da oração.',
        'Para analisar uma oração, localize o verbo e identifique seus termos relacionados.'
    ]
};

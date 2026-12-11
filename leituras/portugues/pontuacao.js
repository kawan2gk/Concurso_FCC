
window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['pontuacao'] = {
    title: 'Pontuação',
    intro: `
        A pontuação é um conjunto de sinais gráficos utilizados para organizar
        as ideias de um texto, indicar pausas, estabelecer relações entre
        orações e produzir determinados efeitos de sentido. O emprego adequado
        dos sinais de pontuação é fundamental para a clareza, a coerência e a
        interpretação textual. Nas provas da FCC, esse conteúdo costuma ser
        explorado por meio da análise de períodos, da reescrita de frases e
        da identificação de alterações de sentido provocadas pela pontuação.
    `,

    sections: [
        {
            heading: '1. O que é pontuação?',
            content: `
                <p>A pontuação corresponde ao emprego de sinais gráficos que
                organizam o texto escrito e ajudam o leitor a compreender as
                relações entre palavras, orações e períodos.</p>

                <p>Os sinais de pontuação não servem apenas para indicar pausas
                na leitura. Eles também delimitam estruturas sintáticas,
                destacam informações, introduzem explicações, indicam
                interrupções e podem modificar o sentido de uma frase.</p>

                <p>Entre os principais sinais de pontuação estão:</p>

                <ul>
                    <li>Ponto-final (.)</li>
                    <li>Vírgula (,)</li>
                    <li>Ponto e vírgula (;)</li>
                    <li>Dois-pontos (:)</li>
                    <li>Ponto de interrogação (?)</li>
                    <li>Ponto de exclamação (!)</li>
                    <li>Travessão (—)</li>
                    <li>Parênteses ( )</li>
                    <li>Aspas (“ ”)</li>
                    <li>Reticências (...)</li>
                </ul>
            `,
            example: `
                <p><strong>Exemplo:</strong></p>
                <p>Os servidores estudaram bastante. Por isso, obtiveram
                bons resultados.</p>
                <p>O ponto-final encerra a primeira declaração, enquanto a
                expressão seguinte apresenta uma consequência.</p>
            `
        },

        {
            heading: '2. Ponto-final, ponto de interrogação e ponto de exclamação',
            content: `
                <p><strong>Ponto-final (.)</strong></p>
                <p>É empregado para encerrar uma frase declarativa ou um
                período. Também pode ser utilizado em determinadas
                abreviaturas.</p>

                <p><strong>Ponto de interrogação (?)</strong></p>
                <p>É utilizado para indicar uma pergunta direta.</p>

                <p><strong>Ponto de exclamação (!)</strong></p>
                <p>É empregado para expressar surpresa, admiração, emoção,
                ordem, advertência ou intensidade.</p>

                <p>É importante observar que perguntas indiretas não recebem,
                necessariamente, ponto de interrogação.</p>
            `,
            example: `
                <p><strong>Ponto-final:</strong> A reunião terminou.</p>
                <p><strong>Interrogação:</strong> Quando será a próxima reunião?</p>
                <p><strong>Exclamação:</strong> Que excelente resultado!</p>
                <p><strong>Pergunta indireta:</strong> Gostaria de saber quando
                será a próxima reunião.</p>
            `
        },

        {
            heading: '3. A vírgula: função e usos principais',
            content: `
                <p>A vírgula é um dos sinais mais cobrados em provas de
                concursos. Ela organiza os termos de uma oração e separa
                determinadas estruturas sintáticas.</p>

                <p><strong>3.1. Separação de elementos de uma enumeração</strong></p>
                <p>Utiliza-se a vírgula para separar elementos de mesma função
                sintática apresentados em sequência.</p>

                <p><strong>3.2. Vocativo</strong></p>
                <p>O vocativo é o termo utilizado para chamar ou interpelar
                alguém. Deve ser separado por vírgula.</p>

                <p><strong>3.3. Aposto explicativo</strong></p>
                <p>O aposto explicativo acrescenta uma informação sobre outro
                termo e normalmente aparece isolado por vírgulas.</p>

                <p><strong>3.4. Adjunto adverbial deslocado</strong></p>
                <p>Adjuntos adverbiais deslocados podem ser separados por
                vírgula, especialmente quando são longos ou quando se deseja
                destacar a circunstância.</p>

                <p><strong>3.5. Expressões explicativas e conclusivas</strong></p>
                <p>Expressões como “isto é”, “ou seja”, “por exemplo”,
                “portanto” e “entretanto” podem aparecer isoladas por
                vírgulas, conforme sua posição e função no período.</p>
            `,
            example: `
                <p><strong>Enumeração:</strong> Comprei livros, cadernos,
                canetas e lápis.</p>
                <p><strong>Vocativo:</strong> Candidatos, leiam atentamente
                o enunciado.</p>
                <p><strong>Aposto:</strong> Brasília, capital do Brasil,
                foi inaugurada em 1960.</p>
                <p><strong>Adjunto adverbial deslocado:</strong> Durante a
                manhã, os servidores participaram da reunião.</p>
                <p><strong>Expressão explicativa:</strong> O resultado foi
                satisfatório, isto é, atendeu às expectativas.</p>
            `
        },

        {
            heading: '4. Casos em que a vírgula não deve ser empregada',
            content: `
                <p>Um dos pontos mais importantes para a FCC é reconhecer
                situações em que a vírgula separa elementos que devem
                permanecer unidos pela estrutura sintática.</p>

                <p><strong>4.1. Não separar sujeito e predicado</strong></p>
                <p>Não se deve colocar vírgula entre o sujeito e o verbo,
                mesmo quando o sujeito é extenso.</p>

                <p><strong>4.2. Não separar verbo e complemento</strong></p>
                <p>O verbo e seus complementos devem permanecer juntos,
                salvo quando houver uma estrutura intercalada devidamente
                isolada.</p>

                <p><strong>4.3. Não separar nome e complemento nominal</strong></p>
                <p>O complemento nominal integra o sentido do nome e não
                deve ser separado dele por vírgula.</p>

                <p><strong>4.4. Não separar locução verbal</strong></p>
                <p>Em regra, não se utiliza vírgula entre o verbo auxiliar
                e o verbo principal.</p>
            `,
            example: `
                <p><strong>Inadequado:</strong> Os candidatos aprovados,
                receberão a convocação.</p>
                <p><strong>Adequado:</strong> Os candidatos aprovados
                receberão a convocação.</p>

                <p><strong>Inadequado:</strong> A comissão analisou,
                os documentos.</p>
                <p><strong>Adequado:</strong> A comissão analisou os
                documentos.</p>

                <p><strong>Inadequado:</strong> Os servidores devem,
                apresentar os relatórios.</p>
                <p><strong>Adequado:</strong> Os servidores devem
                apresentar os relatórios.</p>
            `
        },

        {
            heading: '5. Vírgula em orações coordenadas',
            content: `
                <p>As orações coordenadas são aquelas que apresentam
                independência sintática entre si.</p>

                <p><strong>Orações coordenadas assindéticas</strong></p>
                <p>São orações que não são introduzidas por conjunção.
                Geralmente, são separadas por vírgulas.</p>

                <p><strong>Orações coordenadas sindéticas</strong></p>
                <p>São introduzidas por conjunções coordenativas. O emprego
                da vírgula depende da relação estabelecida entre as orações
                e da conjunção utilizada.</p>

                <p><strong>Adversativas:</strong> introduzem oposição ou
                contraste. Geralmente são precedidas por vírgula.</p>

                <p><strong>Conclusivas:</strong> apresentam conclusão.
                Normalmente são separadas por vírgula quando a conjunção
                aparece deslocada ou entre orações.</p>

                <p><strong>Alternativas:</strong> expressam alternância.
                A pontuação depende da estrutura e da repetição da conjunção.</p>

                <p><strong>Aditivas:</strong> expressam soma. Em regra, não
                se utiliza vírgula antes de “e” quando há simples adição
                entre orações com o mesmo sujeito. Pode haver vírgula em
                situações de sujeitos diferentes, intercalações ou outros
                efeitos de organização.</p>
            `,
            example: `
                <p><strong>Assindéticas:</strong> O servidor chegou,
                organizou os documentos, iniciou o atendimento.</p>
                <p><strong>Adversativa:</strong> Estudou bastante, mas
                não conseguiu a aprovação.</p>
                <p><strong>Conclusiva:</strong> O prazo terminou;
                portanto, não serão aceitas novas inscrições.</p>
                <p><strong>Aditiva:</strong> O candidato revisou o conteúdo
                e resolveu os exercícios.</p>
            `
        },

        {
            heading: '6. Vírgula em orações subordinadas',
            content: `
                <p>As orações subordinadas exercem uma função sintática
                em relação a outra oração. A pontuação depende do tipo
                de oração e de sua posição no período.</p>

                <p><strong>6.1. Orações subordinadas adverbiais</strong></p>
                <p>Quando aparecem antes da oração principal, geralmente
                são separadas por vírgula. Quando aparecem depois, a
                vírgula pode ser facultativa ou depender da organização
                e do destaque pretendido.</p>

                <p><strong>6.2. Orações subordinadas adjetivas explicativas</strong></p>
                <p>Acrescentam uma informação acessória sobre o antecedente
                e devem ser isoladas por vírgulas.</p>

                <p><strong>6.3. Orações subordinadas adjetivas restritivas</strong></p>
                <p>Restringem ou delimitam o sentido do antecedente e não
                devem ser separadas por vírgulas.</p>

                <p><strong>6.4. Orações subordinadas substantivas</strong></p>
                <p>Em regra, não se separam por vírgula da oração principal,
                pois exercem funções sintáticas essenciais, como sujeito,
                objeto direto, objeto indireto e complemento nominal.</p>
            `,
            example: `
                <p><strong>Adverbial anteposta:</strong> Quando terminou
                a reunião, os servidores saíram.</p>
                <p><strong>Adjetiva explicativa:</strong> Os servidores,
                que participaram do treinamento, receberam certificados.</p>
                <p><strong>Adjetiva restritiva:</strong> Os servidores que
                participaram do treinamento receberam certificados.</p>
                <p><strong>Substantiva:</strong> É necessário que todos
                compareçam.</p>

                <p>Observe que, no exemplo da oração adjetiva explicativa,
                a informação indica que todos os servidores participaram.
                Na restritiva, apenas os servidores que participaram
                recebem a informação apresentada.</p>
            `
        },

        {
            heading: '7. Ponto e vírgula',
            content: `
                <p>O ponto e vírgula representa uma pausa maior que a
                vírgula e menor que o ponto-final.</p>

                <p>É utilizado principalmente para:</p>
                <ul>
                    <li>Separar orações extensas que apresentam relação
                    de sentido entre si;</li>
                    <li>Separar itens de uma enumeração complexa;</li>
                    <li>Organizar períodos que já apresentam vírgulas
                    em sua estrutura.</li>
                </ul>

                <p>O ponto e vírgula contribui para a organização de
                períodos longos, evitando que a leitura fique confusa.</p>
            `,
            example: `
                <p>O primeiro grupo apresentou os resultados da pesquisa;
                o segundo, as propostas de melhoria.</p>

                <p>Participaram da reunião: Ana, representante do setor
                administrativo; Carlos, responsável pelo atendimento;
                e Marta, coordenadora da equipe.</p>
            `
        },

        {
            heading: '8. Dois-pontos',
            content: `
                <p>Os dois-pontos são utilizados para anunciar ou introduzir
                uma informação que esclarece, explica, exemplifica ou
                desenvolve o que foi apresentado anteriormente.</p>

                <p>Seus principais usos são:</p>
                <ul>
                    <li>Introduzir uma enumeração;</li>
                    <li>Introduzir uma explicação ou esclarecimento;</li>
                    <li>Apresentar uma citação ou fala;</li>
                    <li>Introduzir uma consequência ou síntese explicativa.</li>
                </ul>
            `,
            example: `
                <p><strong>Enumeração:</strong> O candidato deverá apresentar
                três documentos: identidade, CPF e comprovante de residência.</p>

                <p><strong>Explicação:</strong> A decisão foi definitiva:
                não haverá nova análise do pedido.</p>

                <p><strong>Fala:</strong> O diretor afirmou: “O prazo será
                mantido”.</p>
            `
        },

        {
            heading: '9. Travessão, parênteses e aspas',
            content: `
                <p><strong>Travessão (—)</strong></p>
                <p>Pode indicar a fala de uma personagem, destacar uma
                explicação, introduzir uma observação ou marcar uma
                intercalação no período.</p>

                <p><strong>Parênteses ( )</strong></p>
                <p>Isolam informações complementares, explicações,
                observações ou referências que não integram diretamente
                a estrutura principal da frase.</p>

                <p><strong>Aspas (“ ”)</strong></p>
                <p>São empregadas para indicar citações, reproduzir
                expressões, destacar palavras ou assinalar usos especiais
                de determinado termo, conforme o contexto.</p>
            `,
            example: `
                <p><strong>Travessão:</strong> O resultado — esperado
                por todos — foi divulgado.</p>

                <p><strong>Parênteses:</strong> A reunião ocorrerá na
                segunda-feira (15 de dezembro).</p>

                <p><strong>Aspas:</strong> O diretor afirmou que o
                atendimento seria “prioridade absoluta”.</p>
            `
        },

        {
            heading: '10. Reticências e efeitos de sentido',
            content: `
                <p>As reticências são formadas por três pontos e indicam
                interrupção, suspensão do pensamento, hesitação ou
                continuidade de uma ideia.</p>

                <p>Também podem produzir efeitos expressivos, como
                expectativa, dúvida, surpresa ou suspense.</p>

                <p>Em textos literários e argumentativos, as reticências
                podem sugerir que uma informação não foi completamente
                apresentada ou que o leitor deve inferir sua continuação.</p>
            `,
            example: `
                <p><strong>Hesitação:</strong> Eu pensei que... talvez
                fosse melhor esperar.</p>
                <p><strong>Suspense:</strong> Quando abriu a porta,
                encontrou algo inesperado...</p>
                <p><strong>Interrupção:</strong> Se você não cumprir
                o prazo...</p>
            `
        },

        {
            heading: '11. Pontuação e alteração de sentido',
            content: `
                <p>A mudança de posição ou a retirada de sinais de
                pontuação pode modificar o sentido de um enunciado.</p>

                <p>Nas provas da FCC, é comum que o candidato precise
                identificar se a substituição de uma pontuação preserva
                o sentido original.</p>

                <p>Um caso especialmente importante é a diferença entre
                orações adjetivas explicativas e restritivas.</p>

                <p>Também é importante observar que a vírgula pode
                destacar um termo, isolar uma expressão ou modificar
                a interpretação de uma informação.</p>
            `,
            example: `
                <p><strong>Sem vírgulas:</strong> Os alunos que estudaram
                foram aprovados.</p>
                <p>O sentido é restritivo: somente os alunos que estudaram
                foram aprovados.</p>

                <p><strong>Com vírgulas:</strong> Os alunos, que estudaram,
                foram aprovados.</p>
                <p>O sentido é explicativo: a frase apresenta a informação
                de que os alunos estudaram e foram aprovados.</p>
            `
        },

        {
            heading: '12. Como a FCC costuma cobrar pontuação?',
            content: `
                <p>A Fundação Carlos Chagas costuma explorar a pontuação
                em questões que exigem compreensão das relações sintáticas
                e semânticas estabelecidas no período.</p>

                <p>Entre as cobranças mais recorrentes estão:</p>
                <ul>
                    <li>Identificação de usos corretos e incorretos da vírgula;</li>
                    <li>Separação entre sujeito e predicado;</li>
                    <li>Separação entre verbo e complemento;</li>
                    <li>Emprego de vírgula em orações subordinadas;</li>
                    <li>Diferença entre orações adjetivas restritivas
                    e explicativas;</li>
                    <li>Uso de dois-pontos, ponto e vírgula e travessão;</li>
                    <li>Reescrita de frases com preservação do sentido;</li>
                    <li>Identificação de mudanças de sentido provocadas
                    pela pontuação.</li>
                </ul>

                <p>Para resolver essas questões, não basta memorizar
                regras. É necessário identificar a função sintática
                dos termos e compreender a relação de sentido entre
                as orações.</p>
            `,
            example: `
                <p><strong>Dica de prova:</strong> antes de marcar uma
                alternativa, identifique o sujeito, o verbo e seus
                complementos. Em seguida, observe se a vírgula está
                separando elementos que deveriam permanecer unidos.</p>
            `
        }
    ],

    summary: [
        'A pontuação organiza as ideias e contribui para a clareza do texto.',
        'O ponto-final encerra uma declaração ou um período.',
        'O ponto de interrogação indica pergunta direta.',
        'O ponto de exclamação expressa emoção, surpresa, ordem ou intensidade.',
        'A vírgula separa elementos de uma enumeração.',
        'O vocativo deve ser isolado por vírgula.',
        'O aposto explicativo deve ser isolado por vírgulas.',
        'Adjuntos adverbiais deslocados podem ser separados por vírgula.',
        'Não se separa sujeito e predicado por vírgula.',
        'Não se separa verbo e complemento por vírgula.',
        'Orações coordenadas assindéticas geralmente são separadas por vírgulas.',
        'Orações coordenadas adversativas geralmente são precedidas por vírgula.',
        'Orações subordinadas adverbiais antepostas geralmente são separadas por vírgula.',
        'Orações adjetivas explicativas são isoladas por vírgulas.',
        'Orações adjetivas restritivas não são isoladas por vírgulas.',
        'O ponto e vírgula separa estruturas maiores ou enumerações complexas.',
        'Os dois-pontos introduzem explicações, enumerações e citações.',
        'O travessão pode destacar informações ou indicar falas.',
        'Os parênteses isolam informações complementares.',
        'As aspas podem indicar citações e expressões destacadas.',
        'As reticências indicam suspensão, hesitação ou continuidade.',
        'A pontuação pode modificar o sentido de um enunciado.',
        'A FCC cobra a relação entre pontuação, sintaxe e interpretação textual.'
    ]
};

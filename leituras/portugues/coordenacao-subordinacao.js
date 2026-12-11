window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['coordenacao-subordinacao'] = {
    title: 'Coordenação e subordinação',
    intro: `
        O estudo da coordenação e da subordinação permite compreender como as orações
        se relacionam dentro de um período. Na interpretação de textos e nas questões
        de gramática da FCC, é fundamental reconhecer a relação sintática entre as
        orações e identificar os sentidos estabelecidos pelos conectivos.

        Uma mesma conjunção pode estabelecer diferentes relações de sentido conforme
        o contexto. Por isso, a análise não deve se limitar à memorização de listas:
        é necessário compreender a estrutura e o significado da frase.
    `,
    sections: [
        {
            heading: '1. Período simples e período composto',
            content: `
                <p>Antes de estudar coordenação e subordinação, é necessário compreender a diferença entre período simples e período composto.</p>

                <p><strong>Período simples:</strong> apresenta apenas uma oração, geralmente organizada em torno de um verbo ou de uma locução verbal.</p>

                <p><strong>Exemplo:</strong></p>
                <p><em>Os servidores chegaram cedo.</em></p>
                <p>Há uma oração, organizada em torno do verbo "chegaram".</p>

                <p><strong>Período composto:</strong> apresenta duas ou mais orações.</p>

                <p><strong>Exemplo:</strong></p>
                <p><em>Os servidores chegaram cedo e iniciaram o atendimento.</em></p>
                <p>Há duas orações:</p>
                <ul>
                    <li>Os servidores chegaram cedo.</li>
                    <li>Iniciaram o atendimento.</li>
                </ul>

                <p>Para identificar o número de orações, observe os verbos e as locuções verbais. Em construções com locução verbal, os auxiliares e o verbo principal formam uma única estrutura verbal.</p>
            `,
            example: `
                <p><strong>Período simples:</strong> A equipe concluiu o relatório.</p>
                <p><strong>Período composto:</strong> A equipe concluiu o relatório e encaminhou o documento.</p>
            `
        },
        {
            heading: '2. Orações coordenadas e subordinadas',
            content: `
                <p>As orações de um período composto podem estabelecer entre si relações de coordenação ou de subordinação.</p>

                <p><strong>Coordenação:</strong> ocorre quando as orações são sintaticamente independentes entre si. Uma oração não exerce função sintática dentro da outra.</p>

                <p><strong>Exemplo:</strong></p>
                <p><em>O candidato estudou bastante, mas não conseguiu a aprovação.</em></p>
                <p>As duas orações apresentam estruturas sintáticas independentes, embora estejam relacionadas pelo sentido.</p>

                <p><strong>Subordinação:</strong> ocorre quando uma oração depende sintaticamente de outra, exercendo uma função em relação a ela.</p>

                <p><strong>Exemplo:</strong></p>
                <p><em>O candidato espera que o resultado seja divulgado.</em></p>
                <p>A oração "que o resultado seja divulgado" completa o sentido do verbo "espera".</p>

                <p>Na coordenação, as orações mantêm independência sintática. Na subordinação, uma oração desempenha função sintática em relação à outra.</p>
            `,
            example: `
                <p><strong>Coordenação:</strong> Estudou bastante, portanto estava preparado.</p>
                <p><strong>Subordinação:</strong> Embora estivesse cansado, continuou estudando.</p>
            `
        },
        {
            heading: '3. Orações coordenadas assindéticas e sindéticas',
            content: `
                <p>As orações coordenadas podem ser classificadas em assindéticas e sindéticas.</p>

                <p><strong>Orações coordenadas assindéticas:</strong> não são introduzidas por conjunção coordenativa.</p>

                <p><strong>Exemplo:</strong></p>
                <p><em>O servidor chegou, organizou os documentos, iniciou o atendimento.</em></p>

                <p>As orações estão coordenadas sem o emprego de conjunções.</p>

                <p><strong>Orações coordenadas sindéticas:</strong> são introduzidas por conjunções coordenativas.</p>

                <p><strong>Exemplo:</strong></p>
                <p><em>O servidor chegou e organizou os documentos.</em></p>

                <p>A conjunção "e" estabelece a ligação entre as orações.</p>
            `,
            example: `
                <p><strong>Assindética:</strong> A reunião terminou, os participantes saíram.</p>
                <p><strong>Sindética:</strong> A reunião terminou e os participantes saíram.</p>
            `
        },
        {
            heading: '4. Orações coordenadas sindéticas aditivas',
            content: `
                <p>As orações coordenadas sindéticas aditivas expressam ideia de adição, soma ou inclusão.</p>

                <p>As conjunções mais comuns são:</p>
                <ul>
                    <li>e;</li>
                    <li>nem;</li>
                    <li>não só... mas também;</li>
                    <li>não apenas... como também.</li>
                </ul>

                <p><strong>Exemplos:</strong></p>
                <p><em>O candidato estudou e resolveu exercícios.</em></p>
                <p><em>O servidor não compareceu nem justificou a ausência.</em></p>
                <p><em>Não só participou da reunião, mas também apresentou sugestões.</em></p>

                <p>A ideia central é o acréscimo de uma informação à outra.</p>
            `,
            example: `
                <p>O setor revisou o documento e encaminhou a versão final.</p>
                <p>A segunda oração acrescenta uma ação à informação apresentada na primeira.</p>
            `
        },
        {
            heading: '5. Orações coordenadas sindéticas adversativas',
            content: `
                <p>As orações coordenadas sindéticas adversativas expressam oposição, contraste ou ressalva.</p>

                <p>As conjunções mais frequentes são:</p>
                <ul>
                    <li>mas;</li>
                    <li>porém;</li>
                    <li>contudo;</li>
                    <li>todavia;</li>
                    <li>entretanto;</li>
                    <li>no entanto.</li>
                </ul>

                <p><strong>Exemplo:</strong></p>
                <p><em>O candidato estudou bastante, mas não alcançou a nota necessária.</em></p>

                <p>A segunda oração apresenta uma informação que contrasta com a expectativa criada pela primeira.</p>

                <p>Em questões da FCC, é comum que a banca solicite a substituição de uma conjunção por outra que preserve o sentido original.</p>
            `,
            example: `
                <p>O relatório estava completo; entretanto, precisava de revisão.</p>
                <p>"Entretanto" apresenta uma relação de oposição semelhante à de "mas".</p>
            `
        },
        {
            heading: '6. Orações coordenadas sindéticas alternativas',
            content: `
                <p>As orações coordenadas sindéticas alternativas expressam alternância, escolha ou exclusão entre possibilidades.</p>

                <p>As principais estruturas são:</p>
                <ul>
                    <li>ou... ou;</li>
                    <li>ora... ora;</li>
                    <li>quer... quer;</li>
                    <li>seja... seja.</li>
                </ul>

                <p><strong>Exemplos:</strong></p>
                <p><em>Ou você revisa o conteúdo, ou terá dificuldades na prova.</em></p>
                <p><em>Ora concordava com a proposta, ora apresentava objeções.</em></p>

                <p>A relação de alternância pode indicar uma escolha entre opções ou uma sucessão de situações alternadas.</p>
            `,
            example: `
                <p>O candidato poderá realizar a inscrição presencialmente ou poderá utilizar o sistema eletrônico.</p>
                <p>As possibilidades são apresentadas como alternativas.</p>
            `
        },
        {
            heading: '7. Orações coordenadas sindéticas conclusivas',
            content: `
                <p>As orações coordenadas sindéticas conclusivas expressam conclusão ou consequência lógica decorrente da informação anterior.</p>

                <p>As conjunções e expressões mais comuns são:</p>
                <ul>
                    <li>logo;</li>
                    <li>portanto;</li>
                    <li>por isso;</li>
                    <li>assim;</li>
                    <li>por conseguinte;</li>
                    <li>pois, quando empregado com valor conclusivo.</li>
                </ul>

                <p><strong>Exemplo:</strong></p>
                <p><em>O prazo terminou, portanto as inscrições foram encerradas.</em></p>

                <p>A segunda oração apresenta uma conclusão relacionada à primeira.</p>

                <p>Observe que "pois" pode ter valor explicativo ou conclusivo, conforme sua posição e o contexto.</p>
            `,
            example: `
                <p>Todos os documentos foram conferidos; logo, o processo poderá prosseguir.</p>
                <p>A segunda oração apresenta uma conclusão.</p>
            `
        },
        {
            heading: '8. Orações coordenadas sindéticas explicativas',
            content: `
                <p>As orações coordenadas sindéticas explicativas apresentam uma explicação, justificativa ou esclarecimento para a declaração anterior.</p>

                <p>As conjunções mais comuns são:</p>
                <ul>
                    <li>porque;</li>
                    <li>que;</li>
                    <li>pois, quando empregado com valor explicativo.</li>
                </ul>

                <p><strong>Exemplo:</strong></p>
                <p><em>Não faça barulho, porque os candidatos estão concentrados.</em></p>

                <p>A segunda oração justifica a orientação apresentada na primeira.</p>

                <p>É importante diferenciar a oração coordenada explicativa da subordinada adverbial causal. Ambas podem apresentar a conjunção "porque", mas a relação sintática e o contexto ajudam a determinar a classificação.</p>
            `,
            example: `
                <p>Leve o documento de identificação, pois ele será solicitado na entrada.</p>
                <p>A segunda oração justifica a orientação dada na primeira.</p>
            `
        },
        {
            heading: '9. Orações subordinadas substantivas',
            content: `
                <p>As orações subordinadas substantivas exercem funções sintáticas próprias de um substantivo. Em geral, são introduzidas pelas conjunções integrantes "que" ou "se".</p>

                <p>Podem ser classificadas em:</p>

                <p><strong>Subjetiva:</strong> exerce a função de sujeito da oração principal.</p>
                <p><em>É necessário que todos participem.</em></p>
                <p>A oração "que todos participem" funciona como sujeito de "é necessário".</p>

                <p><strong>Objetiva direta:</strong> exerce a função de objeto direto.</p>
                <p><em>Espero que você compreenda.</em></p>

                <p><strong>Objetiva indireta:</strong> exerce a função de objeto indireto.</p>
                <p><em>Necessito de que todos colaborem.</em></p>

                <p><strong>Completiva nominal:</strong> completa o sentido de um nome.</p>
                <p><em>Tenho certeza de que ele virá.</em></p>

                <p><strong>Predicativa:</strong> exerce a função de predicativo do sujeito.</p>
                <p><em>A verdade é que precisamos estudar.</em></p>

                <p><strong>Apositiva:</strong> exerce a função de aposto.</p>
                <p><em>Tenho um desejo: que todos sejam aprovados.</em></p>

                <p>Uma estratégia útil é substituir a oração por "isso" e observar a função sintática desempenhada pelo termo substituído.</p>
            `,
            example: `
                <p><strong>Objetiva direta:</strong> O professor afirmou que a prova seria difícil.</p>
                <p>O professor afirmou isso.</p>
                <p><strong>Completiva nominal:</strong> Tenho esperança de que tudo melhore.</p>
                <p>Tenho esperança disso.</p>
            `
        },
        {
            heading: '10. Orações subordinadas adjetivas',
            content: `
                <p>As orações subordinadas adjetivas exercem função semelhante à de um adjetivo, caracterizando ou explicando um substantivo ou pronome da oração principal.</p>

                <p>Geralmente são introduzidas por pronomes relativos, como:</p>
                <ul>
                    <li>que;</li>
                    <li>quem;</li>
                    <li>o qual e suas variações;</li>
                    <li>cujo e suas variações;</li>
                    <li>onde.</li>
                </ul>

                <p><strong>Adjetiva restritiva:</strong> restringe ou delimita o sentido do termo antecedente. Não é isolada por vírgulas.</p>

                <p><em>Os candidatos que estudaram foram aprovados.</em></p>
                <p>A oração indica quais candidatos foram aprovados: somente os que estudaram.</p>

                <p><strong>Adjetiva explicativa:</strong> acrescenta uma informação explicativa sobre o antecedente. É isolada por vírgulas.</p>

                <p><em>Os candidatos, que estudaram bastante, foram aprovados.</em></p>
                <p>A oração apresenta uma informação adicional sobre os candidatos, considerados em sua totalidade no contexto.</p>

                <p>A pontuação pode alterar significativamente o sentido da frase. Esse contraste é frequentemente explorado em questões de interpretação e gramática.</p>
            `,
            example: `
                <p><strong>Restritiva:</strong> Os servidores que chegaram cedo participaram da reunião.</p>
                <p><strong>Explicativa:</strong> Os servidores, que chegaram cedo, participaram da reunião.</p>
            `
        },
        {
            heading: '11. Orações subordinadas adverbiais',
            content: `
                <p>As orações subordinadas adverbiais exercem função semelhante à de um advérbio, expressando circunstâncias relacionadas à oração principal.</p>

                <p><strong>1. Causal:</strong> indica causa ou motivo.</p>
                <p>Conjunções: porque, como, já que, visto que, uma vez que.</p>
                <p><em>Como estava doente, não compareceu.</em></p>

                <p><strong>2. Consecutiva:</strong> indica consequência.</p>
                <p>Estruturas: tão... que, tanto... que, de modo que, de forma que.</p>
                <p><em>Estudou tanto que conseguiu a aprovação.</em></p>

                <p><strong>3. Condicional:</strong> indica condição.</p>
                <p>Conjunções: se, caso, desde que, contanto que.</p>
                <p><em>Se estudar, terá bons resultados.</em></p>

                <p><strong>4. Concessiva:</strong> indica uma circunstância contrária à expectativa, sem impedir o fato principal.</p>
                <p>Conjunções: embora, ainda que, mesmo que, apesar de que, conquanto.</p>
                <p><em>Embora estivesse cansado, continuou estudando.</em></p>

                <p><strong>5. Comparativa:</strong> estabelece comparação.</p>
                <p>Conjunções: como, assim como, mais... do que, menos... do que.</p>
                <p><em>Ele trabalha mais do que o colega trabalha.</em></p>

                <p><strong>6. Conformativa:</strong> indica conformidade ou acordo.</p>
                <p>Conjunções: conforme, segundo, consoante, como.</p>
                <p><em>O relatório foi elaborado conforme determina o regulamento.</em></p>

                <p><strong>7. Final:</strong> indica finalidade ou objetivo.</p>
                <p>Conjunções: para que, a fim de que.</p>
                <p><em>Estudou bastante para que alcançasse a aprovação.</em></p>

                <p><strong>8. Proporcional:</strong> indica proporção entre acontecimentos.</p>
                <p>Conjunções: à medida que, à proporção que, quanto mais... mais.</p>
                <p><em>À medida que estudava, adquiria mais confiança.</em></p>

                <p><strong>9. Temporal:</strong> indica tempo.</p>
                <p>Conjunções: quando, enquanto, assim que, logo que, depois que.</p>
                <p><em>Quando terminou a prova, saiu da sala.</em></p>
            `,
            example: `
                <p><strong>Causal:</strong> Não saiu porque estava chovendo.</p>
                <p><strong>Concessiva:</strong> Embora estivesse chovendo, saiu.</p>
                <p><strong>Condicional:</strong> Se parar de chover, sairemos.</p>
                <p><strong>Temporal:</strong> Quando a chuva parou, saímos.</p>
            `
        },
        {
            heading: '12. Diferença entre causa, explicação e consequência',
            content: `
                <p>Uma das dificuldades frequentes nas provas é distinguir relações de causa, explicação e consequência.</p>

                <p><strong>Causa:</strong> apresenta o motivo de um acontecimento expresso na oração principal.</p>
                <p><em>O atendimento foi suspenso porque faltou energia.</em></p>

                <p><strong>Explicação:</strong> justifica uma ordem, pedido, conselho ou afirmação anterior.</p>
                <p><em>Não ligue o equipamento, porque ele está em manutenção.</em></p>

                <p><strong>Consequência:</strong> apresenta o resultado de uma situação anterior.</p>
                <p><em>A chuva foi tão intensa que alagou as ruas.</em></p>

                <p>A conjunção isoladamente não determina a classificação. É necessário analisar a relação de sentido e a estrutura sintática do período.</p>
            `,
            example: `
                <p><strong>Causa:</strong> Ele faltou porque estava doente.</p>
                <p><strong>Explicação:</strong> Fique em silêncio, porque a prova começou.</p>
                <p><strong>Consequência:</strong> Estava tão cansado que adormeceu.</p>
            `
        },
        {
            heading: '13. Orações reduzidas',
            content: `
                <p>As orações reduzidas são aquelas que apresentam o verbo em uma das formas nominais: infinitivo, gerúndio ou particípio.</p>

                <p>Em geral, não são introduzidas por conjunção subordinativa e podem corresponder a orações desenvolvidas.</p>

                <p><strong>Reduzida de infinitivo:</strong></p>
                <p><em>É importante estudar diariamente.</em></p>
                <p>Desenvolvida: É importante que se estude diariamente.</p>

                <p><strong>Reduzida de gerúndio:</strong></p>
                <p><em>Estudando com regularidade, o candidato melhorará seu desempenho.</em></p>
                <p>Desenvolvida: Se estudar com regularidade, o candidato melhorará seu desempenho.</p>

                <p><strong>Reduzida de particípio:</strong></p>
                <p><em>Concluída a reunião, os participantes saíram.</em></p>
                <p>Desenvolvida: Depois que a reunião foi concluída, os participantes saíram.</p>

                <p>A classificação da oração reduzida depende da função e do sentido que ela apresenta no período.</p>
            `,
            example: `
                <p><strong>Infinitivo:</strong> Ao terminar a atividade, entregue-a ao professor.</p>
                <p><strong>Gerúndio:</strong> Chegando ao setor, procure o responsável.</p>
                <p><strong>Particípio:</strong> Encerrado o prazo, não serão aceitas inscrições.</p>
            `
        },
        {
            heading: '14. Conectivos e relações de sentido',
            content: `
                <p>Os conectivos estabelecem relações lógicas entre palavras, orações e parágrafos. A identificação dessas relações é fundamental para interpretar corretamente um texto.</p>

                <p>Observe algumas relações recorrentes:</p>
                <ul>
                    <li><strong>Adição:</strong> e, nem, além disso.</li>
                    <li><strong>Oposição:</strong> mas, porém, contudo, entretanto.</li>
                    <li><strong>Conclusão:</strong> portanto, logo, por conseguinte.</li>
                    <li><strong>Explicação:</strong> porque, pois, que.</li>
                    <li><strong>Causa:</strong> porque, já que, visto que.</li>
                    <li><strong>Condição:</strong> se, caso, desde que.</li>
                    <li><strong>Concessão:</strong> embora, ainda que, mesmo que.</li>
                    <li><strong>Finalidade:</strong> para que, a fim de que.</li>
                    <li><strong>Tempo:</strong> quando, enquanto, assim que.</li>
                    <li><strong>Proporção:</strong> à medida que, à proporção que.</li>
                    <li><strong>Conformidade:</strong> conforme, segundo, consoante.</li>
                </ul>

                <p>Um mesmo conectivo pode assumir diferentes valores conforme o contexto. Por exemplo, "como" pode introduzir uma oração causal ou comparativa, entre outras possibilidades.</p>
            `,
            example: `
                <p><strong>Causal:</strong> Como estava atrasado, saiu rapidamente.</p>
                <p><strong>Comparativa:</strong> Ele trabalha como o irmão.</p>
                <p><strong>Conformativa:</strong> Fiz o trabalho como o professor orientou.</p>
            `
        },
        {
            heading: '15. Pontuação nas orações coordenadas e subordinadas',
            content: `
                <p>A pontuação ajuda a organizar as relações entre as orações e, em alguns casos, pode modificar o sentido do período.</p>

                <p><strong>Orações coordenadas:</strong> podem ser separadas por vírgula, especialmente quando apresentam conjunções adversativas, conclusivas ou explicativas.</p>
                <p><em>Estudou bastante, mas não foi aprovado.</em></p>
                <p><em>O prazo terminou; portanto, as inscrições foram encerradas.</em></p>

                <p><strong>Orações subordinadas adverbiais:</strong> quando aparecem antes da oração principal, normalmente são separadas por vírgula.</p>
                <p><em>Embora estivesse cansado, continuou trabalhando.</em></p>

                <p><strong>Orações subordinadas adjetivas explicativas:</strong> são isoladas por vírgulas.</p>
                <p><em>Os documentos, que estavam incompletos, foram devolvidos.</em></p>

                <p><strong>Orações subordinadas adjetivas restritivas:</strong> não são isoladas por vírgulas.</p>
                <p><em>Os documentos que estavam incompletos foram devolvidos.</em></p>

                <p>A vírgula não deve separar o sujeito do verbo nem o verbo de seu complemento apenas porque existe uma pausa na leitura.</p>
            `,
            example: `
                <p><strong>Explicativa:</strong> Os alunos, que estudaram, foram aprovados.</p>
                <p><strong>Restritiva:</strong> Os alunos que estudaram foram aprovados.</p>
                <p>A presença ou ausência das vírgulas altera a interpretação do enunciado.</p>
            `
        },
        {
            heading: '16. Como a FCC costuma cobrar o assunto',
            content: `
                <p>Nas provas da FCC, coordenação e subordinação podem aparecer em questões de classificação sintática, interpretação e reescrita de períodos.</p>

                <p>Entre as formas de cobrança mais frequentes estão:</p>
                <ul>
                    <li>identificação da classificação de uma oração;</li>
                    <li>reconhecimento do valor semântico de uma conjunção;</li>
                    <li>substituição de conectivos sem alteração do sentido;</li>
                    <li>transformação de orações desenvolvidas em reduzidas;</li>
                    <li>identificação de orações subordinadas substantivas, adjetivas e adverbiais;</li>
                    <li>distinção entre orações coordenadas explicativas e subordinadas causais;</li>
                    <li>análise dos efeitos de sentido produzidos pela pontuação;</li>
                    <li>reescrita de períodos com preservação da correção gramatical.</li>
                </ul>

                <p>Para resolver essas questões, identifique primeiro os verbos e as orações. Em seguida, verifique a dependência sintática entre elas e, por fim, analise a relação de sentido estabelecida pelo conectivo.</p>
            `,
            example: `
                <p><strong>Frase:</strong> Embora tivesse estudado, o candidato não conseguiu a aprovação.</p>
                <p><strong>Classificação:</strong> oração subordinada adverbial concessiva.</p>
                <p><strong>Justificativa:</strong> a oração introduzida por "embora" apresenta uma circunstância contrária à expectativa, sem impedir o acontecimento expresso na oração principal.</p>
            `
        }
    ],
    summary: [
        'Período simples apresenta uma oração; período composto apresenta duas ou mais.',
        'Coordenação estabelece relação entre orações sintaticamente independentes.',
        'Subordinação ocorre quando uma oração exerce função sintática em relação a outra.',
        'Orações coordenadas assindéticas não apresentam conjunção coordenativa.',
        'Orações coordenadas sindéticas são introduzidas por conjunções.',
        'Aditivas expressam soma ou acréscimo.',
        'Adversativas expressam oposição ou contraste.',
        'Alternativas expressam alternância ou escolha.',
        'Conclusivas expressam conclusão ou consequência lógica.',
        'Explicativas apresentam justificativa ou esclarecimento.',
        'Orações subordinadas substantivas exercem funções próprias de substantivos.',
        'Substantivas subjetivas exercem função de sujeito.',
        'Substantivas objetivas diretas exercem função de objeto direto.',
        'Substantivas objetivas indiretas exercem função de objeto indireto.',
        'Substantivas completivas nominais completam o sentido de um nome.',
        'Substantivas predicativas exercem função de predicativo do sujeito.',
        'Substantivas apositivas exercem função de aposto.',
        'Orações subordinadas adjetivas caracterizam ou explicam um termo antecedente.',
        'Adjetivas restritivas delimitam o sentido do antecedente e não são isoladas por vírgulas.',
        'Adjetivas explicativas acrescentam informação e são isoladas por vírgulas.',
        'Adverbiais causais indicam causa ou motivo.',
        'Adverbiais consecutivas indicam consequência.',
        'Adverbiais condicionais indicam condição.',
        'Adverbiais concessivas indicam oposição à expectativa.',
        'Adverbiais comparativas estabelecem comparação.',
        'Adverbiais conformativas indicam conformidade.',
        'Adverbiais finais indicam finalidade.',
        'Adverbiais proporcionais indicam proporção.',
        'Adverbiais temporais indicam tempo.',
        'Orações reduzidas apresentam verbo no infinitivo, gerúndio ou particípio.',
        'O valor de um conectivo depende do contexto.',
        'A conjunção "pois" pode apresentar valor explicativo ou conclusivo.',
        'A conjunção "porque" pode introduzir explicação ou causa, conforme o contexto.',
        'A pontuação pode modificar o sentido de uma oração adjetiva.',
        'Orações adverbiais antepostas à principal normalmente são separadas por vírgula.',
        'A FCC costuma explorar classificação, sentido dos conectivos, pontuação e reescrita.'
    ]
};

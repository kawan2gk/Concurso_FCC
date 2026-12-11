window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['vozes-verbais'] = {
    title: 'Vozes do verbo',
    intro: `
        As vozes verbais indicam a relação entre o sujeito e a ação expressa pelo verbo.
        Essa relação permite identificar se o sujeito pratica a ação, recebe a ação
        ou pratica e recebe a ação ao mesmo tempo.

        O estudo das vozes verbais é importante para compreender a estrutura das orações
        e interpretar transformações de frases, especialmente em questões de reescrita
        e equivalência de sentido.
    `,
    sections: [
        {
            heading: '1. Conceito de vozes verbais',
            content: `
                <p>As vozes verbais representam a relação entre o sujeito e o processo verbal.</p>
                <p>Na língua portuguesa, estudamos principalmente três vozes:</p>
                <ul>
                    <li><strong>Voz ativa:</strong> o sujeito pratica a ação verbal.</li>
                    <li><strong>Voz passiva:</strong> o sujeito recebe ou sofre a ação verbal.</li>
                    <li><strong>Voz reflexiva:</strong> o sujeito pratica e recebe a ação verbal.</li>
                </ul>
                <p>A identificação da voz verbal depende da estrutura da oração e da relação entre o sujeito e o verbo.</p>
            `,
            example: `
                <p><strong>Voz ativa:</strong> O funcionário organizou os documentos.</p>
                <p>O sujeito "o funcionário" pratica a ação.</p>
                <p><strong>Voz passiva:</strong> Os documentos foram organizados pelo funcionário.</p>
                <p>O sujeito "os documentos" recebe a ação.</p>
                <p><strong>Voz reflexiva:</strong> O funcionário se cortou.</p>
                <p>O sujeito pratica e recebe a ação.</p>
            `
        },
        {
            heading: '2. Voz ativa',
            content: `
                <p>Na voz ativa, o sujeito é chamado de <strong>sujeito agente</strong>, pois pratica a ação expressa pelo verbo.</p>
                <p>O objeto da oração pode representar o elemento que recebe a ação.</p>
                <p>Estrutura comum:</p>
                <p><strong>Sujeito agente + verbo + complemento.</strong></p>
            `,
            example: `
                <p>A professora corrigiu as avaliações.</p>
                <ul>
                    <li>Sujeito agente: a professora.</li>
                    <li>Verbo: corrigiu.</li>
                    <li>Objeto direto: as avaliações.</li>
                </ul>
                <p>O sujeito pratica a ação de corrigir.</p>
            `
        },
        {
            heading: '3. Voz passiva',
            content: `
                <p>Na voz passiva, o sujeito é chamado de <strong>sujeito paciente</strong>, pois recebe ou sofre a ação verbal.</p>
                <p>A voz passiva pode ser construída de duas formas:</p>
                <ul>
                    <li>Voz passiva analítica.</li>
                    <li>Voz passiva sintética ou pronominal.</li>
                </ul>
                <p>Na transformação da voz ativa para a passiva, o objeto direto da oração ativa normalmente passa a exercer a função de sujeito paciente.</p>
            `,
            example: `
                <p><strong>Voz ativa:</strong> Os servidores analisaram o processo.</p>
                <p><strong>Voz passiva:</strong> O processo foi analisado pelos servidores.</p>
                <p>Na segunda oração, "o processo" é o sujeito paciente.</p>
            `
        },
        {
            heading: '4. Voz passiva analítica',
            content: `
                <p>A voz passiva analítica é formada, geralmente, pelo verbo auxiliar <strong>ser</strong> seguido do particípio do verbo principal.</p>
                <p>O particípio concorda em gênero e número com o sujeito paciente.</p>
                <p>O agente da passiva é o termo que indica quem pratica a ação na construção passiva. Geralmente, é introduzido pelas preposições "por" ou "de".</p>
                <p>Estrutura comum:</p>
                <p><strong>Sujeito paciente + ser + particípio + agente da passiva.</strong></p>
            `,
            example: `
                <p>O relatório foi elaborado pelos técnicos.</p>
                <ul>
                    <li>Sujeito paciente: o relatório.</li>
                    <li>Locução verbal: foi elaborado.</li>
                    <li>Agente da passiva: pelos técnicos.</li>
                </ul>
                <p>Outro exemplo: As propostas foram analisadas pela comissão.</p>
                <p>O particípio "analisadas" concorda com "propostas", feminino plural.</p>
            `
        },
        {
            heading: '5. Voz passiva sintética ou pronominal',
            content: `
                <p>A voz passiva sintética é formada por um verbo transitivo direto ou transitivo direto e indireto acompanhado do pronome "se", que funciona como partícula apassivadora.</p>
                <p>Nessa construção, existe um sujeito paciente, e o verbo concorda com ele.</p>
                <p>O sujeito pode aparecer depois do verbo.</p>
                <p>Estrutura comum:</p>
                <p><strong>Verbo transitivo direto + se + sujeito paciente.</strong></p>
            `,
            example: `
                <p>Vendem-se casas.</p>
                <p>Equivale a: Casas são vendidas.</p>
                <ul>
                    <li>Verbo: vendem.</li>
                    <li>Partícula apassivadora: se.</li>
                    <li>Sujeito paciente: casas.</li>
                </ul>
                <p>Como o sujeito está no plural, o verbo também fica no plural.</p>
                <p>Outro exemplo: Publicaram-se os resultados.</p>
                <p>Equivale a: Os resultados foram publicados.</p>
            `
        },
        {
            heading: '6. Partícula apassivadora e índice de indeterminação do sujeito',
            content: `
                <p>O pronome "se" pode desempenhar funções diferentes. Uma distinção muito cobrada em provas é a diferença entre partícula apassivadora e índice de indeterminação do sujeito.</p>
                <p><strong>Partícula apassivadora:</strong> acompanha verbo transitivo direto ou transitivo direto e indireto. A oração apresenta sujeito paciente, e o verbo concorda com esse sujeito.</p>
                <p><strong>Índice de indeterminação do sujeito:</strong> ocorre com verbo intransitivo, transitivo indireto ou de ligação. O sujeito não é identificado, e o verbo permanece na terceira pessoa do singular.</p>
            `,
            example: `
                <p><strong>Partícula apassivadora:</strong> Vendem-se apartamentos.</p>
                <p>Equivale a: Apartamentos são vendidos.</p>
                <p><strong>Índice de indeterminação do sujeito:</strong> Precisa-se de funcionários.</p>
                <p>Não é possível transformar a frase em "Funcionários são precisados". O verbo "precisar", nesse caso, exige a preposição "de", e o sujeito é indeterminado.</p>
                <p>Outro exemplo: Vive-se bem nesta cidade.</p>
                <p>O verbo "viver" é intransitivo nessa construção; o sujeito é indeterminado e o verbo fica no singular.</p>
            `
        },
        {
            heading: '7. Agente da passiva',
            content: `
                <p>O agente da passiva é o termo que indica quem pratica a ação expressa por um verbo na voz passiva.</p>
                <p>Geralmente, é introduzido pelas preposições "por" ou "de".</p>
                <p>O agente da passiva corresponde, em muitos casos, ao sujeito agente da oração na voz ativa equivalente.</p>
            `,
            example: `
                <p>O documento foi assinado pelo diretor.</p>
                <p>Agente da passiva: pelo diretor.</p>
                <p>Na voz ativa: O diretor assinou o documento.</p>
                <p>O termo "o diretor" passa a ser sujeito agente.</p>
            `
        },
        {
            heading: '8. Voz reflexiva',
            content: `
                <p>Na voz reflexiva, o sujeito pratica e recebe a ação verbal. O pronome reflexivo indica que a ação retorna ao próprio sujeito.</p>
                <p>São comuns os pronomes "me", "te", "se", "nos" e "vos".</p>
                <p>É importante não confundir a voz reflexiva com a voz passiva: na reflexiva, o sujeito é agente e paciente ao mesmo tempo; na passiva, o sujeito é paciente.</p>
            `,
            example: `
                <p>O menino se penteou.</p>
                <p>O menino pratica a ação de pentear e recebe essa ação.</p>
                <p>Maria se observou no espelho.</p>
                <p>Maria observa a si mesma.</p>
            `
        },
        {
            heading: '9. Voz reflexiva recíproca',
            content: `
                <p>A voz reflexiva recíproca ocorre quando dois ou mais sujeitos praticam a ação uns sobre os outros.</p>
                <p>O contexto permite identificar a reciprocidade da ação.</p>
                <p>Expressões como "um ao outro", "entre si" e "mutuamente" podem reforçar esse sentido.</p>
            `,
            example: `
                <p>Os colegas se cumprimentaram.</p>
                <p>Um colega cumprimentou o outro, e vice-versa.</p>
                <p>Os dois candidatos se ajudaram durante a atividade.</p>
                <p>A ação é recíproca entre os participantes.</p>
            `
        },
        {
            heading: '10. Transformação entre voz ativa e voz passiva',
            content: `
                <p>Uma oração na voz ativa pode ser transformada em voz passiva analítica quando apresenta um verbo transitivo direto ou uma construção transitiva direta e indireta que permita a transformação.</p>
                <p>Na transformação mais comum:</p>
                <ol>
                    <li>O objeto direto da voz ativa passa a ser sujeito paciente.</li>
                    <li>O verbo principal passa ao particípio.</li>
                    <li>O verbo auxiliar "ser" assume o tempo e o modo adequados.</li>
                    <li>O sujeito agente pode passar a agente da passiva.</li>
                </ol>
                <p>É necessário preservar o tempo verbal e o sentido da oração original.</p>
            `,
            example: `
                <p><strong>Ativa:</strong> A comissão avaliará os projetos.</p>
                <p><strong>Passiva:</strong> Os projetos serão avaliados pela comissão.</p>
                <p>O futuro do presente foi preservado: "avaliará" corresponde a "serão avaliados".</p>
                <p><strong>Ativa:</strong> Os técnicos tinham concluído o relatório.</p>
                <p><strong>Passiva:</strong> O relatório tinha sido concluído pelos técnicos.</p>
            `
        },
        {
            heading: '11. Cuidados importantes para a FCC',
            content: `
                <p>Nas questões sobre vozes verbais, é importante observar a transitividade do verbo, a função do pronome "se", a concordância verbal e a preservação do sentido na reescrita.</p>
                <ul>
                    <li>Nem toda construção com "se" está na voz passiva.</li>
                    <li>Na voz passiva sintética, o verbo concorda com o sujeito paciente.</li>
                    <li>Com índice de indeterminação do sujeito, o verbo fica na terceira pessoa do singular.</li>
                    <li>O agente da passiva pratica a ação, mas não é o sujeito da oração passiva.</li>
                    <li>Na voz reflexiva, o sujeito pratica e recebe a ação.</li>
                    <li>Na transformação para a voz passiva, deve-se preservar o tempo verbal.</li>
                    <li>Nem todo verbo permite transformação para a voz passiva. Verbos intransitivos e transitivos indiretos, por exemplo, não formam a passiva comum.</li>
                </ul>
            `,
            example: `
                <p><strong>Correto:</strong> Divulgaram-se os resultados.</p>
                <p>Equivale a: Os resultados foram divulgados.</p>
                <p><strong>Correto:</strong> Necessita-se de profissionais experientes.</p>
                <p>O verbo permanece no singular, pois "necessitar" exige a preposição "de" e o sujeito é indeterminado.</p>
                <p><strong>Correto:</strong> Os candidatos se cumprimentaram.</p>
                <p>Há sentido de reciprocidade.</p>
            `
        }
    ],
    summary: [
        'As vozes verbais indicam a relação entre o sujeito e a ação verbal.',
        'Voz ativa: o sujeito pratica a ação.',
        'Voz passiva: o sujeito recebe ou sofre a ação.',
        'Voz reflexiva: o sujeito pratica e recebe a ação.',
        'Voz reflexiva recíproca: os participantes praticam a ação uns sobre os outros.',
        'A voz passiva pode ser analítica ou sintética.',
        'A voz passiva analítica é formada geralmente pelo verbo ser + particípio.',
        'Na voz passiva analítica, o particípio concorda com o sujeito paciente.',
        'O agente da passiva indica quem pratica a ação na oração passiva.',
        'A voz passiva sintética é formada por verbo transitivo direto ou direto e indireto + se.',
        'Na passiva sintética, o pronome se funciona como partícula apassivadora.',
        'Na passiva sintética, o verbo concorda com o sujeito paciente.',
        'Vendem-se casas equivale a Casas são vendidas.',
        'Publicaram-se os resultados equivale a Os resultados foram publicados.',
        'O índice de indeterminação do sujeito ocorre com verbo intransitivo, transitivo indireto ou de ligação.',
        'Com índice de indeterminação do sujeito, o verbo permanece na terceira pessoa do singular.',
        'Precisa-se de funcionários apresenta índice de indeterminação do sujeito.',
        'Nem toda oração com se está na voz passiva.',
        'Na transformação ativa-passiva, o objeto direto normalmente passa a sujeito paciente.',
        'A transformação deve preservar o tempo e o modo verbal.',
        'Verbos intransitivos e transitivos indiretos não formam a passiva comum.',
        'A FCC costuma explorar a identificação das vozes, a função do se e a equivalência entre construções.'
    ]
};

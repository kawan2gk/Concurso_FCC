
window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['acentuacao-grafica'] = {
    title: 'Acentuação gráfica',

    intro: `
        <p>A acentuação gráfica é o conjunto de regras que determina o uso dos sinais gráficos responsáveis por indicar a pronúncia de determinadas palavras da Língua Portuguesa. O domínio dessas regras permite identificar a sílaba tônica, compreender a classificação das palavras e escrever corretamente de acordo com a norma-padrão.</p>

        <p>Nas provas da Fundação Carlos Chagas (FCC), o assunto costuma aparecer em questões que exigem o reconhecimento das regras de acentuação, a identificação de palavras com a mesma justificativa para o acento e a análise das alterações promovidas pelo Acordo Ortográfico da Língua Portuguesa.</p>

        <p>Neste módulo, estudaremos as regras de acentuação das palavras oxítonas, paroxítonas, proparoxítonas e monossílabos tônicos, além dos casos especiais envolvendo hiatos, ditongos abertos e acentos diferenciais.</p>
    `,

    sections: [

        // =================================================
        // 1. SÍLABA TÔNICA E ACENTUAÇÃO GRÁFICA
        // =================================================

        {
            heading: '1. Sílaba tônica e acentuação gráfica',

            content: `
                <p>Antes de estudar as regras de acentuação, é necessário compreender a diferença entre <strong>sílaba tônica</strong> e <strong>acento gráfico</strong>.</p>

                <p>A sílaba tônica é aquela pronunciada com maior intensidade dentro de uma palavra. Nem toda sílaba tônica recebe acento gráfico.</p>

                <p>Observe:</p>

                <ul>
                    <li><strong>Ca-sa:</strong> a sílaba tônica é CA.</li>
                    <li><strong>Ca-fé:</strong> a sílaba tônica é FÉ.</li>
                    <li><strong>Mé-di-co:</strong> a sílaba tônica é MÉ.</li>
                    <li><strong>Pa-pel:</strong> a sílaba tônica é PEL.</li>
                </ul>

                <p>O acento gráfico é o sinal colocado sobre uma vogal para indicar uma característica da pronúncia ou atender a uma regra ortográfica.</p>

                <p>Na Língua Portuguesa, utilizamos principalmente dois sinais:</p>

                <ul>
                    <li><strong>Acento agudo (´):</strong> geralmente indica vogal tônica aberta, como em café, médico e avó.</li>
                    <li><strong>Acento circunflexo (^):</strong> geralmente indica vogal tônica fechada, como em você, avô e lâmpada.</li>
                </ul>

                <p>Também existe o acento grave (` + '`' + `), utilizado para indicar a ocorrência da crase, assunto estudado em outro conteúdo de Língua Portuguesa.</p>

                <p>Para aplicar corretamente as regras de acentuação, é fundamental identificar a posição da sílaba tônica.</p>
            `,

            example: `
                <p><strong>Exemplos de identificação da sílaba tônica:</strong></p>

                <ul>
                    <li>CA-sa: paroxítona.</li>
                    <li>ca-FÉ: oxítona.</li>
                    <li>MÉ-di-co: proparoxítona.</li>
                    <li>PA: monossílabo tônico.</li>
                </ul>

                <p><strong>Atenção:</strong> a palavra papel possui sílaba tônica, mas não recebe acento gráfico. A tonicidade, portanto, não significa obrigatoriamente a presença de acento.</p>
            `
        },

        // =================================================
        // 2. CLASSIFICAÇÃO DAS PALAVRAS QUANTO À TONICIDADE
        // =================================================

        {
            heading: '2. Classificação das palavras quanto à tonicidade',

            content: `
                <p>As palavras com duas ou mais sílabas são classificadas de acordo com a posição da sílaba tônica. Essa classificação é essencial para compreender as regras de acentuação gráfica.</p>

                <p><strong>Oxítonas:</strong> são palavras cuja última sílaba é a mais forte.</p>

                <ul>
                    <li>ca-fé;</li>
                    <li>ci-pó;</li>
                    <li>pa-pel;</li>
                    <li>tam-bém;</li>
                    <li>ca-fu-né.</li>
                </ul>

                <p><strong>Paroxítonas:</strong> são palavras cuja penúltima sílaba é a mais forte.</p>

                <ul>
                    <li>ca-sa;</li>
                    <li>fá-cil;</li>
                    <li>lá-pis;</li>
                    <li>me-sa;</li>
                    <li>ár-vo-re.</li>
                </ul>

                <p><strong>Proparoxítonas:</strong> são palavras cuja antepenúltima sílaba é a mais forte.</p>

                <ul>
                    <li>mé-di-co;</li>
                    <li>lâm-pa-da;</li>
                    <li>pú-bli-co;</li>
                    <li>ma-te-má-ti-ca;</li>
                    <li>his-tó-ri-co.</li>
                </ul>

                <p><strong>Monossílabos:</strong> são palavras formadas por apenas uma sílaba. Podem ser tônicos ou átonos.</p>

                <ul>
                    <li>Monossílabos tônicos: pá, pé, pó, mês, nós.</li>
                    <li>Monossílabos átonos: de, em, por, me, se.</li>
                </ul>

                <p>Os monossílabos tônicos apresentam autonomia fonética e podem receber acento gráfico conforme as regras específicas.</p>
            `,

            example: `
                <p>Observe a classificação:</p>

                <ul>
                    <li><strong>Avó:</strong> a-VÓ — oxítona.</li>
                    <li><strong>Fácil:</strong> FÁ-cil — paroxítona.</li>
                    <li><strong>Pássaro:</strong> PÁS-sa-ro — proparoxítona.</li>
                    <li><strong>Três:</strong> TRÊS — monossílabo tônico.</li>
                </ul>

                <p><strong>Dica:</strong> conte as sílabas a partir do final da palavra. A última é a primeira; a penúltima é a segunda; e a antepenúltima é a terceira.</p>
            `
        },

        // =================================================
        // 3. ACENTUAÇÃO DAS OXÍTONAS
        // =================================================

        {
            heading: '3. Acentuação das palavras oxítonas',

            content: `
                <p>As oxítonas são palavras cuja última sílaba é a mais forte. Entretanto, nem todas recebem acento gráfico.</p>

                <p>De acordo com a regra geral, acentuam-se as oxítonas terminadas em:</p>

                <ul>
                    <li><strong>A(s):</strong> sofá, cajá, atrás.</li>
                    <li><strong>E(s):</strong> café, você, português.</li>
                    <li><strong>O(s):</strong> cipó, avó, paletó.</li>
                    <li><strong>EM:</strong> também, ninguém, armazém.</li>
                    <li><strong>ENS:</strong> parabéns, armazéns, vinténs.</li>
                </ul>

                <p>Também recebem acento as oxítonas terminadas em ditongos abertos <strong>ÉI, ÉU e ÓI</strong>, seguidos ou não de S.</p>

                <ul>
                    <li>papéis;</li>
                    <li>herói;</li>
                    <li>chapéu;</li>
                    <li>anéis;</li>
                    <li>troféus.</li>
                </ul>

                <p>É importante observar que a regra depende da posição da sílaba tônica e da terminação da palavra.</p>

                <p>Oxítonas terminadas em outras letras, em regra, não recebem acento gráfico pela regra geral.</p>
            `,

            example: `
                <p><strong>Compare:</strong></p>

                <ul>
                    <li>Café: recebe acento porque é oxítona terminada em E.</li>
                    <li>Também: recebe acento porque é oxítona terminada em EM.</li>
                    <li>Papel: não recebe acento porque termina em L.</li>
                    <li>Abacaxi: não recebe acento porque termina em I.</li>
                </ul>

                <p><strong>Questão importante:</strong> a palavra herói recebe acento porque é oxítona terminada em ditongo aberto ÓI. Já a palavra ideia não recebe mais acento, pois é paroxítona e sofreu alteração com o Acordo Ortográfico.</p>
            `
        },

        // =================================================
        // 4. ACENTUAÇÃO DAS PAROXÍTONAS
        // =================================================

        {
            heading: '4. Acentuação das palavras paroxítonas',

            content: `
                <p>As paroxítonas possuem a penúltima sílaba como sílaba tônica. Muitas palavras da Língua Portuguesa pertencem a essa classificação.</p>

                <p>Uma regra importante é que as paroxítonas são acentuadas quando terminam em determinadas letras ou grupos de letras.</p>

                <p>Recebem acento as paroxítonas terminadas em:</p>

                <ul>
                    <li><strong>L:</strong> fácil, útil, amável.</li>
                    <li><strong>N:</strong> hífen, pólen.</li>
                    <li><strong>R:</strong> caráter, açúcar.</li>
                    <li><strong>X:</strong> tórax, látex.</li>
                    <li><strong>PS:</strong> bíceps, fórceps.</li>
                    <li><strong>Ã e ÃS:</strong> órfã, ímãs.</li>
                    <li><strong>ÃO e ÃOS:</strong> órgão, sótão, órgãos.</li>
                    <li><strong>UM e UNS:</strong> álbum, álbuns.</li>
                    <li><strong>US:</strong> vírus, bônus.</li>
                    <li><strong>I e IS:</strong> júri, lápis, táxi.</li>
                    <li><strong>ON e ONS:</strong> elétron, prótons.</li>
                </ul>

                <p>Também recebem acento as paroxítonas terminadas em ditongo oral, como:</p>

                <ul>
                    <li>história;</li>
                    <li>série;</li>
                    <li>água;</li>
                    <li>mágoa;</li>
                    <li>árduo.</li>
                </ul>

                <p>Por outro lado, as paroxítonas terminadas em A, E, O, EM e ENS, em regra, não recebem acento gráfico.</p>
            `,

            example: `
                <p><strong>Compare:</strong></p>

                <ul>
                    <li>Fácil: recebe acento por terminar em L.</li>
                    <li>Lápis: recebe acento por terminar em IS.</li>
                    <li>Álbum: recebe acento por terminar em UM.</li>
                    <li>Casa: não recebe acento por terminar em A.</li>
                    <li>Homem: não recebe acento por terminar em EM.</li>
                </ul>

                <p><strong>Atenção à FCC:</strong> é comum a cobrança da justificativa do acento. Não basta identificar que uma palavra é paroxítona; é necessário observar sua terminação.</p>
            `
        },

        // =================================================
        // 5. ACENTUAÇÃO DAS PROPAROXÍTONAS
        // =================================================

        {
            heading: '5. Acentuação das palavras proparoxítonas',

            content: `
                <p>As proparoxítonas são palavras cuja antepenúltima sílaba é a mais forte.</p>

                <p>Uma das regras mais simples e importantes da acentuação gráfica determina que <strong>todas as palavras proparoxítonas são acentuadas</strong>.</p>

                <p>Exemplos:</p>

                <ul>
                    <li>médico;</li>
                    <li>lâmpada;</li>
                    <li>público;</li>
                    <li>matemática;</li>
                    <li>próximo;</li>
                    <li>número;</li>
                    <li>pássaro;</li>
                    <li>histórico.</li>
                </ul>

                <p>As proparoxítonas podem apresentar vogais abertas ou fechadas, recebendo acento agudo ou circunflexo conforme a pronúncia e a grafia estabelecida.</p>

                <p>Algumas palavras apresentam sequências vocálicas que podem gerar dúvidas na divisão silábica e na identificação da sílaba tônica. Por isso, é importante analisar corretamente a pronúncia e a classificação da palavra.</p>
            `,

            example: `
                <p>Observe:</p>

                <ul>
                    <li>MÉ-di-co: a sílaba tônica é a antepenúltima.</li>
                    <li>LÂM-pa-da: a sílaba tônica é a antepenúltima.</li>
                    <li>MA-te-má-ti-ca: a sílaba tônica é MÁ.</li>
                </ul>

                <p><strong>Regra para memorizar:</strong> identificou uma proparoxítona? Ela sempre recebe acento gráfico.</p>
            `
        },

        // =================================================
        // 6. ACENTUAÇÃO DOS MONOSSÍLABOS TÔNICOS
        // =================================================

        {
            heading: '6. Acentuação dos monossílabos tônicos',

            content: `
                <p>Os monossílabos tônicos são palavras formadas por uma única sílaba e pronunciadas com intensidade própria.</p>

                <p>São acentuados os monossílabos tônicos terminados em:</p>

                <ul>
                    <li><strong>A(s):</strong> pá, já, más.</li>
                    <li><strong>E(s):</strong> pé, mês, três.</li>
                    <li><strong>O(s):</strong> pó, só, nós.</li>
                </ul>

                <p>Também recebem acento os monossílabos tônicos terminados em ditongos abertos ÉI, ÉU e ÓI:</p>

                <ul>
                    <li>réis;</li>
                    <li>céu;</li>
                    <li>dói;</li>
                    <li>véu;</li>
                    <li>herói.</li>
                </ul>

                <p>Os monossílabos átonos, por sua vez, não recebem acento gráfico pela regra dos monossílabos tônicos.</p>

                <p>Exemplos de monossílabos átonos: de, em, por, me, se, lhe.</p>
            `,

            example: `
                <p><strong>Compare:</strong></p>

                <ul>
                    <li>Pá: monossílabo tônico terminado em A, recebe acento.</li>
                    <li>Pé: monossílabo tônico terminado em E, recebe acento.</li>
                    <li>Pó: monossílabo tônico terminado em O, recebe acento.</li>
                    <li>De: monossílabo átono, não recebe acento.</li>
                    <li>Em: monossílabo átono, não recebe acento.</li>
                </ul>

                <p><strong>Atenção:</strong> a classificação como tônico ou átono deve considerar a pronúncia e o contexto em que a palavra aparece.</p>
            `
        },

        // =================================================
        // 7. ACENTUAÇÃO DOS HIATOS
        // =================================================

        {
            heading: '7. Acentuação dos hiatos',

            content: `
                <p>O hiato ocorre quando duas vogais aparecem juntas na escrita, mas pertencem a sílabas diferentes na pronúncia.</p>

                <p>Exemplos:</p>

                <ul>
                    <li>sa-í-da;</li>
                    <li>pa-ís;</li>
                    <li>ba-ú;</li>
                    <li>sa-ú-de;</li>
                    <li>ra-í-zes.</li>
                </ul>

                <p>Uma regra importante determina que as letras <strong>I e U tônicas</strong>, quando formam hiato com a vogal anterior, recebem acento quando aparecem sozinhas na sílaba ou acompanhadas de S.</p>

                <p>Exemplos:</p>

                <ul>
                    <li>saída;</li>
                    <li>país;</li>
                    <li>baú;</li>
                    <li>juízes;</li>
                    <li>raízes.</li>
                </ul>

                <p>Existem situações em que o I ou U não recebe acento:</p>

                <ul>
                    <li>Quando é seguido de NH: rainha, moinho.</li>
                    <li>Quando não está sozinho na sílaba nem acompanhado de S: juiz, raiz.</li>
                    <li>Quando aparece depois de ditongo em palavras paroxítonas, conforme a regra do Acordo Ortográfico: feiura, baiuca.</li>
                </ul>

                <p>É importante observar que a regra do hiato exige a identificação da tonicidade e da separação silábica.</p>
            `,

            example: `
                <p><strong>Compare:</strong></p>

                <ul>
                    <li>Saída: sa-í-da — I tônico sozinho na sílaba, recebe acento.</li>
                    <li>País: pa-ís — I tônico acompanhado de S, recebe acento.</li>
                    <li>Juiz: ju-iz — I não recebe acento porque não está sozinho na sílaba nem acompanhado de S.</li>
                    <li>Rainha: ra-i-nha — I não recebe acento porque vem antes de NH.</li>
                    <li>Feiura: fei-u-ra — não recebe acento no U por ser paroxítona com I antecedido de ditongo.</li>
                </ul>

                <p><strong>Dica:</strong> em questões de prova, observe se o I ou U é tônico, se forma hiato e se atende às condições específicas da regra.</p>
            `
        },

        // =================================================
        // 8. DITONGOS ABERTOS
        // =================================================

        {
            heading: '8. Acentuação dos ditongos abertos',

            content: `
                <p>Os ditongos são encontros de dois sons vocálicos pronunciados na mesma sílaba. Alguns ditongos abertos recebem acento gráfico, conforme a posição da sílaba tônica.</p>

                <p>Os principais ditongos abertos são:</p>

                <ul>
                    <li><strong>ÉI:</strong> papéis, anéis, fiéis.</li>
                    <li><strong>ÉU:</strong> chapéu, céu, troféu.</li>
                    <li><strong>ÓI:</strong> herói, anzóis, constrói.</li>
                </ul>

                <p>As palavras oxítonas e os monossílabos tônicos terminados nesses ditongos recebem acento gráfico.</p>

                <p>Entretanto, com o Acordo Ortográfico, as palavras paroxítonas que apresentam os ditongos abertos EI e OI perderam o acento gráfico.</p>

                <p>Exemplos:</p>

                <ul>
                    <li>ideia;</li>
                    <li>assembleia;</li>
                    <li>jiboia;</li>
                    <li>plateia;</li>
                    <li>heroico.</li>
                </ul>

                <p>Portanto, a posição da sílaba tônica é fundamental para aplicar corretamente a regra.</p>
            `,

            example: `
                <p><strong>Compare:</strong></p>

                <ul>
                    <li>Herói: oxítona, recebe acento.</li>
                    <li>Papéis: oxítona, recebe acento.</li>
                    <li>Chapéu: oxítona, recebe acento.</li>
                    <li>Ideia: paroxítona, não recebe acento.</li>
                    <li>Jiboia: paroxítona, não recebe acento.</li>
                    <li>Heroico: paroxítona, não recebe acento.</li>
                </ul>

                <p><strong>Erro comum:</strong> escrever idéias, assembléia e jibóia. Essas formas não seguem a ortografia atual.</p>
            `
        },

        // =================================================
        // 9. ACENTOS DIFERENCIAIS
        // =================================================

        {
            heading: '9. Acentos diferenciais',

            content: `
                <p>Os acentos diferenciais são utilizados em determinadas palavras para distinguir formas que possuem grafia semelhante, mas apresentam significados ou funções gramaticais diferentes.</p>

                <p>O Acordo Ortográfico eliminou alguns acentos diferenciais, mas manteve outros casos importantes.</p>

                <p><strong>Pôde e pode:</strong></p>

                <ul>
                    <li><strong>Pôde:</strong> forma do verbo poder no pretérito perfeito do indicativo.</li>
                    <li><strong>Pode:</strong> forma do verbo poder no presente do indicativo.</li>
                </ul>

                <p>Exemplo: Ontem ele não pôde comparecer, mas hoje pode participar.</p>

                <p><strong>Pôr e por:</strong></p>

                <ul>
                    <li><strong>Pôr:</strong> verbo que indica colocar.</li>
                    <li><strong>Por:</strong> preposição.</li>
                </ul>

                <p>Exemplo: Vou pôr o documento sobre a mesa. O relatório foi enviado por e-mail.</p>

                <p><strong>Têm e tem:</strong></p>

                <ul>
                    <li><strong>Tem:</strong> terceira pessoa do singular do presente do indicativo.</li>
                    <li><strong>Têm:</strong> terceira pessoa do plural do presente do indicativo.</li>
                </ul>

                <p>Exemplo: O servidor tem responsabilidade. Os servidores têm responsabilidades.</p>

                <p><strong>Vêm e vem:</strong></p>

                <ul>
                    <li><strong>Vem:</strong> terceira pessoa do singular do verbo vir.</li>
                    <li><strong>Vêm:</strong> terceira pessoa do plural do verbo vir.</li>
                </ul>

                <p>Exemplo: O funcionário vem ao setor. Os funcionários vêm ao setor.</p>

                <p>Os verbos derivados de ter e vir também apresentam distinção entre singular e plural:</p>

                <ul>
                    <li>Ele mantém / Eles mantêm.</li>
                    <li>Ele contém / Eles contêm.</li>
                    <li>Ele intervém / Eles intervêm.</li>
                    <li>Ele convém / Eles convêm.</li>
                </ul>

                <p>Existe ainda o uso facultativo do acento em fôrma, para distinguir o substantivo de forma, quando essa distinção for necessária.</p>
            `,

            example: `
                <p><strong>Observe as diferenças:</strong></p>

                <ul>
                    <li>Ele <strong>pode</strong> resolver o problema hoje.</li>
                    <li>Ontem ele não <strong>pôde</strong> comparecer.</li>
                    <li>Vou <strong>pôr</strong> o livro na mesa.</li>
                    <li>O documento foi enviado <strong>por</strong> e-mail.</li>
                    <li>O servidor <strong>tem</strong> experiência.</li>
                    <li>Os servidores <strong>têm</strong> experiência.</li>
                </ul>

                <p><strong>Atenção à FCC:</strong> a banca pode apresentar frases para verificar se o candidato reconhece a diferença de tempo verbal, pessoa e número.</p>
            `
        },

        // =================================================
        // 10. ALTERAÇÕES DO ACORDO ORTOGRÁFICO
        // =================================================

        {
            heading: '10. Alterações da acentuação pelo Acordo Ortográfico',

            content: `
                <p>O Acordo Ortográfico da Língua Portuguesa promoveu mudanças importantes nas regras de acentuação gráfica. É fundamental conhecer as formas antigas e atuais, principalmente porque questões de concurso podem explorar essas alterações.</p>

                <p><strong>1. Perda do acento nos ditongos abertos de palavras paroxítonas:</strong></p>

                <ul>
                    <li>idéia → ideia;</li>
                    <li>assembléia → assembleia;</li>
                    <li>jibóia → jiboia;</li>
                    <li>heróico → heroico.</li>
                </ul>

                <p><strong>2. Perda do acento em determinadas formas com I e U tônicos após ditongo em palavras paroxítonas:</strong></p>

                <ul>
                    <li>feiura;</li>
                    <li>baiuca.</li>
                </ul>

                <p><strong>3. Perda do acento em sequências de vogais dobradas:</strong></p>

                <ul>
                    <li>vôo → voo;</li>
                    <li>enjôo → enjoo;</li>
                    <li>crêem → creem;</li>
                    <li>dêem → deem;</li>
                    <li>lêem → leem;</li>
                    <li>vêem → veem.</li>
                </ul>

                <p><strong>4. Alteração no uso do acento diferencial:</strong></p>

                <p>O acento deixou de ser utilizado em algumas palavras, mas permaneceu em casos específicos, como pôde e pôr.</p>

                <p>Exemplos de formas que perderam o acento diferencial:</p>

                <ul>
                    <li>pára → para;</li>
                    <li>pêlo → pelo;</li>
                    <li>pólo → polo;</li>
                    <li>pêra → pera.</li>
                </ul>

                <p><strong>Importante:</strong> o acento diferencial de pôde e pôr foi mantido. Também permanece a distinção entre tem/têm e vem/vêm.</p>
            `,

            example: `
                <p><strong>Quadro de revisão:</strong></p>

                <ul>
                    <li>Ideia: não recebe mais acento.</li>
                    <li>Heroico: não recebe mais acento.</li>
                    <li>Voo: não recebe mais acento.</li>
                    <li>Creem: não recebe mais acento.</li>
                    <li>Para: não recebe mais acento diferencial.</li>
                    <li>Pôde: continua recebendo acento diferencial.</li>
                    <li>Pôr: continua recebendo acento diferencial.</li>
                    <li>Têm e vêm: continuam diferenciando singular e plural.</li>
                </ul>

                <p><strong>Dica:</strong> memorize as alterações do Acordo Ortográfico. Elas são frequentemente utilizadas em questões que solicitam a identificação da grafia atual ou a justificativa de uma alteração.</p>
            `
        },

        // =================================================
        // 11. CASOS ESPECIAIS E DÚVIDAS FREQUENTES
        // =================================================

        {
            heading: '11. Casos especiais e dúvidas frequentes',

            content: `
                <p>Algumas palavras apresentam características específicas que merecem atenção durante o estudo da acentuação gráfica.</p>

                <p><strong>Palavras terminadas em ditongo:</strong></p>

                <p>Algumas paroxítonas terminadas em ditongo oral recebem acento, como história, série e água.</p>

                <p><strong>Palavras com sequências vocálicas:</strong></p>

                <p>É necessário observar a divisão silábica e a pronúncia para identificar corretamente a regra aplicável.</p>

                <p><strong>Formas verbais com acento diferencial:</strong></p>

                <p>Os verbos ter e vir apresentam distinção gráfica entre singular e plural na terceira pessoa do presente do indicativo.</p>

                <ul>
                    <li>Ele tem / Eles têm.</li>
                    <li>Ele vem / Eles vêm.</li>
                </ul>

                <p><strong>Uso de quê e porquê:</strong></p>

                <ul>
                    <li><strong>Quê:</strong> recebe acento quando aparece no final de uma frase ou é empregado como substantivo. Exemplo: Você precisa de quê?</li>
                    <li><strong>Porquê:</strong> recebe acento quando funciona como substantivo, geralmente acompanhado de determinante. Exemplo: Não explicou o porquê da decisão.</li>
                </ul>

                <p>Quando empregados em outras posições e funções, as formas que e porque não recebem esse acento.</p>

                <p>O acento em quê e porquê está relacionado às regras de tonicidade e à posição dessas palavras na frase.</p>
            `,

            example: `
                <p><strong>Observe:</strong></p>

                <ul>
                    <li>Você sabe <strong>o que</strong> aconteceu?</li>
                    <li>Você está preocupado com <strong>quê</strong>?</li>
                    <li>Não entendi <strong>por que</strong> ele saiu.</li>
                    <li>Não explicou <strong>o porquê</strong> da ausência.</li>
                </ul>

                <p><strong>Atenção:</strong> não confunda o acento gráfico de quê e porquê com o emprego dos quatro porquês, que também é estudado em questões de ortografia e uso da língua.</p>
            `
        },

        // =================================================
        // 12. COMO A FCC COSTUMA COBRAR ACENTUAÇÃO
        // =================================================

        {
            heading: '12. Como a FCC costuma cobrar acentuação gráfica',

            content: `
                <p>Nas provas da Fundação Carlos Chagas (FCC), as questões de acentuação gráfica costumam exigir conhecimento das regras e capacidade de comparar palavras dentro de um contexto.</p>

                <p>Entre as formas de cobrança mais importantes, destacam-se:</p>

                <p><strong>1. Identificação da regra de acentuação:</strong></p>

                <p>A questão apresenta uma palavra acentuada e solicita que o candidato identifique a regra responsável pelo uso do sinal gráfico.</p>

                <p><strong>2. Comparação entre palavras:</strong></p>

                <p>O candidato deve identificar palavras que recebem acento pela mesma justificativa.</p>

                <p><strong>3. Classificação quanto à tonicidade:</strong></p>

                <p>A banca pode exigir o reconhecimento de oxítonas, paroxítonas, proparoxítonas e monossílabos tônicos.</p>

                <p><strong>4. Regras do hiato:</strong></p>

                <p>É comum a cobrança das condições em que I e U recebem acento, especialmente quando estão sozinhos na sílaba ou acompanhados de S.</p>

                <p><strong>5. Acordo Ortográfico:</strong></p>

                <p>A questão pode explorar palavras que perderam o acento, como ideia, voo, enjoo e heroico.</p>

                <p><strong>6. Acentos diferenciais:</strong></p>

                <p>A banca pode exigir a distinção entre pode e pôde, por e pôr, tem e têm, vem e vêm.</p>

                <p><strong>7. Análise de frases:</strong></p>

                <p>O candidato pode precisar identificar se o acento está empregado corretamente em um texto ou se uma substituição mantém a norma-padrão.</p>

                <p>Para obter um bom desempenho, é importante memorizar as regras, compreender as exceções e praticar a identificação da justificativa de cada acento.</p>
            `,

            example: `
                <p><strong>Exemplo de raciocínio:</strong></p>

                <p>Considere as palavras médico, café e fácil.</p>

                <ul>
                    <li>Médico: proparoxítona; todas as proparoxítonas são acentuadas.</li>
                    <li>Café: oxítona terminada em E.</li>
                    <li>Fácil: paroxítona terminada em L.</li>
                </ul>

                <p>Embora as três palavras apresentem acento gráfico, cada uma segue uma regra diferente.</p>

                <p><strong>Estratégia para a prova:</strong> identifique a sílaba tônica, classifique a palavra, observe sua terminação e aplique a regra correspondente.</p>
            `
        }

    ],

    summary: `
        <h3>Resumo geral — Acentuação gráfica</h3>

        <p>A acentuação gráfica estabelece regras para o uso dos sinais gráficos nas palavras da Língua Portuguesa. Para aplicá-las corretamente, é necessário identificar a sílaba tônica e a classificação da palavra.</p>

        <p><strong>1. Classificação das palavras:</strong></p>

        <ul>
            <li>Oxítonas: última sílaba tônica.</li>
            <li>Paroxítonas: penúltima sílaba tônica.</li>
            <li>Proparoxítonas: antepenúltima sílaba tônica.</li>
            <li>Monossílabos: palavras de uma única sílaba, que podem ser tônicas ou átonas.</li>
        </ul>

        <p><strong>2. Regras principais:</strong></p>

        <ul>
            <li>Oxítonas terminadas em A, E, O, EM e ENS são acentuadas.</li>
            <li>Oxítonas e monossílabos tônicos terminados em ditongos abertos ÉI, ÉU e ÓI recebem acento.</li>
            <li>Paroxítonas são acentuadas quando terminam em determinadas letras e grupos de letras, como L, N, R, X, PS, Ã, ÃS, ÃO, ÃOS, UM, UNS, US, I, IS, ON e ONS.</li>
            <li>Paroxítonas terminadas em ditongo oral também recebem acento.</li>
            <li>Todas as proparoxítonas são acentuadas.</li>
            <li>Monossílabos tônicos terminados em A, E e O, seguidos ou não de S, recebem acento.</li>
        </ul>

        <p><strong>3. Hiatos:</strong></p>

        <p>As letras I e U tônicas recebem acento quando formam hiato com a vogal anterior e aparecem sozinhas na sílaba ou acompanhadas de S, observadas as exceções previstas nas regras ortográficas.</p>

        <p><strong>4. Ditongos abertos:</strong></p>

        <ul>
            <li>Oxítonas: herói, papéis, chapéu.</li>
            <li>Paroxítonas: ideia, jiboia e heroico não recebem mais acento.</li>
        </ul>

        <p><strong>5. Acentos diferenciais:</strong></p>

        <ul>
            <li>Pôde e pode.</li>
            <li>Pôr e por.</li>
            <li>Têm e tem.</li>
            <li>Vêm e vem.</li>
            <li>Mantêm e mantém.</li>
        </ul>

        <p><strong>6. Alterações do Acordo Ortográfico:</strong></p>

        <ul>
            <li>Ideia, assembleia e jiboia perderam o acento.</li>
            <li>Voo, enjoo, creem, deem, leem e veem perderam o acento.</li>
            <li>Feiura e baiuca não recebem acento no I ou U.</li>
            <li>O acento diferencial de pôde e pôr foi mantido.</li>
        </ul>

        <p><strong>7. Estratégia para a FCC:</strong></p>

        <p>Identifique a sílaba tônica, classifique a palavra, observe sua terminação e verifique se existe alguma regra especial. Não basta reconhecer que a palavra possui acento: é necessário saber justificar seu emprego.</p>
    `
};

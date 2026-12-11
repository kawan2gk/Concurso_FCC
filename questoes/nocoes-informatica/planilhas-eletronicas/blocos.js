
window.QUESTION_SETS = window.QUESTION_SETS || {};

window.QUESTION_SETS['planilhas-eletronicas'] = [

  // ==========================================
  // BLOCO 1 – CONCEITOS E ESTRUTURA
  // ==========================================

  {
    id: "pe-b1-q1",
    block: 1,
    question: "Em um programa de planilhas eletrônicas, como Microsoft Excel ou Google Sheets, a interseção de uma linha com uma coluna é denominada",
    options: [
      "pasta de trabalho.",
      "célula.",
      "fórmula.",
      "guia.",
      "intervalo."
    ],
    answer: "B",
    explanation: "A célula é o espaço formado pela interseção de uma linha com uma coluna. É nela que são inseridos dados, textos, números e fórmulas."
  },
  {
    id: "pe-b1-q2",
    block: 1,
    question: "Em uma planilha, a referência C7 identifica",
    options: [
      "a célula localizada na coluna C e na linha 7.",
      "a coluna 7 e a linha C.",
      "a terceira planilha do arquivo.",
      "um intervalo entre C e 7.",
      "a fórmula armazenada na linha 7."
    ],
    answer: "A",
    explanation: "Uma referência de célula é formada pela letra da coluna seguida pelo número da linha. Portanto, C7 corresponde à coluna C e à linha 7."
  },
  {
    id: "pe-b1-q3",
    block: 1,
    question: "Considere uma planilha com dados distribuídos de A1 até D12. A expressão A1:D12 representa",
    options: [
      "uma referência a duas pastas de trabalho.",
      "uma coluna e uma linha.",
      "uma fórmula de soma automática.",
      "um intervalo retangular de células.",
      "um conjunto formado apenas pelas células A1 e D12."
    ],
    answer: "D",
    explanation: "A referência A1:D12 representa todas as células compreendidas entre A1 e D12, formando um intervalo retangular."
  },
  {
    id: "pe-b1-q4",
    block: 1,
    question: "Em uma pasta de trabalho do Excel, é possível",
    options: [
      "utilizar apenas números, sem textos.",
      "armazenar somente uma planilha.",
      "criar gráficos sem utilizar dados.",
      "armazenar várias planilhas relacionadas em um mesmo arquivo.",
      "inserir fórmulas apenas na primeira planilha."
    ],
    answer: "D",
    explanation: "Uma pasta de trabalho do Excel pode reunir várias planilhas em um mesmo arquivo, permitindo organizar informações relacionadas."
  },
  {
    id: "pe-b1-q5",
    block: 1,
    question: "Em uma planilha, as linhas são normalmente identificadas por",
    options: [
      "símbolos especiais.",
      "nomes definidos pelo usuário, exclusivamente.",
      "letras.",
      "cores.",
      "números."
    ],
    answer: "E",
    explanation: "As linhas são identificadas por números, enquanto as colunas são identificadas por letras."
  },
  {
    id: "pe-b1-q6",
    block: 1,
    question: "Ao selecionar a célula B3 e digitar o valor 25, o conteúdo será inserido",
    options: [
      "na linha B, coluna 3.",
      "na terceira coluna e segunda linha.",
      "na segunda coluna e terceira linha.",
      "na segunda planilha, célula 3.",
      "em todas as células da coluna B."
    ],
    answer: "C",
    explanation: "B representa a segunda coluna e 3 representa a terceira linha. Portanto, B3 está na segunda coluna e terceira linha."
  },
  {
    id: "pe-b1-q7",
    block: 1,
    question: "Uma planilha eletrônica é especialmente adequada para",
    options: [
      "gerenciar apenas mensagens eletrônicas.",
      "substituir integralmente um sistema operacional.",
      "realizar cálculos, organizar dados e produzir gráficos.",
      "criar apresentações de slides, exclusivamente.",
      "editar exclusivamente imagens vetoriais."
    ],
    answer: "C",
    explanation: "Planilhas eletrônicas são utilizadas principalmente para organizar dados, executar cálculos e produzir representações gráficas."
  },
  {
    id: "pe-b1-q8",
    block: 1,
    question: "No Excel, a barra de fórmulas permite, entre outras operações,",
    options: [
      "visualizar e editar o conteúdo da célula ativa.",
      "excluir automaticamente todas as planilhas.",
      "alterar o nome do sistema operacional.",
      "converter qualquer arquivo em vídeo.",
      "formatar fisicamente o monitor."
    ],
    answer: "A",
    explanation: "A barra de fórmulas apresenta o conteúdo da célula ativa e permite visualizar ou editar esse conteúdo."
  },
  {
    id: "pe-b1-q9",
    block: 1,
    question: "Em uma planilha, a célula ativa é aquela que",
    options: [
      "está protegida contra edição.",
      "foi selecionada no momento e recebe a entrada digitada.",
      "pertence sempre à primeira linha.",
      "está necessariamente vazia.",
      "contém o maior valor da tabela."
    ],
    answer: "B",
    explanation: "A célula ativa é a célula atualmente selecionada. É nela que os dados digitados serão inseridos."
  },
  {
    id: "pe-b1-q10",
    block: 1,
    question: "A principal finalidade de uma alça de preenchimento é",
    options: [
      "converter a planilha em arquivo de texto.",
      "ocultar todas as fórmulas.",
      "aplicar senha à pasta de trabalho.",
      "criar uma nova pasta no computador.",
      "copiar ou estender conteúdos e padrões para células adjacentes."
    ],
    answer: "E",
    explanation: "A alça de preenchimento permite copiar conteúdos, fórmulas e estender padrões ou sequências para células próximas."
  },

  // ==========================================
  // BLOCO 2 – FÓRMULAS, OPERADORES E REFERÊNCIAS
  // ==========================================

  {
    id: "pe-b2-q1",
    block: 2,
    question: "Em Excel configurado em português, uma fórmula normalmente deve começar pelo sinal",
    options: [
      "&",
      "@",
      "#",
      "=",
      "%"
    ],
    answer: "D",
    explanation: "As fórmulas normalmente começam com o sinal de igual (=), indicando ao programa que será realizada uma operação ou cálculo."
  },
  {
    id: "pe-b2-q2",
    block: 2,
    question: "A fórmula =A1+B1 realiza",
    options: [
      "a comparação entre A1 e B1.",
      "a multiplicação dos conteúdos de A1 e B1.",
      "a divisão de A1 por B1.",
      "a concatenação dos endereços A1 e B1.",
      "a soma dos conteúdos de A1 e B1."
    ],
    answer: "E",
    explanation: "O operador + representa adição. Assim, a fórmula soma os valores armazenados nas células A1 e B1."
  },
  {
    id: "pe-b2-q3",
    block: 2,
    question: "Em uma fórmula, o operador * representa",
    options: [
      "multiplicação.",
      "potenciação.",
      "subtração.",
      "divisão.",
      "adição."
    ],
    answer: "A",
    explanation: "O asterisco (*) é o operador utilizado para representar a multiplicação em fórmulas de planilhas."
  },
  {
    id: "pe-b2-q4",
    block: 2,
    question: "Na referência absoluta $A$1, os sinais de cifrão indicam que",
    options: [
      "somente a linha pode variar.",
      "a fórmula não pode ser recalculada.",
      "somente a coluna pode variar.",
      "a referência aponta para uma célula vazia.",
      "a coluna e a linha permanecem fixas quando a fórmula é copiada."
    ],
    answer: "E",
    explanation: "Na referência $A$1, o cifrão antes da coluna e da linha fixa os dois componentes da referência."
  },
  {
    id: "pe-b2-q5",
    block: 2,
    question: "A referência A$1 é classificada como mista porque",
    options: [
      "fixa a coluna e deixa a linha variar.",
      "não fixa nenhum dos componentes.",
      "faz referência a duas planilhas.",
      "fixa a linha e deixa a coluna variar.",
      "fixa linha e coluna."
    ],
    answer: "D",
    explanation: "Em A$1, o cifrão está antes do número da linha. Portanto, a linha 1 fica fixa, enquanto a coluna pode variar."
  },
  {
    id: "pe-b2-q6",
    block: 2,
    question: "Ao copiar a fórmula =A1+B1 da célula C1 para C2, usando referências relativas, a fórmula resultante será",
    options: [
      "=$A$1+$B$1",
      "=A1+B1",
      "=A2+B2",
      "=A1+B2",
      "=B1+C1"
    ],
    answer: "C",
    explanation: "As referências relativas são ajustadas conforme o deslocamento. Ao copiar uma linha para baixo, A1 e B1 passam a ser A2 e B2."
  },
  {
    id: "pe-b2-q7",
    block: 2,
    question: "Em uma fórmula, os parênteses são utilizados principalmente para",
    options: [
      "impedir a utilização de funções.",
      "definir a ordem de execução das operações.",
      "criar uma nova planilha.",
      "fixar referências de células.",
      "transformar números em texto automaticamente."
    ],
    answer: "B",
    explanation: "Os parênteses permitem agrupar operações e determinar a ordem em que determinadas partes da fórmula serão calculadas."
  },
  {
    id: "pe-b2-q8",
    block: 2,
    question: "A fórmula =10%*200 retorna",
    options: [
      "20",
      "2000",
      "2",
      "10",
      "100"
    ],
    answer: "A",
    explanation: "10% corresponde a 0,10. Multiplicando 0,10 por 200, obtemos 20."
  },
  {
    id: "pe-b2-q9",
    block: 2,
    question: "Qual referência mantém fixa a coluna A, mas permite que a linha varie ao copiar a fórmula?",
    options: [
      "A1",
      "$A1",
      "A$1",
      "$A$1",
      "A:A"
    ],
    answer: "B",
    explanation: "Em $A1, o cifrão fixa a coluna A, enquanto a linha permanece relativa e pode variar ao copiar a fórmula."
  },
  {
    id: "pe-b2-q10",
    block: 2,
    question: "Se A1 contém 8 e B1 contém 3, o resultado de =A1^B1 é",
    options: [
      "11",
      "24",
      "512",
      "5",
      "2,666..."
    ],
    answer: "C",
    explanation: "O operador ^ representa potenciação. Portanto, 8 elevado a 3 é igual a 8 × 8 × 8 = 512."
  },

  // ==========================================
  // BLOCO 3 – FUNÇÕES E TRATAMENTO DE DADOS
  // ==========================================

  {
    id: "pe-b3-q1",
    block: 3,
    question: "A função SOMA, em uma planilha eletrônica, é utilizada para",
    options: [
      "ordenar dados alfabeticamente.",
      "adicionar valores de células ou intervalos.",
      "calcular a média aritmética.",
      "localizar exclusivamente valores duplicados.",
      "contar células que contêm texto."
    ],
    answer: "B",
    explanation: "A função SOMA adiciona valores de células individuais ou de um intervalo selecionado."
  },
  {
    id: "pe-b3-q2",
    block: 3,
    question: "A função MÉDIA(A1:A5) calcula",
    options: [
      "o menor valor do intervalo.",
      "a quantidade de células preenchidas.",
      "a soma dos valores do intervalo.",
      "a média aritmética dos valores numéricos do intervalo.",
      "o maior valor do intervalo."
    ],
    answer: "D",
    explanation: "A função MÉDIA calcula a média aritmética dos valores numéricos existentes no intervalo indicado."
  },
  {
    id: "pe-b3-q3",
    block: 3,
    question: "Para obter o menor valor de um conjunto de células, utiliza-se a função",
    options: [
      "CONT.VALORES.",
      "SOMA.",
      "SE.",
      "MÁXIMO.",
      "MÍNIMO."
    ],
    answer: "E",
    explanation: "A função MÍNIMO retorna o menor valor numérico encontrado no conjunto ou intervalo indicado."
  },
  {
    id: "pe-b3-q4",
    block: 3,
    question: "A função CONT.NÚM é utilizada para contar",
    options: [
      "as planilhas existentes no arquivo.",
      "todas as células, inclusive vazias.",
      "as células que contêm números.",
      "somente células com fórmulas.",
      "as células que contêm texto."
    ],
    answer: "C",
    explanation: "CONT.NÚM contabiliza as células que contêm valores numéricos no intervalo selecionado."
  },
  {
    id: "pe-b3-q5",
    block: 3,
    question: "A função CONT.VALORES permite contar",
    options: [
      "somente células vazias.",
      "apenas células com datas.",
      "somente números positivos.",
      "células não vazias.",
      "somente valores repetidos."
    ],
    answer: "D",
    explanation: "CONT.VALORES conta as células que possuem algum conteúdo, não se limitando apenas aos números."
  },
  {
    id: "pe-b3-q6",
    block: 3,
    question: "A função SE permite",
    options: [
      "executar um teste lógico e retornar resultados diferentes conforme a condição seja verdadeira ou falsa.",
      "criar um gráfico de setores.",
      "proteger uma pasta de trabalho com senha.",
      "somar automaticamente todas as planilhas abertas.",
      "ordenar uma tabela em ordem crescente."
    ],
    answer: "A",
    explanation: "A função SE verifica uma condição lógica e retorna um resultado quando ela é verdadeira e outro quando é falsa."
  },
  {
    id: "pe-b3-q7",
    block: 3,
    question: "A função SOMASE é apropriada quando se deseja",
    options: [
      "contar apenas células vazias.",
      "somar todos os números de uma pasta de trabalho, sem critério.",
      "somar valores que atendam a um critério especificado.",
      "calcular a mediana de um intervalo.",
      "localizar uma imagem inserida."
    ],
    answer: "C",
    explanation: "SOMASE permite somar valores que atendam a uma condição ou critério definido pelo usuário."
  },
  {
    id: "pe-b3-q8",
    block: 3,
    question: "A função CONT.SE permite",
    options: [
      "retornar sempre o maior número.",
      "contar células que atendem a determinado critério.",
      "criar uma referência absoluta.",
      "calcular a soma de todos os valores.",
      "converter texto em data."
    ],
    answer: "B",
    explanation: "CONT.SE conta quantas células de um intervalo atendem ao critério especificado."
  },
  {
    id: "pe-b3-q9",
    block: 3,
    question: "Em versões do Excel que oferecem PROCV, essa função realiza, tradicionalmente, uma busca",
    options: [
      "exclusivamente em arquivos externos.",
      "horizontal, procurando apenas na primeira linha.",
      "em comentários e notas.",
      "apenas em células com formatação condicional.",
      "vertical, procurando um valor na primeira coluna de uma matriz."
    ],
    answer: "E",
    explanation: "PROCV significa procura vertical. Tradicionalmente, essa função procura um valor na primeira coluna de uma matriz e retorna uma informação correspondente."
  },
  {
    id: "pe-b3-q10",
    block: 3,
    question: "A função MÁXIMO(A1:A10) retorna",
    options: [
      "o maior valor numérico do intervalo.",
      "o menor valor numérico do intervalo.",
      "a soma dos valores de A1 a A10.",
      "a média dos valores do intervalo.",
      "a quantidade de células preenchidas."
    ],
    answer: "A",
    explanation: "A função MÁXIMO identifica e retorna o maior valor numérico existente no intervalo indicado."
  },

  // ==========================================
  // BLOCO 4 – FORMATAÇÃO, CLASSIFICAÇÃO,
  // FILTROS E GRÁFICOS
  // ==========================================

  {
    id: "pe-b4-q1",
    block: 4,
    question: "A formatação condicional é um recurso que permite",
    options: [
      "excluir linhas que contenham números.",
      "criar cópias de segurança automaticamente.",
      "alterar automaticamente a aparência de células conforme regras ou condições.",
      "impedir permanentemente a edição de uma planilha.",
      "transformar fórmulas em imagens."
    ],
    answer: "C",
    explanation: "A formatação condicional aplica alterações visuais às células de acordo com regras ou condições estabelecidas."
  },
  {
    id: "pe-b4-q2",
    block: 4,
    question: "Ao classificar uma coluna de nomes em ordem crescente, a sequência resultante será, em regra,",
    options: [
      "do maior número para o menor.",
      "do A para o Z.",
      "pela cor de preenchimento, obrigatoriamente.",
      "pela data de criação do arquivo.",
      "do Z para o A."
    ],
    answer: "B",
    explanation: "Na classificação alfabética crescente, os nomes são organizados em ordem de A até Z."
  },
  {
    id: "pe-b4-q3",
    block: 4,
    question: "O recurso Filtro, aplicado a uma tabela, permite",
    options: [
      "exibir apenas os registros que atendem a critérios definidos, ocultando temporariamente os demais.",
      "alterar a extensão do arquivo.",
      "converter todos os dados em fórmulas.",
      "bloquear a rolagem da planilha.",
      "apagar definitivamente os registros que não atendem aos critérios."
    ],
    answer: "A",
    explanation: "O filtro permite visualizar somente os registros que atendem aos critérios selecionados. Os demais ficam temporariamente ocultos, não necessariamente excluídos."
  },
  {
    id: "pe-b4-q4",
    block: 4,
    question: "Para comparar visualmente valores de diferentes categorias, um tipo de gráfico frequentemente adequado é o",
    options: [
      "gráfico de radar, obrigatoriamente.",
      "gráfico de colunas.",
      "gráfico de mapa, em qualquer situação.",
      "gráfico de superfície, exclusivamente.",
      "gráfico de ações."
    ],
    answer: "B",
    explanation: "O gráfico de colunas é frequentemente utilizado para comparar valores entre diferentes categorias."
  },
  {
    id: "pe-b4-q5",
    block: 4,
    question: "Um gráfico de linhas é frequentemente utilizado para representar",
    options: [
      "a estrutura hierárquica de pastas.",
      "a lista de fórmulas existentes.",
      "a relação entre arquivos e diretórios.",
      "a evolução de valores ao longo do tempo.",
      "a distribuição física das células na tela."
    ],
    answer: "D",
    explanation: "O gráfico de linhas é adequado para demonstrar tendências e acompanhar a evolução de valores ao longo do tempo."
  },
  {
    id: "pe-b4-q6",
    block: 4,
    question: "Em uma tabela de vendas, deseja-se destacar valores superiores a R$ 10.000,00. Um recurso apropriado é",
    options: [
      "congelar painéis.",
      "proteção de planilha.",
      "quebra de texto.",
      "validação de dados.",
      "formatação condicional."
    ],
    answer: "E",
    explanation: "A formatação condicional permite criar uma regra para destacar automaticamente valores superiores a R$ 10.000,00."
  },
  {
    id: "pe-b4-q7",
    block: 4,
    question: "O recurso de congelar painéis é útil para",
    options: [
      "manter determinadas linhas ou colunas visíveis durante a rolagem da planilha.",
      "impedir que a planilha seja salva.",
      "bloquear o acesso à internet.",
      "excluir automaticamente linhas vazias.",
      "transformar células em imagens."
    ],
    answer: "A",
    explanation: "Congelar painéis mantém determinadas linhas ou colunas visíveis mesmo quando o usuário percorre outras partes da planilha."
  },
  {
    id: "pe-b4-q8",
    block: 4,
    question: "Ao aplicar um filtro por município em uma tabela, é possível",
    options: [
      "somar os valores sem utilizar fórmulas.",
      "criar uma nova pasta de trabalho automaticamente.",
      "exibir somente os registros referentes ao município escolhido.",
      "alterar os dados originais de todos os municípios.",
      "remover a necessidade de cabeçalhos."
    ],
    answer: "C",
    explanation: "O filtro por município permite exibir somente os registros correspondentes ao município selecionado."
  },
  {
    id: "pe-b4-q9",
    block: 4,
    question: "A legenda de um gráfico tem a finalidade de",
    options: [
      "definir a senha do arquivo.",
      "alterar o tipo de arquivo.",
      "mostrar as fórmulas das células.",
      "ordenar os dados da tabela de origem.",
      "indicar o significado das séries de dados representadas."
    ],
    answer: "E",
    explanation: "A legenda identifica as séries de dados representadas no gráfico, ajudando o usuário a compreender o que cada elemento visual representa."
  },
  {
    id: "pe-b4-q10",
    block: 4,
    question: "Antes de criar um gráfico, é recomendável",
    options: [
      "converter a planilha em arquivo executável.",
      "excluir todos os títulos da tabela.",
      "desativar o cálculo automático.",
      "selecionar os dados que se deseja representar e verificar se estão organizados adequadamente.",
      "ocultar todas as linhas e colunas."
    ],
    answer: "D",
    explanation: "A seleção correta dos dados e sua organização adequada são etapas importantes para produzir um gráfico que represente corretamente as informações."
  },

  // ==========================================
  // BLOCO 5 – ARQUIVOS, IMPRESSÃO,
  // COLABORAÇÃO E PRODUTIVIDADE
  // ==========================================

  {
    id: "pe-b5-q1",
    block: 5,
    question: "O formato de arquivo padrão moderno de uma pasta de trabalho do Excel é",
    options: [
      ".pptx",
      ".docx",
      ".xlsx",
      ".jpg",
      ".txt"
    ],
    answer: "C",
    explanation: "O formato .xlsx é o formato padrão moderno utilizado para salvar pastas de trabalho do Microsoft Excel."
  },
  {
    id: "pe-b5-q2",
    block: 5,
    question: "O formato CSV é frequentemente utilizado para",
    options: [
      "preservar todos os recursos avançados de formatação do Excel.",
      "compactar imagens sem perda.",
      "armazenar apresentações com animações.",
      "executar macros automaticamente.",
      "armazenar dados tabulares em texto, com campos separados por delimitadores."
    ],
    answer: "E",
    explanation: "CSV é um formato de texto utilizado para armazenar dados tabulares, com campos separados por delimitadores, como vírgulas ou ponto e vírgula."
  },
  {
    id: "pe-b5-q3",
    block: 5,
    question: "No Google Sheets, a colaboração em tempo real permite que",
    options: [
      "as alterações sejam sempre impedidas de serem salvas.",
      "qualquer pessoa na internet edite todos os arquivos automaticamente.",
      "vários usuários autorizados trabalhem no mesmo arquivo, conforme as permissões concedidas.",
      "somente uma pessoa abra a planilha por vez.",
      "a planilha funcione apenas sem conexão."
    ],
    answer: "C",
    explanation: "O Google Sheets permite a colaboração simultânea de vários usuários autorizados, respeitando as permissões de acesso configuradas."
  },
  {
    id: "pe-b5-q4",
    block: 5,
    question: "Ao compartilhar uma planilha na nuvem, a permissão de visualizador normalmente permite ao usuário",
    options: [
      "apagar o arquivo original.",
      "editar fórmulas e excluir dados.",
      "alterar as permissões de todos os demais usuários.",
      "visualizar o conteúdo, sem permissão normal de edição.",
      "administrar a conta do proprietário."
    ],
    answer: "D",
    explanation: "O visualizador normalmente pode acessar e visualizar o conteúdo, mas não possui permissão para editar a planilha."
  },
  {
    id: "pe-b5-q5",
    block: 5,
    question: "A opção de definir área de impressão serve para",
    options: [
      "especificar quais partes da planilha deverão ser consideradas na impressão.",
      "classificar os dados por cor.",
      "alterar a senha da conta de e-mail.",
      "remover todas as bordas.",
      "converter fórmulas em valores aleatórios."
    ],
    answer: "A",
    explanation: "A área de impressão permite selecionar quais partes da planilha serão consideradas no processo de impressão."
  },
  {
    id: "pe-b5-q6",
    block: 5,
    question: "A orientação paisagem na configuração de página significa que o papel será impresso",
    options: [
      "sem margens.",
      "em tamanho exclusivamente A3.",
      "em duas páginas por folha, obrigatoriamente.",
      "com a altura maior que a largura.",
      "com a largura maior que a altura."
    ],
    answer: "E",
    explanation: "Na orientação paisagem, a largura da página é maior que sua altura. Na orientação retrato, a altura é maior que a largura."
  },
  {
    id: "pe-b5-q7",
    block: 5,
    question: "Ao exportar uma planilha para PDF, o objetivo mais comum é",
    options: [
      "transformar os dados em um banco de dados relacional.",
      "criar uma nova conta de armazenamento.",
      "permitir que todas as fórmulas sejam editadas diretamente no PDF como em uma planilha.",
      "facilitar a distribuição de uma versão cuja apresentação tende a ser preservada em diferentes dispositivos.",
      "executar macros no leitor de PDF."
    ],
    answer: "D",
    explanation: "A exportação para PDF facilita a distribuição e a visualização do documento, mantendo sua apresentação de forma consistente em diferentes dispositivos."
  },
  {
    id: "pe-b5-q8",
    block: 5,
    question: "O histórico de versões de um serviço de planilhas na nuvem pode permitir",
    options: [
      "converter automaticamente todas as versões em arquivos de imagem.",
      "consultar versões anteriores e, conforme o serviço e as permissões, restaurá-las.",
      "recuperar qualquer arquivo apagado de qualquer dispositivo, sem limite.",
      "impedir que qualquer alteração seja registrada.",
      "visualizar senhas de outros usuários."
    ],
    answer: "B",
    explanation: "O histórico de versões permite consultar alterações anteriores e, conforme o serviço e as permissões disponíveis, restaurar uma versão anterior."
  },
  {
    id: "pe-b5-q9",
    block: 5,
    question: "Em uma planilha compartilhada, proteger um intervalo de células é uma medida que pode",
    options: [
      "garantir que os dados nunca sejam copiados.",
      "restringir quem pode editar determinadas células ou intervalos.",
      "substituir integralmente o controle de acesso da conta.",
      "impedir que usuários autorizados visualizem a planilha.",
      "eliminar a necessidade de salvar o arquivo."
    ],
    answer: "B",
    explanation: "A proteção de intervalos permite restringir a edição de determinadas células ou conjuntos de células por usuários específicos."
  },
  {
    id: "pe-b5-q10",
    block: 5,
    question: "Ao utilizar fórmulas em uma planilha compartilhada, uma boa prática é",
    options: [
      "usar nomes claros para cabeçalhos e conferir os intervalos e referências antes de compartilhar os resultados.",
      "compartilhar o arquivo com permissão de edição pública, sempre.",
      "deixar todas as células sem identificação.",
      "ocultar os critérios utilizados nos cálculos.",
      "apagar os dados de origem após cada cálculo."
    ],
    answer: "A",
    explanation: "Cabeçalhos claros e a conferência de fórmulas, intervalos e referências ajudam a evitar erros e facilitam a compreensão dos resultados compartilhados."
  }

];

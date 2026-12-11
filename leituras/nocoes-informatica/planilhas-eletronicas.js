
window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['planilhas-eletronicas'] = {
  title: 'Planilhas eletrônicas – Excel e Google Sheets',
  intro: 'As planilhas eletrônicas são ferramentas utilizadas para organizar informações, realizar cálculos, analisar dados e produzir gráficos. Entre os programas mais conhecidos estão o Microsoft Excel e o Google Sheets.',
  sections: [
    {
      heading: '1. Conceitos e estrutura das planilhas',
      content: `
        <p>Uma <strong>planilha eletrônica</strong> é um documento organizado em linhas e colunas, utilizado para armazenar, organizar, calcular e analisar informações.</p>
        <p>O <strong>Microsoft Excel</strong> e o <strong>Google Sheets</strong> são exemplos de programas de planilhas eletrônicas. Eles permitem inserir textos, números, datas, fórmulas, funções e gráficos.</p>
        <p>A interseção entre uma linha e uma coluna recebe o nome de <strong>célula</strong>. Cada célula possui um endereço formado pela letra da coluna e pelo número da linha.</p>
        <p>Por exemplo, a referência <strong>C7</strong> indica a célula localizada na coluna C e na linha 7.</p>
        <p>Um conjunto de células é chamado de <strong>intervalo</strong>. A referência A1:D12 representa todas as células compreendidas entre A1 e D12, formando um intervalo retangular.</p>
        <p>As colunas são identificadas por letras e as linhas por números. A célula selecionada no momento é denominada <strong>célula ativa</strong>, e recebe os dados digitados pelo usuário.</p>
        <p>No Excel, um arquivo que pode conter várias planilhas é chamado de <strong>pasta de trabalho</strong>. Portanto, uma pasta de trabalho pode reunir diferentes planilhas relacionadas em um mesmo arquivo.</p>
        <p>A <strong>barra de fórmulas</strong> permite visualizar e editar o conteúdo da célula ativa. Já a <strong>alça de preenchimento</strong> permite copiar conteúdos ou estender padrões para células adjacentes, como sequências numéricas e fórmulas.</p>
      `,
      example: 'Se uma informação está na célula B3, ela se encontra na segunda coluna e na terceira linha. O intervalo A1:C5 contém as células das colunas A, B e C, entre as linhas 1 e 5.'
    },
    {
      heading: '2. Fórmulas, operadores e referências',
      content: `
        <p>As fórmulas permitem realizar cálculos automaticamente. Em geral, uma fórmula no Excel e no Google Sheets começa pelo sinal de igual (<strong>=</strong>).</p>
        <p>Os operadores aritméticos mais utilizados são:</p>
        <ul>
          <li><strong>+</strong> adição;</li>
          <li><strong>-</strong> subtração;</li>
          <li><strong>*</strong> multiplicação;</li>
          <li><strong>/</strong> divisão;</li>
          <li><strong>^</strong> potenciação;</li>
          <li><strong>%</strong> porcentagem.</li>
        </ul>
        <p>Os parênteses podem ser utilizados para determinar a ordem de execução das operações. A fórmula <strong>=A1+B1</strong>, por exemplo, soma os conteúdos das células A1 e B1.</p>
        <p>As referências de células podem ser relativas, absolutas ou mistas:</p>
        <ul>
          <li><strong>Relativa (A1):</strong> a coluna e a linha podem mudar quando a fórmula é copiada.</li>
          <li><strong>Absoluta ($A$1):</strong> a coluna e a linha permanecem fixas.</li>
          <li><strong>Mista (A$1):</strong> a linha fica fixa e a coluna pode variar.</li>
          <li><strong>Mista ($A1):</strong> a coluna fica fixa e a linha pode variar.</li>
        </ul>
        <p>Ao copiar uma fórmula com referências relativas para outra posição, as referências são ajustadas de acordo com o deslocamento. As referências absolutas permanecem fixas.</p>
      `,
      example: 'Se C1 contém =A1+B1 e a fórmula for copiada para C2, o resultado será =A2+B2. Já a referência $A$1 continuará apontando para a mesma célula quando copiada.'
    },
    {
      heading: '3. Funções e tratamento de dados',
      content: `
        <p>As <strong>funções</strong> são fórmulas predefinidas que facilitam a realização de cálculos e a análise de informações.</p>
        <p>Entre as funções mais importantes estão:</p>
        <ul>
          <li><strong>SOMA:</strong> adiciona valores de células ou intervalos.</li>
          <li><strong>MÉDIA:</strong> calcula a média aritmética dos valores numéricos.</li>
          <li><strong>MÍNIMO:</strong> retorna o menor valor numérico.</li>
          <li><strong>MÁXIMO:</strong> retorna o maior valor numérico.</li>
          <li><strong>CONT.NÚM:</strong> conta células que contêm números.</li>
          <li><strong>CONT.VALORES:</strong> conta células não vazias.</li>
          <li><strong>SE:</strong> realiza um teste lógico e retorna resultados diferentes conforme a condição seja verdadeira ou falsa.</li>
          <li><strong>SOMASE:</strong> soma valores que atendem a um critério especificado.</li>
          <li><strong>CONT.SE:</strong> conta células que atendem a determinado critério.</li>
          <li><strong>PROCV:</strong> realiza uma busca vertical, procurando um valor na primeira coluna de uma matriz.</li>
        </ul>
        <p>As funções podem trabalhar com uma célula isolada ou com um intervalo. A indicação A1:A10, por exemplo, representa as células da coluna A entre as linhas 1 e 10.</p>
      `,
      example: 'A função =SOMA(A1:A5) adiciona os valores do intervalo. A função =MÉDIA(A1:A5) calcula a média dos números. A função =MÁXIMO(A1:A10) retorna o maior valor do intervalo.'
    },
    {
      heading: '4. Formatação, classificação e filtros',
      content: `
        <p>A formatação modifica a aparência das células e facilita a leitura das informações. É possível alterar fontes, cores, bordas, alinhamento, formatos numéricos e outras características.</p>
        <p>A <strong>formatação condicional</strong> altera automaticamente a aparência de células conforme regras ou condições estabelecidas. Pode ser utilizada, por exemplo, para destacar valores superiores a determinado limite.</p>
        <p>A <strong>classificação</strong> organiza os dados de acordo com uma ordem. Em uma lista de nomes, a ordem crescente normalmente corresponde à sequência alfabética de A a Z. Também é possível classificar números e datas.</p>
        <p>O recurso <strong>Filtro</strong> permite exibir somente os registros que atendem a critérios definidos. Os demais registros ficam temporariamente ocultos, sem serem necessariamente excluídos da planilha.</p>
        <p>O recurso <strong>Congelar painéis</strong> mantém determinadas linhas ou colunas visíveis durante a rolagem da planilha. É útil em tabelas extensas, nas quais os cabeçalhos precisam permanecer visíveis.</p>
      `,
      example: 'Em uma tabela de municípios, um filtro pode exibir somente os registros de São Luís. A formatação condicional pode destacar automaticamente valores superiores a R$ 10.000,00.'
    },
    {
      heading: '5. Gráficos e representação de dados',
      content: `
        <p>Os gráficos permitem representar visualmente os dados de uma planilha, facilitando a comparação e a interpretação das informações.</p>
        <p>Alguns tipos comuns de gráficos são:</p>
        <ul>
          <li><strong>Colunas:</strong> frequentemente utilizados para comparar valores de diferentes categorias.</li>
          <li><strong>Linhas:</strong> frequentemente utilizados para demonstrar a evolução de valores ao longo do tempo.</li>
          <li><strong>Setores:</strong> podem representar partes de um todo.</li>
        </ul>
        <p>A <strong>legenda</strong> indica o significado das séries de dados representadas no gráfico.</p>
        <p>Antes de criar um gráfico, recomenda-se selecionar os dados que serão representados e verificar se estão organizados adequadamente.</p>
      `,
      example: 'Para comparar as vendas de diferentes departamentos, um gráfico de colunas pode ser adequado. Para acompanhar a evolução das vendas ao longo dos meses, um gráfico de linhas pode facilitar a análise.'
    },
    {
      heading: '6. Arquivos e formatos',
      content: `
        <p>As planilhas podem ser salvas em diferentes formatos, de acordo com a finalidade do arquivo.</p>
        <ul>
          <li><strong>.xlsx:</strong> formato padrão moderno de pasta de trabalho do Microsoft Excel.</li>
          <li><strong>.csv:</strong> formato de texto frequentemente utilizado para armazenar dados tabulares, com campos separados por delimitadores.</li>
          <li><strong>.pdf:</strong> formato utilizado para distribuir documentos cuja apresentação tende a ser preservada em diferentes dispositivos.</li>
        </ul>
        <p>O formato CSV é útil para intercâmbio de dados entre sistemas, mas não preserva todos os recursos avançados de formatação de uma pasta de trabalho do Excel.</p>
        <p>Exportar uma planilha para PDF facilita sua distribuição e visualização. Entretanto, o PDF não funciona como uma planilha editável com fórmulas e células da mesma maneira que o arquivo original.</p>
      `,
      example: 'Uma planilha de controle financeiro pode ser salva em .xlsx para continuar sendo editada e exportada para PDF para ser compartilhada em uma versão de leitura.'
    },
    {
      heading: '7. Impressão e configuração de página',
      content: `
        <p>As planilhas permitem configurar a impressão para que os dados sejam apresentados adequadamente no papel.</p>
        <p>A opção <strong>Área de impressão</strong> permite especificar quais partes da planilha deverão ser consideradas na impressão.</p>
        <p>A orientação da página pode ser:</p>
        <ul>
          <li><strong>Retrato:</strong> a altura do papel é maior que a largura.</li>
          <li><strong>Paisagem:</strong> a largura do papel é maior que a altura.</li>
        </ul>
        <p>Também podem ser ajustados margens, tamanho do papel, escala e quebras de página. A visualização de impressão permite conferir como o conteúdo será distribuído antes de imprimir.</p>
      `,
      example: 'Uma tabela com muitas colunas pode ficar melhor na orientação paisagem, pois a largura da página será maior que a altura.'
    },
    {
      heading: '8. Colaboração, compartilhamento e produtividade',
      content: `
        <p>O Google Sheets permite que vários usuários autorizados trabalhem no mesmo arquivo, de acordo com as permissões concedidas pelo proprietário.</p>
        <p>As permissões de compartilhamento podem incluir:</p>
        <ul>
          <li><strong>Visualizador:</strong> normalmente permite visualizar o conteúdo, sem permissão de edição.</li>
          <li><strong>Comentador:</strong> permite visualizar e inserir comentários, conforme as configurações do serviço.</li>
          <li><strong>Editor:</strong> permite realizar alterações no conteúdo, conforme as permissões concedidas.</li>
        </ul>
        <p>O <strong>histórico de versões</strong> pode permitir consultar versões anteriores e, conforme o serviço e as permissões, restaurá-las.</p>
        <p>A proteção de intervalos permite restringir quem pode editar determinadas células ou conjuntos de células. Ela não substitui o controle de acesso da conta.</p>
        <p>Ao compartilhar uma planilha, é importante conferir as permissões, utilizar cabeçalhos claros e verificar fórmulas, intervalos e referências antes de divulgar os resultados.</p>
      `,
      example: 'Em uma planilha compartilhada de controle de despesas, algumas pessoas podem receber permissão de visualização, enquanto os responsáveis pelo preenchimento recebem permissão de edição.'
    }
  ],
  summary: [
    'A interseção entre uma linha e uma coluna é chamada de célula.',
    'As colunas são identificadas por letras e as linhas por números.',
    'Uma pasta de trabalho pode conter várias planilhas.',
    'Um intervalo é um conjunto de células.',
    'A célula ativa é aquela selecionada no momento.',
    'A barra de fórmulas permite visualizar e editar o conteúdo da célula ativa.',
    'A alça de preenchimento copia conteúdos e estende padrões.',
    'As fórmulas normalmente começam pelo sinal de igual (=).',
    'O operador * representa multiplicação e o operador ^ representa potenciação.',
    'A referência $A$1 é absoluta.',
    'A referência A$1 fixa a linha e permite variar a coluna.',
    'A referência $A1 fixa a coluna e permite variar a linha.',
    'SOMA adiciona valores e MÉDIA calcula a média aritmética.',
    'MÍNIMO retorna o menor valor e MÁXIMO retorna o maior.',
    'CONT.NÚM conta células numéricas e CONT.VALORES conta células não vazias.',
    'SE realiza um teste lógico.',
    'SOMASE soma valores conforme um critério e CONT.SE conta células conforme um critério.',
    'PROCV realiza tradicionalmente uma busca vertical.',
    'A formatação condicional modifica a aparência conforme regras.',
    'Filtros exibem registros que atendem a critérios, ocultando temporariamente os demais.',
    'Congelar painéis mantém linhas ou colunas visíveis durante a rolagem.',
    'Gráficos de colunas ajudam a comparar categorias e gráficos de linhas mostram evoluções.',
    'O formato .xlsx é o formato padrão moderno de pasta de trabalho do Excel.',
    'CSV armazena dados tabulares em texto, separados por delimitadores.',
    'A orientação paisagem possui largura maior que a altura.',
    'O histórico de versões pode permitir consultar e restaurar versões anteriores.',
    'A permissão de visualizador normalmente não permite editar a planilha.'
  ]
};

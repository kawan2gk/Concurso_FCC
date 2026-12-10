
window.QUESTION_SETS = window.QUESTION_SETS || {};

window.QUESTION_SETS['gerenciamento-arquivos-pastas'] = [

    // =====================================================
    // BLOCO 1 – CONCEITOS FUNDAMENTAIS
    // =====================================================

    {
        id: 'gaf-b1-q01',
        block: 1,
        question: 'Um arquivo é:',
        options: [
            'Uma pasta obrigatória do sistema.',
            'Uma conexão de rede.',
            'Um tipo de memória RAM.',
            'Um conjunto de dados armazenado e identificado por um nome.',
            'Um componente físico do computador.'
        ],
        answer: 'D',
        explanation: 'Arquivo é um conjunto de dados armazenado em um dispositivo e identificado por um nome.'
    },
    {
        id: 'gaf-b1-q02',
        block: 1,
        question: 'Uma pasta serve principalmente para:',
        options: [
            'Impedir a cópia de arquivos.',
            'Organizar arquivos e outras pastas.',
            'Executar programas automaticamente.',
            'Substituir o disco rígido.',
            'Converter documentos.'
        ],
        answer: 'B',
        explanation: 'As pastas permitem organizar arquivos e outras pastas, chamadas subpastas.'
    },
    {
        id: 'gaf-b1-q03',
        block: 1,
        question: 'A extensão de um arquivo geralmente indica:',
        options: [
            'A pasta em que está salvo.',
            'A quantidade de usuários.',
            'Sua senha.',
            'Seu proprietário.',
            'Seu tipo ou formato.'
        ],
        answer: 'E',
        explanation: 'A extensão, como .pdf, .docx ou .jpg, geralmente identifica o tipo ou formato do arquivo.'
    },
    {
        id: 'gaf-b1-q04',
        block: 1,
        question: 'Qual é um exemplo de caminho válido no Windows?',
        options: [
            'relatorio.docx::C:',
            'Ana>Documentos>relatorio',
            'C:\\Users\\Ana\\Documentos\\relatorio.docx',
            'C|Users|Ana|relatorio',
            'C:Users/Ana?relatorio'
        ],
        answer: 'C',
        explanation: 'Um caminho válido no Windows pode indicar a unidade, as pastas e o nome do arquivo, utilizando barras invertidas.'
    },
    {
        id: 'gaf-b1-q05',
        block: 1,
        question: 'Uma subpasta é:',
        options: [
            'Uma pasta localizada dentro de outra pasta.',
            'Um arquivo compactado.',
            'Um atalho para a Lixeira.',
            'Uma unidade externa.',
            'Uma cópia temporária.'
        ],
        answer: 'A',
        explanation: 'Subpasta é uma pasta criada dentro de outra pasta, formando uma estrutura hierárquica.'
    },
    {
        id: 'gaf-b1-q06',
        block: 1,
        question: 'Qual caractere é reservado e não pode ser usado normalmente em nomes de arquivos do Windows?',
        options: [
            'O espaço.',
            'O hífen (-).',
            'A barra invertida (\\).',
            'O sublinhado (_).',
            'Os algarismos.'
        ],
        answer: 'C',
        explanation: 'A barra invertida é um dos caracteres reservados no Windows, pois é utilizada para separar elementos de caminhos.'
    },
    {
        id: 'gaf-b1-q07',
        block: 1,
        question: 'Alterar apenas a extensão de um arquivo:',
        options: [
            'Aumenta sua qualidade.',
            'Não garante a conversão de seu conteúdo para outro formato.',
            'Cria uma cópia de segurança.',
            'Converte automaticamente o conteúdo.',
            'Remove todos os metadados.'
        ],
        answer: 'B',
        explanation: 'Modificar o nome da extensão não realiza necessariamente a conversão do conteúdo interno do arquivo.'
    },
    {
        id: 'gaf-b1-q08',
        block: 1,
        question: 'Um atalho no Windows é:',
        options: [
            'Uma referência para acessar rapidamente um arquivo, pasta ou programa.',
            'Uma instalação duplicada.',
            'Uma cópia integral obrigatória.',
            'Um arquivo compactado.',
            'Uma pasta oculta.'
        ],
        answer: 'A',
        explanation: 'O atalho funciona como uma referência para facilitar o acesso ao item original, sem representar uma cópia integral dele.'
    },
    {
        id: 'gaf-b1-q09',
        block: 1,
        question: 'A estrutura hierárquica de pastas permite:',
        options: [
            'Executar arquivos sem aplicativos.',
            'Armazenar dados sem identificação.',
            'Eliminar a necessidade de nomes.',
            'Organizar dados em níveis de pastas e subpastas.',
            'Impedir arquivos repetidos em locais diferentes.'
        ],
        answer: 'D',
        explanation: 'A estrutura hierárquica permite organizar informações em diferentes níveis de pastas e subpastas.'
    },
    {
        id: 'gaf-b1-q10',
        block: 1,
        question: 'É correto afirmar que:',
        options: [
            'Todo arquivo deve ter oito caracteres.',
            'Nomes não podem conter números.',
            'A extensão é sempre obrigatória.',
            'O nome deve repetir o da pasta.',
            'Arquivos com o mesmo nome podem existir em pastas diferentes.'
        ],
        answer: 'E',
        explanation: 'Arquivos podem ter nomes iguais desde que estejam em locais diferentes do sistema de pastas.'
    },

    // =====================================================
    // BLOCO 2 – OPERAÇÕES COM ARQUIVOS E PASTAS
    // =====================================================

    {
        id: 'gaf-b2-q01',
        block: 2,
        question: 'O comando Renomear permite:',
        options: [
            'Criar cópia em outra pasta.',
            'Alterar o nome de um arquivo ou pasta.',
            'Compactar o item.',
            'Editar seu conteúdo automaticamente.',
            'Mover para outro disco.'
        ],
        answer: 'B',
        explanation: 'Renomear significa modificar o nome de um arquivo ou pasta, sem necessariamente alterar seu conteúdo.'
    },
    {
        id: 'gaf-b2-q02',
        block: 2,
        question: 'Ao copiar um arquivo:',
        options: [
            'O item vira atalho obrigatoriamente.',
            'A origem é formatada.',
            'Uma cópia é criada no destino e o original permanece na origem.',
            'O arquivo é convertido.',
            'O original é sempre apagado.'
        ],
        answer: 'C',
        explanation: 'A cópia cria outro exemplar no destino, enquanto o arquivo original permanece no local de origem.'
    },
    {
        id: 'gaf-b2-q03',
        block: 2,
        question: 'Mover um arquivo significa:',
        options: [
            'Transferi-lo para outro local, retirando-o do local de origem.',
            'Alterar apenas sua extensão.',
            'Compactar seu conteúdo.',
            'Criar uma cópia e manter sempre o original.',
            'Enviá-lo à Lixeira.'
        ],
        answer: 'A',
        explanation: 'Mover significa transferir o arquivo para outro local, retirando-o de sua localização anterior.'
    },
    {
        id: 'gaf-b2-q04',
        block: 2,
        question: 'Ctrl+C normalmente executa:',
        options: [
            'Renomear.',
            'Copiar o item selecionado.',
            'Excluir definitivamente.',
            'Recortar.',
            'Colar.'
        ],
        answer: 'B',
        explanation: 'Ctrl + C é o atalho utilizado para copiar o item selecionado.'
    },
    {
        id: 'gaf-b2-q05',
        block: 2,
        question: 'Ctrl+V normalmente executa:',
        options: [
            'Recortar.',
            'Abrir propriedades.',
            'Desfazer.',
            'Colar o conteúdo da Área de Transferência.',
            'Copiar.'
        ],
        answer: 'D',
        explanation: 'Ctrl + V cola o conteúdo que foi colocado na Área de Transferência.'
    },
    {
        id: 'gaf-b2-q06',
        block: 2,
        question: 'Ctrl+X normalmente executa:',
        options: [
            'Recortar o item para movê-lo posteriormente.',
            'Criar uma cópia.',
            'Renomear.',
            'Excluir definitivamente.',
            'Abrir o arquivo.'
        ],
        answer: 'A',
        explanation: 'Ctrl + X recorta o item selecionado, permitindo transferi-lo para outro local com Ctrl + V.'
    },
    {
        id: 'gaf-b2-q07',
        block: 2,
        question: 'No Explorador de Arquivos, F2 é usado para:',
        options: [
            'Atualizar a janela.',
            'Criar pasta.',
            'Exibir propriedades.',
            'Abrir a Lixeira.',
            'Renomear o item selecionado.'
        ],
        answer: 'E',
        explanation: 'A tecla F2 é utilizada para renomear o arquivo ou a pasta selecionada.'
    },
    {
        id: 'gaf-b2-q08',
        block: 2,
        question: 'O atalho para criar uma nova pasta no Explorador é:',
        options: [
            'Alt+F4.',
            'Ctrl+P.',
            'Ctrl+Alt+Delete.',
            'Shift+Esc.',
            'Ctrl+Shift+N.'
        ],
        answer: 'E',
        explanation: 'Ctrl + Shift + N é o atalho utilizado para criar uma nova pasta no Explorador de Arquivos.'
    },
    {
        id: 'gaf-b2-q09',
        block: 2,
        question: 'Ao excluir um arquivo local comum, em regra:',
        options: [
            'Perde apenas a extensão.',
            'Vira um arquivo oculto.',
            'Desinstala o aplicativo associado.',
            'Ele é enviado à Lixeira, quando aplicável.',
            'É sempre apagado irrecuperavelmente.'
        ],
        answer: 'D',
        explanation: 'Em situações comuns, a exclusão de um arquivo local pode enviá-lo à Lixeira, permitindo sua restauração.'
    },
    {
        id: 'gaf-b2-q10',
        block: 2,
        question: 'Shift+Delete no Windows normalmente:',
        options: [
            'Restaura item excluído.',
            'Cria atalho.',
            'Exclui o item sem enviá-lo à Lixeira.',
            'Abre propriedades.',
            'Copia para Documentos.'
        ],
        answer: 'C',
        explanation: 'Shift + Delete normalmente exclui o item sem enviá-lo à Lixeira.'
    },

    // =====================================================
    // BLOCO 3 – EXPLORADOR DE ARQUIVOS E NAVEGAÇÃO
    // =====================================================

    {
        id: 'gaf-b3-q01',
        block: 3,
        question: 'O Explorador de Arquivos permite:',
        options: [
            'Criar contas de usuário.',
            'Atualizar todos os aplicativos.',
            'Navegar e gerenciar unidades, pastas e arquivos.',
            'Monitorar somente memória RAM.',
            'Editar apenas planilhas.'
        ],
        answer: 'C',
        explanation: 'O Explorador de Arquivos é a ferramenta do Windows utilizada para navegar e gerenciar arquivos, pastas e unidades.'
    },
    {
        id: 'gaf-b3-q02',
        block: 3,
        question: 'A barra de endereço mostra:',
        options: [
            'As senhas da rede.',
            'O caminho do local atualmente aberto.',
            'A resolução do monitor.',
            'O histórico da internet.',
            'Somente o tamanho dos arquivos.'
        ],
        answer: 'B',
        explanation: 'A barra de endereço apresenta o caminho do local que está aberto no Explorador de Arquivos.'
    },
    {
        id: 'gaf-b3-q03',
        block: 3,
        question: 'O painel de navegação facilita:',
        options: [
            'Executar antivírus.',
            'Converter formatos.',
            'Ver apenas arquivos ocultos.',
            'Editar documentos sem abri-los.',
            'Acessar locais como Acesso rápido, Este Computador e unidades.'
        ],
        answer: 'E',
        explanation: 'O painel de navegação facilita o acesso a locais e unidades disponíveis no computador.'
    },
    {
        id: 'gaf-b3-q04',
        block: 3,
        question: 'A visualização Detalhes pode apresentar:',
        options: [
            'Senhas de usuários.',
            'Nome, data de modificação, tipo e tamanho.',
            'Apenas o texto interno.',
            'Somente extensões.',
            'Somente miniaturas grandes.'
        ],
        answer: 'B',
        explanation: 'O modo Detalhes pode apresentar informações como nome, data de modificação, tipo e tamanho dos arquivos.'
    },
    {
        id: 'gaf-b3-q05',
        block: 3,
        question: 'Classificar por Data de modificação permite:',
        options: [
            'Alterar a data real dos arquivos.',
            'Bloquear movimentação.',
            'Converter documentos.',
            'Ordenar itens conforme a data em que foram modificados.',
            'Excluir arquivos antigos.'
        ],
        answer: 'D',
        explanation: 'Essa classificação organiza os arquivos conforme a data de modificação, sem alterar a data registrada.'
    },
    {
        id: 'gaf-b3-q06',
        block: 3,
        question: 'A caixa de pesquisa do Explorador pode:',
        options: [
            'Localizar arquivos e pastas por termos ou critérios.',
            'Pesquisar apenas aplicativos em execução.',
            'Renomear todos os resultados.',
            'Pesquisar somente na web.',
            'Recuperar qualquer arquivo apagado definitivamente.'
        ],
        answer: 'A',
        explanation: 'A caixa de pesquisa permite localizar arquivos e pastas utilizando termos ou critérios de pesquisa.'
    },
    {
        id: 'gaf-b3-q07',
        block: 3,
        question: 'Este Computador apresenta, entre outros elementos:',
        options: [
            'Dispositivos Bluetooth apenas.',
            'Mensagens de e-mail.',
            'Unidades de armazenamento e locais do computador.',
            'Somente programas abertos.',
            'Arquivos públicos da internet.'
        ],
        answer: 'C',
        explanation: 'Este Computador apresenta unidades de armazenamento e outros locais disponíveis no computador.'
    },
    {
        id: 'gaf-b3-q08',
        block: 3,
        question: 'Abrir uma pasta em nova janela significa:',
        options: [
            'Exibir seu conteúdo em outra janela do Explorador.',
            'Compartilhar publicamente seu conteúdo.',
            'Compactar a pasta.',
            'Duplicar a pasta automaticamente.',
            'Mover os arquivos para a área de trabalho.'
        ],
        answer: 'A',
        explanation: 'Abrir em nova janela exibe o conteúdo da pasta em outra janela do Explorador de Arquivos.'
    },
    {
        id: 'gaf-b3-q09',
        block: 3,
        question: 'A exibição das extensões de arquivos conhecidos:',
        options: [
            'Altera o formato interno.',
            'Converte extensões em ícones.',
            'É impossível nas versões atuais.',
            'Pode ser habilitada nas opções de exibição do Explorador.',
            'Apaga extensões.'
        ],
        answer: 'D',
        explanation: 'O Windows permite configurar a exibição das extensões dos arquivos conhecidos nas opções de exibição.'
    },
    {
        id: 'gaf-b3-q10',
        block: 3,
        question: 'Arquivos ocultos no Windows:',
        options: [
            'Não podem ser acessados.',
            'São sempre maliciosos.',
            'São sempre temporários da internet.',
            'Não ocupam espaço.',
            'Continuam armazenados e podem ser exibidos por configuração.'
        ],
        answer: 'E',
        explanation: 'Arquivos ocultos continuam armazenados e podem ser visualizados quando a exibição de itens ocultos é habilitada.'
    },

    // =====================================================
    // BLOCO 4 – LIXEIRA, PROPRIEDADES E PERMISSÕES
    // =====================================================

    {
        id: 'gaf-b4-q01',
        block: 4,
        question: 'A Lixeira serve para:',
        options: [
            'Armazenar temporariamente itens excluídos, permitindo restauração.',
            'Guardar backup de todos os arquivos.',
            'Impedir exclusões.',
            'Armazenar apenas compactados.',
            'Substituir o backup.'
        ],
        answer: 'A',
        explanation: 'A Lixeira armazena temporariamente itens excluídos, permitindo que sejam restaurados quando aplicável.'
    },
    {
        id: 'gaf-b4-q02',
        block: 4,
        question: 'Restaurar um arquivo pela Lixeira normalmente:',
        options: [
            'Move para unidade externa.',
            'Muda nome e extensão.',
            'Devolve o item ao local de onde foi excluído.',
            'Envia-o a Downloads.',
            'Transforma em atalho.'
        ],
        answer: 'C',
        explanation: 'Ao restaurar um item pela Lixeira, normalmente ele retorna à sua localização original.'
    },
    {
        id: 'gaf-b4-q03',
        block: 4,
        question: 'Esvaziar a Lixeira significa:',
        options: [
            'Criar ponto de restauração.',
            'Compactar os itens.',
            'Remover os itens nela armazenados.',
            'Restaurar os arquivos.',
            'Transferir para Documentos.'
        ],
        answer: 'C',
        explanation: 'Esvaziar a Lixeira remove os itens que estão armazenados nela.'
    },
    {
        id: 'gaf-b4-q04',
        block: 4,
        question: 'Propriedades de um arquivo podem exibir:',
        options: [
            'Senha da conta.',
            'Tipo, localização, tamanho e datas.',
            'Licença do sistema operacional.',
            'Histórico de navegação completo.',
            'Todos os arquivos já excluídos.'
        ],
        answer: 'B',
        explanation: 'As propriedades podem apresentar informações como tipo, localização, tamanho e datas do arquivo.'
    },
    {
        id: 'gaf-b4-q05',
        block: 4,
        question: 'O atributo Somente leitura indica que:',
        options: [
            'Não pode ser aberto.',
            'Será excluído ao fechar.',
            'Não pode ser copiado.',
            'O arquivo está marcado para restringir alterações por meios comuns.',
            'É criptografado obrigatoriamente.'
        ],
        answer: 'D',
        explanation: 'O atributo Somente leitura indica uma marcação que busca restringir alterações no arquivo por meios comuns.'
    },
    {
        id: 'gaf-b4-q06',
        block: 4,
        question: 'Permissões de arquivos e pastas controlam:',
        options: [
            'A capacidade física do disco.',
            'Quais usuários podem ler, modificar ou executar itens.',
            'O formato de documentos.',
            'A autenticação do sistema.',
            'A proteção antivírus.'
        ],
        answer: 'B',
        explanation: 'As permissões determinam quais usuários podem acessar os itens e quais operações podem realizar.'
    },
    {
        id: 'gaf-b4-q07',
        block: 4,
        question: 'Uma permissão de leitura normalmente permite:',
        options: [
            'Visualizar o conteúdo sem necessariamente alterá-lo.',
            'Modificar qualquer dado.',
            'Excluir e alterar permissões.',
            'Formatar a unidade.',
            'Instalar programas.'
        ],
        answer: 'A',
        explanation: 'A permissão de leitura permite visualizar o conteúdo, mas não concede necessariamente autorização para modificá-lo.'
    },
    {
        id: 'gaf-b4-q08',
        block: 4,
        question: 'Permissão de gravação ou modificação está ligada a:',
        options: [
            'Acessar internet sem senha.',
            'Desligar remotamente.',
            'Alterar obrigatoriamente a extensão.',
            'Apenas visualizar.',
            'Alterar ou gravar dados conforme as permissões concedidas.'
        ],
        answer: 'E',
        explanation: 'As permissões de gravação ou modificação permitem alterar ou gravar dados de acordo com os direitos concedidos.'
    },
    {
        id: 'gaf-b4-q09',
        block: 4,
        question: 'Um arquivo oculto:',
        options: [
            'É apagado automaticamente.',
            'É sempre protegido por senha.',
            'Vai para a Lixeira.',
            'Não pode ser pesquisado.',
            'Pode não aparecer na visualização padrão, mas continua armazenado.'
        ],
        answer: 'E',
        explanation: 'Um arquivo oculto continua armazenado, mas pode não aparecer na visualização padrão do Explorador.'
    },
    {
        id: 'gaf-b4-q10',
        block: 4,
        question: 'A compactação de arquivos pode:',
        options: [
            'Aumentar resolução de imagens.',
            'Impedir compartilhamento.',
            'Converter documentos em executáveis.',
            'Reduzir espaço ocupado ou reunir itens em um pacote.',
            'Garantir eliminação de vírus.'
        ],
        answer: 'D',
        explanation: 'A compactação pode reduzir o espaço ocupado pelos dados ou reunir vários arquivos em um único pacote.'
    },

    // =====================================================
    // BLOCO 5 – COMPACTAÇÃO, COMPARTILHAMENTO E BOAS PRÁTICAS
    // =====================================================

    {
        id: 'gaf-b5-q01',
        block: 5,
        question: 'Um arquivo .zip normalmente é:',
        options: [
            'Uma imagem de disco inicializável obrigatória.',
            'Um executável exclusivo.',
            'Um arquivo compactado que pode conter arquivos e pastas.',
            'Um arquivo de áudio.',
            'Um texto sem formatação.'
        ],
        answer: 'C',
        explanation: 'O formato ZIP é utilizado para compactar e reunir arquivos e pastas em um único pacote.'
    },
    {
        id: 'gaf-b5-q02',
        block: 5,
        question: 'Extrair um arquivo compactado consiste em:',
        options: [
            'Converter tudo em PDF.',
            'Descompactar seu conteúdo para disponibilizar os itens.',
            'Excluir originais automaticamente.',
            'Enviar para a nuvem.',
            'Criar senha para cada arquivo.'
        ],
        answer: 'B',
        explanation: 'Extrair significa descompactar o arquivo para disponibilizar seu conteúdo.'
    },
    {
        id: 'gaf-b5-q03',
        block: 5,
        question: 'Uma vantagem de compactar vários arquivos é:',
        options: [
            'Eliminar a necessidade de backup.',
            'Impedir alterações.',
            'Facilitar o armazenamento e o compartilhamento conjunto.',
            'Impedir abertura pelos destinatários.',
            'Uniformizar todos os formatos.'
        ],
        answer: 'C',
        explanation: 'A compactação facilita o armazenamento e o compartilhamento de vários arquivos reunidos em um pacote.'
    },
    {
        id: 'gaf-b5-q04',
        block: 5,
        question: 'Ao compartilhar uma pasta em rede, deve-se:',
        options: [
            'Configurar quem pode acessar e quais ações pode realizar.',
            'Conceder acesso total a todos.',
            'Publicar credenciais.',
            'Desativar todas as senhas.',
            'Remover permissões de usuários autorizados.'
        ],
        answer: 'A',
        explanation: 'O compartilhamento deve ser configurado de acordo com os usuários autorizados e as ações que poderão realizar.'
    },
    {
        id: 'gaf-b5-q05',
        block: 5,
        question: 'Armazenamento em nuvem permite:',
        options: [
            'Acesso sempre sem internet.',
            'Acesso apenas no computador de origem.',
            'Garantia absoluta contra perdas.',
            'Substituir todos os dispositivos físicos.',
            'Guardar e acessar arquivos por serviços conectados à internet.'
        ],
        answer: 'E',
        explanation: 'O armazenamento em nuvem permite guardar e acessar arquivos por meio de serviços conectados à internet.'
    },
    {
        id: 'gaf-b5-q06',
        block: 5,
        question: 'A sincronização entre dispositivos busca:',
        options: [
            'Manter versões correspondentes dos arquivos em locais sincronizados.',
            'Apagar versões locais a cada alteração.',
            'Impedir acesso simultâneo.',
            'Transformar documentos em temporários.',
            'Desativar histórico obrigatoriamente.'
        ],
        answer: 'A',
        explanation: 'A sincronização busca manter versões correspondentes dos arquivos nos dispositivos e locais sincronizados.'
    },
    {
        id: 'gaf-b5-q07',
        block: 5,
        question: 'Uma boa prática de organização digital é:',
        options: [
            'Trocar extensões sem conversão.',
            'Adotar nomes claros e estrutura de pastas coerente.',
            'Salvar tudo em uma pasta sem critério.',
            'Usar nomes aleatórios.',
            'Manter cópias sem versão.'
        ],
        answer: 'B',
        explanation: 'Nomes claros e uma estrutura coerente de pastas facilitam a localização e a organização dos arquivos.'
    },
    {
        id: 'gaf-b5-q08',
        block: 5,
        question: 'Para proteger arquivos importantes, recomenda-se:',
        options: [
            'Fazer backup após corrupção.',
            'Guardar única cópia no mesmo disco.',
            'Excluir cópias sem conferir novas.',
            'Manter cópias em local separado e verificar sua integridade.',
            'Considerar sincronização garantia absoluta.'
        ],
        answer: 'D',
        explanation: 'Manter cópias em local separado e verificar sua integridade são práticas importantes para proteger informações.'
    },
    {
        id: 'gaf-b5-q09',
        block: 5,
        question: 'A duplicidade de arquivos pode ser reduzida com:',
        options: [
            'Extensões aleatórias.',
            'Exclusão automática de nomes repetidos.',
            'Atalhos com nomes diferentes para tudo.',
            'Organização, identificação de versões e revisão periódica.',
            'Desativação da pesquisa.'
        ],
        answer: 'D',
        explanation: 'A organização, a identificação de versões e a revisão periódica ajudam a reduzir arquivos duplicados.'
    },
    {
        id: 'gaf-b5-q10',
        block: 5,
        question: 'Ao receber arquivo de origem desconhecida, é prudente:',
        options: [
            'Copiar para todas as pastas.',
            'Abrir imediatamente.',
            'Desativar o antivírus.',
            'Renomear para .txt e executar.',
            'Verificar a origem e analisar o arquivo com ferramentas de segurança.'
        ],
        answer: 'E',
        explanation: 'Arquivos de origem desconhecida devem ter sua procedência verificada e ser analisados com ferramentas de segurança antes de serem abertos.'
    }

];

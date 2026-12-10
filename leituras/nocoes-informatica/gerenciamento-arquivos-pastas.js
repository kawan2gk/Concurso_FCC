
window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['gerenciamento-arquivos-pastas'] = {
    title: 'Gerenciamento de Arquivos e Pastas',

    intro: `
        O gerenciamento de arquivos e pastas é uma das funções fundamentais
        dos sistemas operacionais. Ele permite organizar, localizar, copiar,
        mover, renomear, excluir e proteger informações armazenadas no computador.
        Neste material, estudaremos os principais conceitos e recursos utilizados
        no Windows, com exemplos práticos e explicações voltadas para concursos.
    `,

    sections: [

        {
            heading: '1. Conceitos fundamentais: arquivos e pastas',

            content: `
                <p><strong>Arquivo</strong> é um conjunto de dados armazenado
                em um dispositivo e identificado por um nome. Pode conter
                textos, imagens, vídeos, planilhas, programas e outros tipos
                de informação.</p>

                <p><strong>Pasta</strong> é um local utilizado para organizar
                arquivos e outras pastas. Uma pasta pode conter diversos
                arquivos e também outras pastas, chamadas subpastas.</p>

                <p><strong>Subpasta</strong> é uma pasta localizada dentro
                de outra pasta. Essa organização permite estruturar os dados
                em diferentes níveis.</p>

                <p>Arquivos com o mesmo nome podem existir em pastas diferentes,
                pois sua localização também faz parte da identificação.</p>
            `,

            example: `
                Imagine uma pasta chamada Estudos. Dentro dela existem
                as pastas Matemática e Informática. Dentro de Informática,
                podemos armazenar o arquivo resumo.docx.
                Nesse exemplo, Informática é uma subpasta de Estudos.
            `
        },

        {
            heading: '2. Nome, extensão e formato dos arquivos',

            content: `
                <p>Um arquivo normalmente possui um nome e uma extensão.
                A extensão geralmente aparece depois do último ponto e indica
                o tipo ou formato do arquivo.</p>

                <p>Exemplos de extensões:</p>

                <ul>
                    <li><strong>.docx:</strong> documento do Microsoft Word.</li>
                    <li><strong>.xlsx:</strong> planilha do Microsoft Excel.</li>
                    <li><strong>.pptx:</strong> apresentação do PowerPoint.</li>
                    <li><strong>.pdf:</strong> documento em formato PDF.</li>
                    <li><strong>.jpg:</strong> imagem.</li>
                    <li><strong>.mp3:</strong> arquivo de áudio.</li>
                    <li><strong>.mp4:</strong> arquivo de vídeo.</li>
                    <li><strong>.zip:</strong> arquivo compactado.</li>
                    <li><strong>.txt:</strong> arquivo de texto simples.</li>
                </ul>

                <p><strong>Atenção:</strong> alterar somente a extensão
                de um arquivo não garante a conversão de seu conteúdo
                para outro formato.</p>

                <p>No Windows, determinados caracteres são reservados
                e não podem ser utilizados normalmente em nomes de arquivos:
                <strong>\\ / : * ? " &lt; &gt; |</strong>.</p>
            `,

            example: `
                Um arquivo chamado relatorio.docx possui o nome
                relatorio e a extensão .docx.
                Se apenas alterarmos seu nome para relatorio.pdf,
                isso não significa que seu conteúdo foi convertido
                corretamente para PDF.
            `
        },

        {
            heading: '3. Caminhos e estrutura hierárquica',

            content: `
                <p>O caminho de um arquivo indica sua localização
                dentro do sistema de pastas e unidades de armazenamento.</p>

                <p>No Windows, os caminhos normalmente utilizam
                a letra da unidade, seguida das pastas e do nome do arquivo.</p>

                <p>Exemplo:</p>

                <p><strong>C:\\Users\\Ana\\Documentos\\relatorio.docx</strong></p>

                <p>Nesse caminho:</p>

                <ul>
                    <li><strong>C:</strong> unidade de armazenamento.</li>
                    <li><strong>Users:</strong> pasta de usuários.</li>
                    <li><strong>Ana:</strong> pasta do usuário.</li>
                    <li><strong>Documentos:</strong> pasta de documentos.</li>
                    <li><strong>relatorio.docx:</strong> arquivo.</li>
                </ul>

                <p>A estrutura hierárquica organiza os dados em níveis
                de pastas e subpastas, facilitando sua localização.</p>
            `,

            example: `
                C:\\Estudos\\Informatica\\Aula01.pdf
                representa o arquivo Aula01.pdf armazenado dentro da pasta
                Informatica, que está dentro de Estudos, na unidade C:.
            `
        },

        {
            heading: '4. Atalhos e operações com arquivos e pastas',

            content: `
                <p>O Windows permite realizar diferentes operações
                com arquivos e pastas:</p>

                <ul>
                    <li><strong>Criar:</strong> gerar um novo arquivo ou pasta.</li>
                    <li><strong>Renomear:</strong> alterar o nome do item.</li>
                    <li><strong>Copiar:</strong> criar uma cópia em outro local,
                    mantendo o original.</li>
                    <li><strong>Mover:</strong> transferir o item para outro local,
                    retirando-o da origem.</li>
                    <li><strong>Excluir:</strong> remover um arquivo ou pasta.</li>
                </ul>

                <p><strong>Atalho:</strong> é uma referência que permite
                acessar rapidamente um arquivo, pasta ou programa.
                Criar um atalho não significa criar uma cópia integral
                do item original.</p>
            `,

            example: `
                Ao copiar um arquivo da pasta Documentos para Downloads,
                o arquivo original permanece em Documentos e uma cópia
                é criada em Downloads.

                Ao mover o mesmo arquivo, ele deixa a pasta Documentos
                e passa para Downloads.
            `
        },

        {
            heading: '5. Atalhos de teclado no gerenciamento de arquivos',

            content: `
                <p>Os atalhos de teclado agilizam as operações no
                Explorador de Arquivos do Windows.</p>

                <ul>
                    <li><strong>Ctrl + C:</strong> copiar.</li>
                    <li><strong>Ctrl + V:</strong> colar.</li>
                    <li><strong>Ctrl + X:</strong> recortar.</li>
                    <li><strong>F2:</strong> renomear o item selecionado.</li>
                    <li><strong>Ctrl + Shift + N:</strong> criar nova pasta.</li>
                    <li><strong>Shift + Delete:</strong> excluir sem enviar
                    à Lixeira, normalmente.</li>
                    <li><strong>Ctrl + Z:</strong> desfazer a última ação,
                    quando aplicável.</li>
                </ul>

                <p>Ao utilizar Ctrl + X, o item fica preparado para ser
                transferido quando o usuário executar a operação de colar.</p>
            `,

            example: `
                Para mover um arquivo:
                selecione o arquivo, pressione Ctrl + X,
                abra a pasta de destino e pressione Ctrl + V.
            `
        },

        {
            heading: '6. Explorador de Arquivos do Windows',

            content: `
                <p>O <strong>Explorador de Arquivos</strong> é a ferramenta
                do Windows utilizada para navegar e gerenciar unidades,
                pastas e arquivos.</p>

                <p>Entre seus principais recursos estão:</p>

                <ul>
                    <li><strong>Barra de endereço:</strong> mostra o caminho
                    do local atualmente aberto.</li>
                    <li><strong>Painel de navegação:</strong> facilita o acesso
                    a locais como Acesso rápido, Este Computador e unidades.</li>
                    <li><strong>Área de conteúdo:</strong> apresenta os arquivos
                    e pastas do local selecionado.</li>
                    <li><strong>Caixa de pesquisa:</strong> permite localizar
                    arquivos e pastas por termos ou critérios.</li>
                </ul>

                <p>O recurso Este Computador apresenta, entre outros elementos,
                unidades de armazenamento e locais disponíveis no computador.</p>
            `,

            example: `
                Ao abrir Este Computador, o usuário pode visualizar
                unidades como C: e dispositivos de armazenamento conectados.
            `
        },

        {
            heading: '7. Modos de visualização e organização',

            content: `
                <p>O Explorador de Arquivos oferece diferentes formas
                de visualizar os itens armazenados.</p>

                <p>Na visualização <strong>Detalhes</strong>, podem aparecer
                informações como:</p>

                <ul>
                    <li>Nome do arquivo.</li>
                    <li>Data de modificação.</li>
                    <li>Tipo de arquivo.</li>
                    <li>Tamanho.</li>
                </ul>

                <p>Também é possível classificar os itens por nome,
                tipo, tamanho e data de modificação.</p>

                <p>Classificar por data de modificação organiza os itens
                conforme a data em que foram modificados. Essa operação
                não altera a data real do arquivo.</p>

                <p>A exibição das extensões de arquivos conhecidos pode
                ser habilitada nas opções de exibição do Explorador.</p>
            `,

            example: `
                Ao selecionar a classificação por Data de modificação,
                os arquivos podem ser organizados do mais recente
                para o mais antigo ou na ordem inversa.
            `
        },

        {
            heading: '8. Arquivos ocultos',

            content: `
                <p>Arquivos ocultos são arquivos que podem não aparecer
                na visualização padrão do Explorador de Arquivos.</p>

                <p>Estar oculto não significa que o arquivo foi excluído
                ou que deixou de ocupar espaço de armazenamento.</p>

                <p>Esses arquivos continuam armazenados e podem ser exibidos
                quando o usuário habilita a visualização de itens ocultos.</p>

                <p>Arquivos ocultos podem ser utilizados pelo sistema
                operacional e por programas, mas nem todo arquivo oculto
                é necessariamente um arquivo do sistema.</p>
            `,

            example: `
                Um arquivo de configuração pode estar marcado como oculto.
                Ao habilitar a exibição de itens ocultos, ele poderá aparecer
                no Explorador de Arquivos.
            `
        },

        {
            heading: '9. Lixeira e exclusão de arquivos',

            content: `
                <p>A <strong>Lixeira</strong> é um recurso do Windows
                utilizado para armazenar temporariamente itens excluídos,
                permitindo sua restauração quando aplicável.</p>

                <p>Ao restaurar um arquivo pela Lixeira, normalmente
                ele retorna ao local de onde foi excluído.</p>

                <p><strong>Esvaziar a Lixeira</strong> significa remover
                os itens que estão armazenados nela.</p>

                <p>Em regra, a exclusão de um arquivo local comum pode
                enviá-lo à Lixeira. Entretanto, existem situações em que
                o item não passa por ela, como no uso de Shift + Delete.</p>

                <p>A possibilidade de recuperação de um arquivo excluído
                definitivamente não deve ser considerada garantida.</p>
            `,

            example: `
                Se um documento for excluído e enviado à Lixeira,
                o usuário poderá abri-la, selecionar o documento
                e utilizar a opção Restaurar.
            `
        },

        {
            heading: '10. Propriedades de arquivos e pastas',

            content: `
                <p>A opção <strong>Propriedades</strong> apresenta
                informações sobre um arquivo ou pasta.</p>

                <p>Dependendo do item, podem ser exibidos:</p>

                <ul>
                    <li>Nome e tipo.</li>
                    <li>Localização.</li>
                    <li>Tamanho.</li>
                    <li>Data de criação.</li>
                    <li>Data de modificação.</li>
                    <li>Data do último acesso.</li>
                    <li>Atributos.</li>
                </ul>

                <p>O atributo <strong>Somente leitura</strong> indica
                uma marcação destinada a restringir alterações por meios
                comuns. Ele não significa que o arquivo não pode ser aberto
                ou copiado.</p>
            `,

            example: `
                Ao abrir as propriedades de um documento, o usuário
                pode verificar seu tamanho, localização e data
                da última modificação.
            `
        },

        {
            heading: '11. Permissões de arquivos e pastas',

            content: `
                <p>As permissões controlam quais usuários podem acessar
                arquivos e pastas e quais operações podem realizar.</p>

                <p>Entre as permissões comuns estão:</p>

                <ul>
                    <li><strong>Leitura:</strong> permite visualizar
                    o conteúdo, sem necessariamente poder alterá-lo.</li>
                    <li><strong>Gravação:</strong> permite gravar dados,
                    conforme as permissões concedidas.</li>
                    <li><strong>Modificação:</strong> permite realizar
                    alterações nos itens, conforme os direitos atribuídos.</li>
                    <li><strong>Execução:</strong> permite executar arquivos
                    ou programas, quando aplicável.</li>
                </ul>

                <p>As permissões ajudam a controlar o acesso às informações
                e a proteger arquivos contra alterações não autorizadas.</p>
            `,

            example: `
                Em uma pasta compartilhada, um usuário pode ter permissão
                apenas para visualizar os documentos, enquanto outro
                pode visualizar e modificar os arquivos.
            `
        },

        {
            heading: '12. Compactação de arquivos',

            content: `
                <p>A compactação é um processo que pode reduzir o espaço
                ocupado por arquivos ou reunir vários itens em um único pacote.</p>

                <p>O formato <strong>.zip</strong> é um exemplo comum
                de arquivo compactado. Ele pode conter arquivos e pastas.</p>

                <p><strong>Extrair</strong> um arquivo compactado significa
                descompactar seu conteúdo para disponibilizar os itens
                armazenados nele.</p>

                <p>Entre as vantagens da compactação estão a facilidade
                de armazenamento e o compartilhamento conjunto de vários arquivos.</p>
            `,

            example: `
                Uma pasta com diversos documentos pode ser compactada
                em um único arquivo chamado documentos.zip.
                O destinatário poderá extrair o conteúdo para acessar
                os documentos individualmente.
            `
        },

        {
            heading: '13. Compartilhamento de arquivos e pastas',

            content: `
                <p>O compartilhamento permite disponibilizar arquivos
                e pastas para outros usuários, inclusive em uma rede.</p>

                <p>Ao compartilhar uma pasta em rede, é importante
                configurar quem poderá acessá-la e quais ações poderá realizar.</p>

                <p>Não é recomendável conceder acesso total a todos
                os usuários sem necessidade. As permissões devem seguir
                o princípio do menor privilégio, concedendo apenas
                os acessos necessários.</p>

                <p>O armazenamento em nuvem também permite guardar
                e acessar arquivos por meio de serviços conectados à internet.</p>
            `,

            example: `
                Um professor pode compartilhar uma pasta de atividades
                com seus alunos, permitindo que eles visualizem os arquivos,
                sem necessariamente permitir que os modifiquem.
            `
        },

        {
            heading: '14. Armazenamento em nuvem e sincronização',

            content: `
                <p>O armazenamento em nuvem permite guardar e acessar
                arquivos por meio de serviços conectados à internet.</p>

                <p>Isso pode facilitar o acesso aos mesmos documentos
                em diferentes dispositivos, conforme as configurações
                e permissões do serviço utilizado.</p>

                <p><strong>Sincronização</strong> é o processo que busca
                manter versões correspondentes dos arquivos em locais
                sincronizados.</p>

                <p>É importante lembrar que sincronização não representa
                garantia absoluta contra perdas. Exclusões e alterações
                podem ser propagadas entre dispositivos, dependendo
                do serviço e das configurações.</p>
            `,

            example: `
                Um documento salvo em uma pasta sincronizada pode ser
                atualizado no computador e ter sua versão correspondente
                disponibilizada em outro dispositivo conectado à mesma conta.
            `
        },

        {
            heading: '15. Backup e boas práticas de organização',

            content: `
                <p><strong>Backup</strong> é uma cópia de segurança
                dos dados, utilizada para permitir a recuperação
                de informações em caso de perda, corrupção ou outros problemas.</p>

                <p>Para proteger arquivos importantes, recomenda-se:</p>

                <ul>
                    <li>Manter cópias em local separado.</li>
                    <li>Verificar a integridade dos backups.</li>
                    <li>Evitar guardar a única cópia no mesmo disco.</li>
                    <li>Revisar periodicamente os arquivos armazenados.</li>
                    <li>Identificar versões dos documentos.</li>
                </ul>

                <p>Uma boa organização digital também envolve utilizar
                nomes claros, criar uma estrutura coerente de pastas
                e revisar arquivos duplicados.</p>

                <p>Ao receber um arquivo de origem desconhecida,
                é prudente verificar sua procedência e analisá-lo
                com ferramentas de segurança antes de abri-lo.</p>
            `,

            example: `
                Em vez de guardar todas as atividades em uma única pasta,
                é possível criar pastas por ano, disciplina e assunto.
                Os documentos importantes também devem possuir cópias
                de segurança em um local separado.
            `
        }
    ],

    summary: [
        'Arquivo é um conjunto de dados armazenado e identificado por um nome.',
        'Pasta serve para organizar arquivos e outras pastas.',
        'Subpasta é uma pasta localizada dentro de outra pasta.',
        'A extensão geralmente indica o tipo ou formato do arquivo.',
        'Alterar a extensão não garante a conversão do conteúdo.',
        'O caminho indica a localização do arquivo no sistema.',
        'Atalho é uma referência para acessar rapidamente um item.',
        'Copiar cria uma cópia e mantém o original.',
        'Mover transfere o item para outro local.',
        'Ctrl + C copia; Ctrl + V cola; Ctrl + X recorta.',
        'F2 renomeia o item selecionado.',
        'Ctrl + Shift + N cria uma nova pasta.',
        'Shift + Delete normalmente exclui sem enviar à Lixeira.',
        'O Explorador de Arquivos permite navegar e gerenciar arquivos e pastas.',
        'A barra de endereço mostra o caminho do local aberto.',
        'A visualização Detalhes pode mostrar nome, tipo, tamanho e data de modificação.',
        'Arquivos ocultos continuam armazenados e podem ser exibidos por configuração.',
        'A Lixeira permite restaurar itens excluídos, quando aplicável.',
        'Esvaziar a Lixeira remove os itens nela armazenados.',
        'Propriedades apresentam informações sobre arquivos e pastas.',
        'Permissões controlam quem pode ler, modificar ou executar itens.',
        'O formato .zip é utilizado para armazenar arquivos e pastas compactados.',
        'Extrair significa descompactar o conteúdo de um arquivo.',
        'Ao compartilhar uma pasta, é necessário configurar os acessos.',
        'Nuvem permite armazenar e acessar arquivos por serviços conectados à internet.',
        'Sincronização busca manter versões correspondentes dos arquivos.',
        'Backup é uma cópia de segurança dos dados.',
        'Uma boa organização utiliza nomes claros e estrutura coerente de pastas.',
        'Arquivos de origem desconhecida devem ser verificados antes de abertos.'
    ]
};


window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['sistemas-operacionais-windows'] = {
    title: 'Sistemas Operacionais – Windows',

    intro: 'Estude os principais conceitos, recursos, ferramentas e mecanismos de segurança do Windows. O conteúdo está organizado para auxiliar na preparação para concursos públicos.',

    sections: [
        {
            heading: '1. Conceito e função do sistema operacional',

            content: `
                <p>O <strong>sistema operacional</strong> é o software responsável por gerenciar os recursos do computador e oferecer serviços para a execução de programas.</p>

                <p>Ele atua como intermediário entre o usuário, os aplicativos e o hardware. Dessa forma, permite que os programas utilizem recursos como processador, memória, dispositivos de armazenamento e periféricos.</p>

                <p>Entre suas principais responsabilidades estão:</p>

                <ul>
                    <li>Gerenciamento do processador e dos processos em execução;</li>
                    <li>Administração da memória principal (RAM);</li>
                    <li>Gerenciamento de arquivos e pastas;</li>
                    <li>Controle de dispositivos de hardware;</li>
                    <li>Gerenciamento de usuários e permissões;</li>
                    <li>Oferta de uma interface para interação com o usuário.</li>
                </ul>
            `,

            example: 'Quando um usuário abre um navegador, o Windows administra a memória utilizada pelo programa, permite o acesso ao processador e coordena a comunicação com os dispositivos.'
        },

        {
            heading: '2. Memória RAM e gerenciamento de processos',

            content: `
                <p>A <strong>memória RAM</strong> é utilizada para armazenar temporariamente dados e instruções necessários aos programas em execução.</p>

                <p>É uma memória volátil: seu conteúdo é perdido quando o computador é desligado ou perde a alimentação elétrica.</p>

                <p>O sistema operacional administra o uso da memória principal pelos processos em execução, distribuindo os recursos disponíveis conforme as necessidades do sistema.</p>

                <p>Um <strong>processo</strong> corresponde a um programa em execução. Vários processos podem funcionar simultaneamente, de acordo com os recursos e a capacidade do computador.</p>
            `,

            example: 'Ao abrir um navegador, um editor de textos e uma planilha, o Windows administra os recursos de memória utilizados por esses aplicativos.'
        },

        {
            heading: '3. Área de Trabalho e barra de tarefas',

            content: `
                <p>A <strong>Área de Trabalho</strong> é a interface principal apresentada ao usuário após o início da sessão. Nela podem aparecer ícones, atalhos, arquivos, pastas e janelas.</p>

                <p>A <strong>barra de tarefas</strong> permite acessar aplicativos fixados, visualizar programas abertos e alternar entre janelas.</p>

                <p>O <strong>Menu Iniciar</strong> permite acessar aplicativos, opções de energia, configurações e recursos de pesquisa.</p>

                <p>As janelas podem ser:</p>

                <ul>
                    <li><strong>Minimizadas:</strong> ficam reduzidas na barra de tarefas, mantendo o aplicativo em execução;</li>
                    <li><strong>Maximizadas:</strong> ocupam toda a área disponível da tela;</li>
                    <li><strong>Restauradas:</strong> retornam ao tamanho anterior ou a uma janela redimensionável;</li>
                    <li><strong>Fechadas:</strong> encerram a janela ou o aplicativo, conforme o caso.</li>
                </ul>
            `,

            example: 'Ao minimizar uma janela do Word, o documento não é apagado e o aplicativo continua em execução.'
        },

        {
            heading: '4. Explorador de Arquivos',

            content: `
                <p>O <strong>Explorador de Arquivos</strong> é o recurso utilizado para visualizar, localizar e organizar unidades, pastas e arquivos no Windows.</p>

                <p>Por meio dele, o usuário pode criar, copiar, mover, renomear e excluir arquivos e pastas.</p>

                <p><strong>Arquivos</strong> são elementos que armazenam informações, como documentos, imagens, vídeos e planilhas. <strong>Pastas</strong> são utilizadas para organizar arquivos e também podem conter outras pastas, chamadas subpastas.</p>

                <p>O <strong>caminho</strong> identifica a localização de um arquivo ou pasta dentro de uma unidade e de uma estrutura de diretórios.</p>

                <p>A <strong>extensão</strong> ajuda a identificar o formato do arquivo. Exemplos:</p>

                <ul>
                    <li>.docx – documento de texto do Microsoft Word;</li>
                    <li>.xlsx – pasta de trabalho do Microsoft Excel;</li>
                    <li>.pptx – apresentação do Microsoft PowerPoint;</li>
                    <li>.pdf – documento em formato PDF;</li>
                    <li>.jpg e .png – formatos de imagem;</li>
                    <li>.zip – arquivo compactado.</li>
                </ul>

                <p>A exibição das extensões conhecidas pode ser configurada no Explorador de Arquivos.</p>
            `,

            example: 'O caminho C:\\\\Users\\\\Aluno\\\\Documents\\\\prova.docx indica a localização de um documento dentro da estrutura de pastas.'
        },

        {
            heading: '5. Operações com arquivos e pastas',

            content: `
                <p>O Windows oferece diferentes operações para administrar arquivos e pastas:</p>

                <ul>
                    <li><strong>Copiar:</strong> cria uma cópia do item, mantendo o original;</li>
                    <li><strong>Recortar:</strong> prepara o item para ser movido;</li>
                    <li><strong>Colar:</strong> insere o item copiado ou recortado no destino;</li>
                    <li><strong>Mover:</strong> altera a localização do item;</li>
                    <li><strong>Renomear:</strong> modifica o nome do arquivo ou da pasta;</li>
                    <li><strong>Excluir:</strong> remove o item do local em que estava.</li>
                </ul>

                <p>Em condições comuns, um arquivo excluído é enviado para a <strong>Lixeira</strong>, de onde poderá ser restaurado ou removido definitivamente.</p>

                <p>O atalho <strong>Shift + Delete</strong> permite excluir um arquivo sem encaminhá-lo inicialmente à Lixeira.</p>

                <p>A Lixeira não substitui a realização de cópias de segurança.</p>
            `,

            example: 'Ao copiar um arquivo de uma pasta para outra, o arquivo original permanece no local de origem. Ao mover, sua localização é alterada.'
        },

        {
            heading: '6. Atalhos de teclado importantes',

            content: `
                <p>Os atalhos de teclado agilizam a utilização do Windows. Alguns dos mais importantes para concursos são:</p>

                <ul>
                    <li><strong>Windows + E:</strong> abre o Explorador de Arquivos;</li>
                    <li><strong>Windows + D:</strong> mostra ou oculta a Área de Trabalho;</li>
                    <li><strong>Alt + Tab:</strong> alterna entre janelas ou aplicativos abertos;</li>
                    <li><strong>Ctrl + C:</strong> copia o item selecionado;</li>
                    <li><strong>Ctrl + V:</strong> cola o item copiado ou recortado;</li>
                    <li><strong>Ctrl + X:</strong> recorta o item selecionado;</li>
                    <li><strong>Ctrl + Z:</strong> desfaz a última ação, quando há suporte;</li>
                    <li><strong>F2:</strong> renomeia o item selecionado;</li>
                    <li><strong>Ctrl + Shift + Esc:</strong> abre diretamente o Gerenciador de Tarefas.</li>
                </ul>
            `,

            example: 'Para abrir rapidamente o Explorador de Arquivos, pressione Windows + E.'
        },

        {
            heading: '7. Gerenciador de Tarefas',

            content: `
                <p>O <strong>Gerenciador de Tarefas</strong> permite visualizar processos e aplicativos em execução e acompanhar o uso de recursos do sistema.</p>

                <p>Entre as informações que podem ser acompanhadas estão:</p>

                <ul>
                    <li>Uso do processador (CPU);</li>
                    <li>Uso da memória;</li>
                    <li>Atividade dos discos;</li>
                    <li>Atividade da rede;</li>
                    <li>Aplicativos e processos em execução.</li>
                </ul>

                <p>Também pode ser utilizado para encerrar processos que não estão respondendo, observando-se que encerrar um processo pode causar perda de alterações ainda não salvas.</p>
            `,

            example: 'Quando um aplicativo deixa de responder, o usuário pode consultar o Gerenciador de Tarefas para verificar o processo e, se necessário, encerrá-lo.'
        },

        {
            heading: '8. Drivers e Gerenciador de Dispositivos',

            content: `
                <p>Um <strong>driver</strong> é um software que permite ao sistema operacional comunicar-se com determinado dispositivo de hardware.</p>

                <p>Impressoras, placas de vídeo, dispositivos de áudio e adaptadores de rede podem depender de drivers para funcionar corretamente.</p>

                <p>O <strong>Gerenciador de Dispositivos</strong> permite administrar e verificar os dispositivos de hardware instalados e seus respectivos drivers.</p>

                <p>Quando um dispositivo apresenta problemas, pode ser necessário verificar sua conexão, seu driver e seu estado no Gerenciador de Dispositivos.</p>
            `,

            example: 'Uma impressora que não funciona pode exigir a verificação da conexão, da fila de impressão e do driver correspondente.'
        },

        {
            heading: '9. Windows Update',

            content: `
                <p>O <strong>Windows Update</strong> é o recurso relacionado à atualização do sistema operacional e de componentes compatíveis.</p>

                <p>As atualizações podem incluir:</p>

                <ul>
                    <li>Correções de falhas;</li>
                    <li>Correções de vulnerabilidades de segurança;</li>
                    <li>Melhorias de desempenho;</li>
                    <li>Atualizações de componentes e compatibilidade.</li>
                </ul>

                <p>Manter o sistema atualizado é uma medida importante para a segurança e a estabilidade do computador.</p>
            `,

            example: 'Uma atualização de segurança pode corrigir uma vulnerabilidade que poderia ser explorada por um software malicioso.'
        },

        {
            heading: '10. Contas de usuário e permissões',

            content: `
                <p>As <strong>contas de usuário</strong> permitem separar configurações e controlar o acesso aos recursos do computador.</p>

                <p>Uma conta pode possuir privilégios comuns ou administrativos.</p>

                <p>Uma conta com privilégios de <strong>administrador</strong> pode realizar tarefas administrativas, como instalar determinados programas e modificar configurações do sistema.</p>

                <p>As <strong>permissões</strong> de arquivos e pastas controlam quais usuários ou grupos podem executar ações como ler, modificar ou excluir itens.</p>

                <p>O <strong>Controle de Conta de Usuário (UAC)</strong> pode solicitar confirmação ou credenciais diante de determinadas ações que exigem privilégios administrativos.</p>
            `,

            example: 'Um usuário sem privilégios administrativos pode não ter autorização para instalar determinados programas ou alterar configurações importantes.'
        },

        {
            heading: '11. Suspensão, desligamento e reinicialização',

            content: `
                <p>O Windows disponibiliza diferentes opções de energia:</p>

                <ul>
                    <li><strong>Suspender:</strong> mantém a sessão em baixo consumo de energia, permitindo retomar o trabalho mais rapidamente;</li>
                    <li><strong>Desligar:</strong> encerra o funcionamento do computador;</li>
                    <li><strong>Reiniciar:</strong> encerra a sessão do sistema e inicia novamente o processo de inicialização.</li>
                </ul>

                <p>Essas operações possuem finalidades diferentes e não devem ser confundidas.</p>
            `,

            example: 'Ao reiniciar o computador, o Windows encerra a sessão atual e inicia novamente o sistema operacional.'
        },

        {
            heading: '12. Segurança do Windows',

            content: `
                <p>O Windows possui recursos que contribuem para a proteção do computador e dos dados armazenados.</p>

                <p><strong>Microsoft Defender:</strong> ferramenta de proteção contra ameaças, incluindo vírus e outros tipos de software malicioso.</p>

                <p><strong>Firewall do Windows:</strong> controla o tráfego de rede conforme regras de segurança, ajudando a bloquear conexões não autorizadas.</p>

                <p><strong>BitLocker:</strong> recurso disponível em determinadas edições do Windows, relacionado à criptografia de unidades de armazenamento.</p>

                <p><strong>Backup:</strong> consiste na criação de cópias de segurança para possibilitar a recuperação de dados em caso de perda, exclusão acidental ou incidente.</p>

                <p><strong>Ponto de restauração:</strong> permite retornar determinados arquivos e configurações do sistema a um estado anterior, em situações compatíveis. Não deve ser confundido com um backup completo dos arquivos pessoais.</p>

                <p>Também é importante verificar a origem de arquivos recebidos, evitar executar arquivos desconhecidos e manter os recursos de segurança atualizados.</p>
            `,

            example: 'Manter cópias de segurança em outro dispositivo ou local de armazenamento pode ajudar a recuperar documentos após uma falha ou exclusão acidental.'
        }
    ],

    summary: [
        'O sistema operacional gerencia os recursos do computador e oferece serviços para a execução de aplicativos.',
        'A memória RAM armazena temporariamente dados e instruções utilizados durante o funcionamento.',
        'A Área de Trabalho é a interface principal apresentada ao usuário após o início da sessão.',
        'A barra de tarefas permite acessar aplicativos e alternar entre janelas abertas.',
        'O Explorador de Arquivos organiza unidades, pastas e arquivos.',
        'Pastas podem conter arquivos e outras pastas, chamadas subpastas.',
        'A extensão ajuda a identificar o formato de um arquivo.',
        'A Lixeira armazena temporariamente itens excluídos em situações comuns.',
        'Windows + E abre o Explorador de Arquivos.',
        'Alt + Tab alterna entre janelas abertas.',
        'Ctrl + Shift + Esc abre o Gerenciador de Tarefas.',
        'F2 permite renomear um item selecionado.',
        'Drivers permitem a comunicação entre o sistema operacional e dispositivos de hardware.',
        'Windows Update disponibiliza atualizações, correções e melhorias.',
        'Contas de usuário podem possuir permissões diferentes.',
        'O Microsoft Defender auxilia na proteção contra ameaças.',
        'O Firewall controla o tráfego de rede conforme regras de segurança.',
        'O BitLocker está relacionado à criptografia de unidades.',
        'O backup permite recuperar dados em caso de perda.',
        'Suspender, desligar e reiniciar são operações diferentes.'
    ]
};

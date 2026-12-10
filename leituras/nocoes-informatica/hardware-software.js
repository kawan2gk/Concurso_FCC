
window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['hardware-software'] = {
    title: 'Hardware e Software',

    intro: `
        Neste tema, você estudará os principais conceitos relacionados
        aos componentes físicos e lógicos de um computador, sua organização,
        funcionamento, memórias, dispositivos e tipos de programas.
        O conteúdo está organizado para preparação de concursos públicos,
        com atenção aos conceitos frequentemente cobrados pela FCC.
    `,

    sections: [

        {
            heading: '1. Conceito de Hardware e Software',

            content: `
                <p><strong>Hardware</strong> é a parte física do computador,
                formada pelos componentes e dispositivos que podem ser
                tocados e identificados materialmente.</p>

                <p>Exemplos de hardware:</p>
                <ul>
                    <li>Monitor;</li>
                    <li>Teclado e mouse;</li>
                    <li>Processador (CPU);</li>
                    <li>Memória RAM;</li>
                    <li>Placa-mãe;</li>
                    <li>HD e SSD;</li>
                    <li>Impressora.</li>
                </ul>

                <p><strong>Software</strong> corresponde à parte lógica
                do computador. É formado por programas, instruções e dados
                utilizados para executar tarefas.</p>

                <p>Exemplos de software:</p>
                <ul>
                    <li>Windows e Linux;</li>
                    <li>Microsoft Word;</li>
                    <li>Microsoft Excel;</li>
                    <li>Google Chrome;</li>
                    <li>Antivírus;</li>
                    <li>Programas de backup.</li>
                </ul>

                <p>Hardware e software trabalham em conjunto.
                O hardware fornece os recursos físicos, enquanto o software
                fornece as instruções necessárias para sua utilização.</p>
            `,

            example: `
                O teclado é um hardware, pois é um componente físico.
                O Microsoft Word é um software, pois é um programa
                utilizado para produzir documentos.
            `
        },

        {
            heading: '2. Unidade Central de Processamento (CPU)',

            content: `
                <p>A <strong>CPU (Central Processing Unit)</strong>,
                também chamada de processador, é responsável por executar
                instruções e realizar o processamento dos dados.</p>

                <p>Entre seus principais componentes estão:</p>

                <ul>
                    <li>
                        <strong>ULA – Unidade Lógica e Aritmética:</strong>
                        realiza operações aritméticas, como adição e
                        subtração, e operações lógicas, como comparações.
                    </li>

                    <li>
                        <strong>Unidade de Controle (UC):</strong>
                        coordena a execução das instruções e controla
                        o funcionamento dos demais componentes.
                    </li>

                    <li>
                        <strong>Registradores:</strong>
                        pequenas unidades de armazenamento interno,
                        muito rápidas, utilizadas durante o processamento.
                    </li>
                </ul>
            `,

            example: `
                Quando o computador realiza uma operação matemática,
                a CPU executa as instruções necessárias e a ULA participa
                da realização da operação aritmética.
            `
        },

        {
            heading: '3. Memória RAM',

            content: `
                <p>A <strong>RAM (Random Access Memory)</strong> é a memória
                principal utilizada temporariamente durante a execução
                de programas e processamento de dados.</p>

                <p>Suas principais características são:</p>

                <ul>
                    <li>É uma memória volátil;</li>
                    <li>Perde seu conteúdo quando o computador é desligado;</li>
                    <li>Permite acesso rápido aos dados;</li>
                    <li>Armazena temporariamente informações dos programas
                    em execução.</li>
                </ul>

                <p>A capacidade da memória RAM influencia a quantidade
                de programas e dados que podem permanecer disponíveis
                simultaneamente para o processamento.</p>
            `,

            example: `
                Ao abrir um navegador, um editor de texto e uma planilha,
                os dados utilizados por esses programas são mantidos
                temporariamente na memória RAM.
            `
        },

        {
            heading: '4. Memória ROM',

            content: `
                <p>A <strong>ROM (Read Only Memory)</strong> é tradicionalmente
                uma memória não volátil, ou seja, conserva suas informações
                mesmo quando o computador é desligado.</p>

                <p>É associada ao armazenamento de instruções e informações
                utilizadas em funções básicas dos equipamentos.</p>

                <p>Uma característica importante é a diferença entre
                volatilidade e não volatilidade:</p>

                <ul>
                    <li><strong>RAM:</strong> memória volátil;</li>
                    <li><strong>ROM:</strong> tradicionalmente não volátil.</li>
                </ul>
            `,

            example: `
                A memória RAM perde seu conteúdo quando o equipamento
                é desligado. Já a memória ROM conserva as informações
                mesmo sem alimentação elétrica.
            `
        },

        {
            heading: '5. Memória Cache e Registradores',

            content: `
                <p><strong>Memória Cache:</strong> tem como finalidade
                principal reduzir o tempo de acesso a dados e instruções
                frequentemente utilizados pelo processador.</p>

                <p>Características da memória cache:</p>
                <ul>
                    <li>Possui alta velocidade;</li>
                    <li>Tem capacidade geralmente menor que a RAM;</li>
                    <li>Armazena temporariamente informações de acesso frequente;</li>
                    <li>Ajuda a reduzir o tempo de espera do processador.</li>
                </ul>

                <p><strong>Registradores:</strong> são pequenas unidades
                de armazenamento localizadas internamente na CPU.
                São utilizados durante a execução das instruções.</p>

                <p>Em uma hierarquia simplificada de velocidade,
                os registradores são geralmente mais rápidos que a cache,
                que é geralmente mais rápida que a RAM.</p>
            `,

            example: `
                A memória cache mantém disponíveis dados frequentemente
                utilizados pela CPU, enquanto os registradores guardam
                informações necessárias às operações imediatas do processador.
            `
        },

        {
            heading: '6. Armazenamento: HD e SSD',

            content: `
                <p>As unidades de armazenamento secundário permitem guardar
                arquivos, documentos e programas de maneira persistente,
                mesmo quando o computador está desligado.</p>

                <p><strong>HD (Hard Disk):</strong> utiliza discos magnéticos
                e componentes mecânicos móveis para realizar a leitura
                e a gravação de informações.</p>

                <p><strong>SSD (Solid State Drive):</strong> utiliza memória
                Flash e não possui partes mecânicas móveis para leitura
                e gravação.</p>

                <p>Principais diferenças:</p>

                <ul>
                    <li>HD utiliza tecnologia magnética;</li>
                    <li>SSD utiliza memória Flash;</li>
                    <li>HD possui partes mecânicas móveis;</li>
                    <li>SSD não possui partes mecânicas móveis;</li>
                    <li>Ambos são utilizados para armazenamento não volátil.</li>
                </ul>
            `,

            example: `
                Um documento salvo no SSD permanece armazenado mesmo depois
                que o computador é desligado. Já os dados mantidos apenas
                na memória RAM são perdidos quando não há alimentação elétrica.
            `
        },

        {
            heading: '7. Barramentos',

            content: `
                <p>Os barramentos são caminhos de comunicação que permitem
                a troca de informações entre os componentes do computador.</p>

                <p>Os principais tipos são:</p>

                <ul>
                    <li>
                        <strong>Barramento de dados:</strong>
                        transporta dados e informações entre os componentes.
                    </li>

                    <li>
                        <strong>Barramento de endereços:</strong>
                        indica os endereços dos locais de memória
                        ou dispositivos que serão acessados.
                    </li>

                    <li>
                        <strong>Barramento de controle:</strong>
                        transporta sinais de controle e coordenação
                        das operações.
                    </li>
                </ul>
            `,

            example: `
                Quando o processador precisa acessar determinada informação
                na memória, os barramentos participam da comunicação
                entre os componentes envolvidos.
            `
        },

        {
            heading: '8. Dispositivos de Entrada e Saída',

            content: `
                <p>Os dispositivos de entrada e saída permitem a comunicação
                entre o usuário e o computador.</p>

                <p><strong>Dispositivos de entrada:</strong> enviam dados
                ou informações ao computador.</p>

                <ul>
                    <li>Teclado;</li>
                    <li>Mouse;</li>
                    <li>Scanner;</li>
                    <li>Microfone;</li>
                    <li>Webcam.</li>
                </ul>

                <p><strong>Dispositivos de saída:</strong> apresentam
                ao usuário os resultados do processamento.</p>

                <ul>
                    <li>Monitor;</li>
                    <li>Impressora;</li>
                    <li>Caixas de som;</li>
                    <li>Projetor.</li>
                </ul>

                <p><strong>Dispositivos de entrada e saída:</strong>
                realizam as duas funções.</p>

                <p>Exemplo: uma tela sensível ao toque permite visualizar
                informações e também enviar comandos ao computador.</p>
            `,

            example: `
                O teclado é um dispositivo de entrada, pois envia informações
                ao computador. O monitor é um dispositivo de saída, pois
                apresenta visualmente os resultados do processamento.
            `
        },

        {
            heading: '9. Software de Sistema, Aplicativo e Utilitário',

            content: `
                <p>Os softwares podem ser classificados conforme
                sua finalidade.</p>

                <p><strong>Software de sistema:</strong> gerencia os recursos
                do computador e oferece suporte à execução de outros programas.</p>

                <p>Exemplos: Windows, Linux e macOS.</p>

                <p><strong>Software aplicativo:</strong> permite ao usuário
                realizar tarefas específicas.</p>

                <p>Exemplos: Word, Excel, PowerPoint e navegadores de internet.</p>

                <p><strong>Software utilitário:</strong> auxilia na manutenção,
                proteção, organização e administração do computador.</p>

                <p>Exemplos:</p>
                <ul>
                    <li>Antivírus;</li>
                    <li>Compactadores de arquivos;</li>
                    <li>Ferramentas de backup;</li>
                    <li>Programas de diagnóstico e manutenção.</li>
                </ul>
            `,

            example: `
                O Windows é um software de sistema.
                O Microsoft Word é um software aplicativo.
                Um programa de backup é classificado, de maneira geral,
                como software utilitário.
            `
        },

        {
            heading: '10. Drivers e Firmware',

            content: `
                <p><strong>Driver</strong>, também chamado de controlador
                de dispositivo, é um software que permite a comunicação
                entre o sistema operacional e determinado componente
                de hardware.</p>

                <p>O driver possibilita que o sistema operacional utilize
                adequadamente os recursos de um dispositivo.</p>

                <p><strong>Firmware</strong> é um tipo de software incorporado
                a um dispositivo, associado ao controle de funções básicas
                do equipamento.</p>

                <p>BIOS e UEFI são exemplos de firmware associados,
                entre outras funções, à inicialização do computador
                e à identificação de componentes de hardware.</p>
            `,

            example: `
                Ao conectar uma impressora, pode ser necessária a instalação
                de um driver para permitir a comunicação adequada entre
                o sistema operacional e o equipamento.
            `
        },

        {
            heading: '11. Integração entre Hardware e Software',

            content: `
                <p>O funcionamento de um computador depende da interação
                entre hardware e software.</p>

                <p>Considere a produção de um documento:</p>

                <ol>
                    <li>O usuário digita informações utilizando o teclado;</li>
                    <li>O sistema operacional gerencia os recursos do computador;</li>
                    <li>O processador executa as instruções do editor de texto;</li>
                    <li>A memória RAM mantém temporariamente os dados utilizados;</li>
                    <li>O documento é salvo em uma unidade de armazenamento;</li>
                    <li>A impressora pode produzir uma cópia física do documento.</li>
                </ol>

                <p>Portanto, os componentes físicos e os programas trabalham
                em conjunto para que as tarefas sejam realizadas.</p>
            `,

            example: `
                Ao criar uma prova no Word, o teclado, o processador,
                a memória RAM e o SSD participam de diferentes etapas
                do trabalho. O Word e o sistema operacional são softwares.
            `
        }
    ],

    summary: [
        'Hardware corresponde aos componentes físicos do computador.',
        'Software corresponde aos programas, instruções e dados.',
        'CPU executa instruções e realiza o processamento dos dados.',
        'ULA realiza operações aritméticas e lógicas.',
        'Unidade de Controle coordena a execução das instruções.',
        'Registradores são unidades internas de armazenamento da CPU.',
        'RAM é uma memória volátil utilizada durante a execução dos programas.',
        'ROM é tradicionalmente uma memória não volátil.',
        'Cache reduz o tempo de acesso a dados e instruções frequentes.',
        'HD utiliza tecnologia magnética e possui partes mecânicas móveis.',
        'SSD utiliza memória Flash e não possui partes mecânicas móveis.',
        'Barramento de dados transporta informações entre componentes.',
        'Barramento de endereços indica os locais que serão acessados.',
        'Barramento de controle transporta sinais de controle.',
        'Teclado é dispositivo de entrada; monitor é dispositivo de saída.',
        'Windows é software de sistema.',
        'Word e Excel são softwares aplicativos.',
        'Ferramentas de backup e antivírus são exemplos de utilitários.',
        'Driver permite a comunicação entre o sistema operacional e o hardware.',
        'Firmware é software incorporado a um dispositivo.',
        'BIOS e UEFI são exemplos de firmware.'
    ]
};


window.QUESTION_SETS = window.QUESTION_SETS || {};

window.QUESTION_SETS['armazenamento-compartilhamento-nuvem'] = [

  // BLOCO 1 – CONCEITOS DE COMPUTAÇÃO EM NUVEM

  {
    id: 'nuvem-b1-q1', block: 1,
    question: 'A computação em nuvem caracteriza-se, principalmente, pela',
    options: [
      'disponibilização de recursos computacionais por meio de uma rede, sob demanda.',
      'substituição obrigatória de computadores por servidores locais.',
      'eliminação de qualquer mecanismo de autenticação.',
      'execução de aplicativos apenas sem conexão com a internet.',
      'necessidade de manter todos os dados exclusivamente em mídias ópticas.'
    ],
    answer: 'A',
    explanation: 'A computação em nuvem disponibiliza recursos computacionais por meio de uma rede, conforme a demanda do usuário.'
  },
  {
    id: 'nuvem-b1-q2', block: 1,
    question: 'Um serviço de armazenamento em nuvem permite ao usuário',
    options: [
      'impedir o compartilhamento de documentos.',
      'acessar arquivos somente no computador em que foram criados.',
      'guardar dados em infraestrutura remota e acessá-los por dispositivos autorizados.',
      'armazenar dados apenas em memória RAM.',
      'dispensar a existência de conexão de rede em qualquer situação.'
    ],
    answer: 'C',
    explanation: 'Os arquivos ficam armazenados em infraestrutura remota e podem ser acessados por dispositivos autorizados.'
  },
  {
    id: 'nuvem-b1-q3', block: 1,
    question: 'Uma característica comum dos serviços de nuvem é',
    options: [
      'a ausência de controles de acesso.',
      'a exigência de que o usuário administre fisicamente os servidores.',
      'a obrigatoriedade de utilizar um único sistema operacional.',
      'a impossibilidade de ampliar a capacidade contratada.',
      'o acesso a recursos por meio de interfaces web ou aplicativos conectados.'
    ],
    answer: 'E',
    explanation: 'Os serviços de nuvem normalmente podem ser acessados por interfaces web ou aplicativos conectados.'
  },
  {
    id: 'nuvem-b1-q4', block: 1,
    question: 'No modelo de serviço SaaS (Software as a Service), o usuário normalmente',
    options: [
      'controla diretamente o hardware do datacenter.',
      'utiliza um aplicativo disponibilizado pelo provedor, geralmente por navegador ou app.',
      'recebe apenas componentes físicos para montar um computador.',
      'instala e mantém todo o ambiente de virtualização.',
      'administra fisicamente os servidores e a infraestrutura de rede.'
    ],
    answer: 'B',
    explanation: 'SaaS disponibiliza um software pronto para utilização, geralmente acessado por navegador ou aplicativo.'
  },
  {
    id: 'nuvem-b1-q5', block: 1,
    question: 'O modelo IaaS (Infrastructure as a Service) oferece, em linhas gerais',
    options: [
      'recursos de infraestrutura computacional, como máquinas virtuais, armazenamento e redes.',
      'exclusivamente ferramentas para criação de apresentações.',
      'apenas contas de correio eletrônico.',
      'somente aplicativos prontos para edição de textos.',
      'serviços sem qualquer possibilidade de configuração.'
    ],
    answer: 'A',
    explanation: 'IaaS oferece recursos de infraestrutura, como máquinas virtuais, armazenamento e redes.'
  },
  {
    id: 'nuvem-b1-q6', block: 1,
    question: 'No modelo PaaS (Platform as a Service), o provedor disponibiliza',
    options: [
      'apenas espaço físico para guardar equipamentos.',
      'uma plataforma para desenvolver, executar e gerenciar aplicações, sem administrar toda a infraestrutura subjacente.',
      'um sistema de impressão local.',
      'somente arquivos compactados.',
      'um navegador sem acesso à internet.'
    ],
    answer: 'B',
    explanation: 'PaaS oferece uma plataforma para desenvolvimento e execução de aplicações, abstraindo parte da infraestrutura.'
  },
  {
    id: 'nuvem-b1-q7', block: 1,
    question: 'Uma nuvem pública é caracterizada por',
    options: [
      'ser necessariamente gratuita e sem autenticação.',
      'não permitir contratação de capacidade adicional.',
      'ser utilizada exclusivamente por um único funcionário.',
      'recursos oferecidos por um provedor para uso de diferentes clientes, com isolamento lógico entre eles.',
      'funcionar apenas dentro de uma residência.'
    ],
    answer: 'D',
    explanation: 'A nuvem pública oferece recursos a diferentes clientes, mantendo isolamento lógico entre os ambientes.'
  },
  {
    id: 'nuvem-b1-q8', block: 1,
    question: 'Uma nuvem privada é uma infraestrutura de nuvem',
    options: [
      'necessariamente gratuita.',
      'sem qualquer controle de acesso.',
      'dedicada ao uso exclusivo de uma organização ou entidade.',
      'sempre hospedada no computador pessoal do usuário.',
      'que não pode utilizar virtualização.'
    ],
    answer: 'C',
    explanation: 'A nuvem privada é destinada ao uso exclusivo de uma organização ou entidade.'
  },
  {
    id: 'nuvem-b1-q9', block: 1,
    question: 'A nuvem híbrida envolve',
    options: [
      'a instalação de dois sistemas operacionais em um computador.',
      'o uso simultâneo de dois navegadores.',
      'a utilização exclusiva de mídias removíveis.',
      'a ausência de comunicação entre ambientes.',
      'a integração ou combinação de ambientes de nuvem distintos, como público e privado.'
    ],
    answer: 'E',
    explanation: 'A nuvem híbrida combina ou integra ambientes de nuvem diferentes, como os modelos público e privado.'
  },
  {
    id: 'nuvem-b1-q10', block: 1,
    question: 'A elasticidade em computação em nuvem refere-se à capacidade de',
    options: [
      'transformar automaticamente arquivos em documentos públicos.',
      'dispensar políticas de segurança.',
      'impedir alterações nos recursos contratados.',
      'ajustar recursos computacionais conforme a demanda.',
      'eliminar a necessidade de monitoramento.'
    ],
    answer: 'D',
    explanation: 'Elasticidade é a capacidade de ampliar ou reduzir recursos computacionais conforme a necessidade.'
  },

  // BLOCO 2 – ARMAZENAMENTO, SINCRONIZAÇÃO E BACKUP

  {
    id: 'nuvem-b2-q1', block: 2,
    question: 'A sincronização de arquivos entre dispositivos conectados à nuvem tem como objetivo',
    options: [
      'apagar automaticamente todas as versões anteriores.',
      'converter documentos em arquivos executáveis.',
      'impedir o acesso por outros dispositivos.',
      'substituir o sistema operacional.',
      'manter arquivos ou alterações correspondentes entre locais sincronizados.'
    ],
    answer: 'E',
    explanation: 'A sincronização busca manter arquivos e alterações correspondentes entre os locais vinculados ao serviço.'
  },
  {
    id: 'nuvem-b2-q2', block: 2,
    question: 'Quando um arquivo é sincronizado em uma pasta vinculada a um serviço de nuvem, uma alteração local pode',
    options: [
      'desativar a conta do usuário.',
      'ser enviada ao serviço e refletida nos demais dispositivos sincronizados.',
      'ser transformada obrigatoriamente em cópia impressa.',
      'ser ignorada em todas as circunstâncias.',
      'formatar o dispositivo remoto.'
    ],
    answer: 'B',
    explanation: 'Uma alteração local pode ser enviada à nuvem e atualizada nos outros dispositivos sincronizados.'
  },
  {
    id: 'nuvem-b2-q3', block: 2,
    question: 'O backup em nuvem consiste em',
    options: [
      'eliminar a necessidade de recuperação de dados.',
      'sincronizar obrigatoriamente todos os arquivos sem histórico.',
      'substituir a senha da conta.',
      'manter uma cópia de segurança dos dados em infraestrutura remota.',
      'compartilhar publicamente os documentos.'
    ],
    answer: 'D',
    explanation: 'Backup em nuvem é uma cópia de segurança mantida em infraestrutura remota para possibilitar a recuperação dos dados.'
  },
  {
    id: 'nuvem-b2-q4', block: 2,
    question: 'A sincronização não deve ser confundida com backup porque',
    options: [
      'uma exclusão ou alteração indesejada pode ser propagada aos dispositivos sincronizados.',
      'sincronização impede a edição de documentos.',
      'sincronização nunca transmite arquivos pela internet.',
      'backup não pode ser armazenado remotamente.',
      'backup serve apenas para compartilhar links.'
    ],
    answer: 'A',
    explanation: 'Uma exclusão ou alteração indevida pode ser replicada pela sincronização. O backup deve oferecer uma cópia de segurança para recuperação.'
  },
  {
    id: 'nuvem-b2-q5', block: 2,
    question: 'O versionamento de arquivos permite',
    options: [
      'substituir a autenticação multifator.',
      'tornar todos os arquivos públicos.',
      'impedir que um documento seja modificado.',
      'recuperar ou consultar versões anteriores de um arquivo, quando o serviço oferece esse recurso.',
      'eliminar a necessidade de cópias de segurança.'
    ],
    answer: 'D',
    explanation: 'O versionamento permite consultar ou recuperar versões anteriores de um arquivo, quando disponível.'
  },
  {
    id: 'nuvem-b2-q6', block: 2,
    question: 'A lixeira de um serviço de armazenamento em nuvem pode',
    options: [
      'funcionar como backup permanente e ilimitado.',
      'compartilhar os arquivos automaticamente.',
      'manter temporariamente itens excluídos, permitindo sua restauração dentro das regras do serviço.',
      'impedir que o usuário exclua arquivos.',
      'armazenar exclusivamente arquivos executáveis.'
    ],
    answer: 'C',
    explanation: 'A lixeira pode manter arquivos excluídos temporariamente, permitindo sua restauração conforme as regras do serviço.'
  },
  {
    id: 'nuvem-b2-q7', block: 2,
    question: 'Uma vantagem do armazenamento em nuvem para equipes é',
    options: [
      'dispensar o controle de versões.',
      'eliminar a necessidade de conexão.',
      'possibilitar acesso a arquivos compartilhados conforme permissões definidas.',
      'impedir o trabalho simultâneo.',
      'garantir que todos possam editar qualquer documento.'
    ],
    answer: 'C',
    explanation: 'A nuvem permite que equipes acessem arquivos compartilhados, respeitando as permissões estabelecidas.'
  },
  {
    id: 'nuvem-b2-q8', block: 2,
    question: 'Ao escolher um serviço de nuvem, é importante verificar',
    options: [
      'apenas o número de ícones do aplicativo.',
      'capacidade, custos, segurança, disponibilidade, privacidade e condições de uso.',
      'somente a cor da interface.',
      'se permite compartilhar tudo publicamente.',
      'se o serviço dispensa senha.'
    ],
    answer: 'B',
    explanation: 'A escolha deve considerar capacidade, custos, segurança, disponibilidade, privacidade e condições de uso.'
  },
  {
    id: 'nuvem-b2-q9', block: 2,
    question: 'A disponibilidade de arquivos na nuvem em modo offline depende',
    options: [
      'de o arquivo ou pasta ter sido disponibilizado para acesso offline previamente.',
      'de o provedor estar sempre desconectado.',
      'de o usuário excluir o aplicativo.',
      'da ausência de armazenamento local.',
      'de a conta não possuir autenticação.'
    ],
    answer: 'A',
    explanation: 'Para acessar arquivos offline, geralmente é necessário disponibilizá-los previamente para uso sem conexão.'
  },
  {
    id: 'nuvem-b2-q10', block: 2,
    question: 'Uma cópia de segurança adequada deve, preferencialmente',
    options: [
      'ser mantida somente enquanto o computador estiver ligado.',
      'ser substituída por uma pasta sincronizada sem histórico.',
      'permanecer apenas no mesmo dispositivo original.',
      'ser acessível a qualquer pessoa sem controle.',
      'ser testada periodicamente quanto à possibilidade de restauração.'
    ],
    answer: 'E',
    explanation: 'Testar periodicamente a restauração permite verificar se o backup realmente pode recuperar os dados.'
  },

  // BLOCO 3 – COMPARTILHAMENTO E COLABORAÇÃO NA NUVEM

  {
    id: 'nuvem-b3-q1', block: 3,
    question: 'Ao compartilhar um documento por link, o proprietário pode, conforme o serviço',
    options: [
      'definir quem pode acessar e quais ações são permitidas.',
      'eliminar a necessidade de permissões.',
      'garantir que o link nunca seja encaminhado a terceiros.',
      'impedir qualquer acesso por usuários autorizados.',
      'transformar automaticamente o documento em arquivo local.'
    ],
    answer: 'A',
    explanation: 'O proprietário pode configurar os usuários autorizados e as permissões de acesso, como visualização ou edição.'
  },
  {
    id: 'nuvem-b3-q2', block: 3,
    question: 'A permissão de visualização normalmente permite ao destinatário',
    options: [
      'modificar as permissões de todos os usuários.',
      'excluir o arquivo da conta do proprietário.',
      'alterar livremente o conteúdo original.',
      'transferir a propriedade automaticamente.',
      'abrir e consultar o arquivo, sem necessariamente poder editá-lo.'
    ],
    answer: 'E',
    explanation: 'A permissão de visualização permite consultar o conteúdo, mas não concede necessariamente autorização para modificá-lo.'
  },
  {
    id: 'nuvem-b3-q3', block: 3,
    question: 'A permissão de edição concede ao usuário autorizado a possibilidade de',
    options: [
      'alterar o conteúdo do documento, conforme as regras do serviço.',
      'apenas visualizar o nome do arquivo.',
      'desativar o serviço de nuvem.',
      'baixar o arquivo, mas nunca modificá-lo.',
      'excluir a conta do proprietário.'
    ],
    answer: 'A',
    explanation: 'A permissão de edição autoriza o usuário a modificar o conteúdo do documento, conforme as regras do serviço.'
  },
  {
    id: 'nuvem-b3-q4', block: 3,
    question: 'Compartilhar um arquivo com acesso público por link significa que',
    options: [
      'o documento deixa de ocupar espaço.',
      'o acesso exige necessariamente convite individual.',
      'somente o proprietário poderá visualizá-lo.',
      'qualquer pessoa que obtenha o link poderá acessar conforme as permissões configuradas.',
      'o link não pode ser copiado.'
    ],
    answer: 'D',
    explanation: 'O acesso público por link pode permitir que qualquer pessoa que obtenha o endereço acesse o arquivo, respeitando as permissões configuradas.'
  },
  {
    id: 'nuvem-b3-q5', block: 3,
    question: 'O princípio do menor privilégio recomenda',
    options: [
      'utilizar sempre links públicos.',
      'compartilhar senhas para facilitar a colaboração.',
      'fornecer acesso de administrador a todos.',
      'conceder a cada usuário apenas as permissões necessárias à sua atividade.',
      'desativar registros de atividade.'
    ],
    answer: 'D',
    explanation: 'O menor privilégio limita o acesso ao necessário para que cada usuário execute suas atividades.'
  },
  {
    id: 'nuvem-b3-q6', block: 3,
    question: 'A colaboração em tempo real em documentos na nuvem permite',
    options: [
      'dispensar conexão durante toda a atividade.',
      'que diferentes usuários trabalhem simultaneamente, conforme permissões e recursos disponíveis.',
      'impedir que mais de uma pessoa acesse o arquivo.',
      'transformar automaticamente o documento em PDF.',
      'eliminar todas as alterações feitas por colaboradores.'
    ],
    answer: 'B',
    explanation: 'A colaboração em tempo real permite que diferentes usuários trabalhem simultaneamente, conforme os recursos e permissões do serviço.'
  },
  {
    id: 'nuvem-b3-q7', block: 3,
    question: 'O histórico de atividades de um arquivo compartilhado pode auxiliar',
    options: [
      'a substituir cópias de segurança.',
      'a ocultar o nome dos colaboradores.',
      'a impedir qualquer edição futura.',
      'a aumentar a capacidade física do disco.',
      'a identificar alterações e ações realizadas por usuários, quando o serviço registra essas informações.'
    ],
    answer: 'E',
    explanation: 'O histórico de atividades pode registrar alterações e ações dos usuários, facilitando o acompanhamento do documento.'
  },
  {
    id: 'nuvem-b3-q8', block: 3,
    question: 'Ao encerrar a colaboração com uma pessoa, o proprietário deve',
    options: [
      'compartilhar a senha da conta.',
      'publicar o arquivo para todos.',
      'revisar e, se necessário, remover as permissões concedidas.',
      'manter necessariamente todas as permissões.',
      'apagar sua própria conta.'
    ],
    answer: 'C',
    explanation: 'É importante revisar e remover permissões que deixaram de ser necessárias.'
  },
  {
    id: 'nuvem-b3-q9', block: 3,
    question: 'A transferência de propriedade de um arquivo na nuvem',
    options: [
      'garante que o arquivo será apagado.',
      'altera o responsável principal pelo arquivo, conforme regras e limitações do serviço.',
      'é idêntica a copiar o link.',
      'não afeta a administração do documento.',
      'torna o arquivo obrigatoriamente público.'
    ],
    answer: 'B',
    explanation: 'A transferência de propriedade altera o responsável principal pelo arquivo, conforme as regras do serviço.'
  },
  {
    id: 'nuvem-b3-q10', block: 3,
    question: 'Um link com prazo de validade, quando oferecido pelo serviço, pode',
    options: [
      'impedir a leitura durante o período definido.',
      'eliminar a necessidade de permissões.',
      'limitar temporalmente o acesso ao conteúdo compartilhado.',
      'dispensar autenticação em qualquer situação.',
      'alterar o conteúdo original.'
    ],
    answer: 'C',
    explanation: 'O prazo de validade permite limitar temporalmente o acesso ao conteúdo compartilhado.'
  },

  // BLOCO 4 – PRINCIPAIS SERVIÇOS E FERRAMENTAS DE NUVEM

  {
    id: 'nuvem-b4-q1', block: 4,
    question: 'O Google Drive é um serviço que permite',
    options: [
      'administrar redes locais sem internet.',
      'criar somente contas de e-mail.',
      'substituir todos os sistemas operacionais.',
      'gerenciar exclusivamente dispositivos físicos.',
      'armazenar, organizar e compartilhar arquivos na nuvem.'
    ],
    answer: 'E',
    explanation: 'O Google Drive é um serviço de armazenamento, organização e compartilhamento de arquivos na nuvem.'
  },
  {
    id: 'nuvem-b4-q2', block: 4,
    question: 'O Microsoft OneDrive está integrado ao ecossistema Microsoft e permite',
    options: [
      'armazenar dados apenas em CDs.',
      'substituir o Microsoft Word por um antivírus.',
      'impedir o compartilhamento de pastas.',
      'armazenar arquivos online e sincronizá-los entre dispositivos.',
      'gerenciar exclusivamente impressoras.'
    ],
    answer: 'D',
    explanation: 'O OneDrive permite armazenar arquivos online e sincronizá-los entre dispositivos.'
  },
  {
    id: 'nuvem-b4-q3', block: 4,
    question: 'O Dropbox é conhecido principalmente por oferecer',
    options: [
      'um serviço de videoconferência exclusivamente.',
      'um sistema operacional para servidores.',
      'armazenamento, sincronização e compartilhamento de arquivos.',
      'um mecanismo de busca acadêmica.',
      'um protocolo de correio eletrônico.'
    ],
    answer: 'C',
    explanation: 'O Dropbox é um serviço voltado ao armazenamento, sincronização e compartilhamento de arquivos.'
  },
  {
    id: 'nuvem-b4-q4', block: 4,
    question: 'Em serviços como Google Drive e OneDrive, documentos podem ser',
    options: [
      'compartilhados sem qualquer controle.',
      'convertidos automaticamente em programas executáveis.',
      'editados colaborativamente por ferramentas integradas, conforme o tipo de arquivo e as permissões.',
      'acessados apenas em computadores sem navegador.',
      'modificados somente pelo administrador do datacenter.'
    ],
    answer: 'C',
    explanation: 'Esses serviços podem permitir edição colaborativa por ferramentas integradas, respeitando o tipo de arquivo e as permissões.'
  },
  {
    id: 'nuvem-b4-q5', block: 4,
    question: 'O armazenamento em nuvem oferecido por serviços de e-mail pode ser utilizado para',
    options: [
      'guardar anexos e outros arquivos associados à conta, conforme a capacidade disponível.',
      'eliminar todas as mensagens recebidas.',
      'substituir o endereço eletrônico do remetente.',
      'desativar filtros antispam.',
      'alterar o protocolo SMTP.'
    ],
    answer: 'A',
    explanation: 'Serviços de e-mail podem oferecer espaço em nuvem para anexos e outros arquivos associados à conta.'
  },
  {
    id: 'nuvem-b4-q6', block: 4,
    question: 'Uma aplicação de armazenamento em nuvem acessada pelo navegador',
    options: [
      'pode permitir operações de envio, download, organização e compartilhamento de arquivos.',
      'funciona apenas em rede local sem internet.',
      'impede o uso de dispositivos móveis.',
      'não pode utilizar criptografia.',
      'exige sempre instalação de um sistema operacional específico.'
    ],
    answer: 'A',
    explanation: 'Aplicações de armazenamento em nuvem acessadas pelo navegador podem oferecer envio, download, organização e compartilhamento.'
  },
  {
    id: 'nuvem-b4-q7', block: 4,
    question: 'O envio (upload) de um arquivo para a nuvem corresponde a',
    options: [
      'baixar o arquivo do servidor para o computador.',
      'transferir o arquivo do dispositivo do usuário para o serviço remoto.',
      'renomear o arquivo local.',
      'imprimir o documento.',
      'excluir o arquivo remoto.'
    ],
    answer: 'B',
    explanation: 'Upload é o envio de um arquivo do dispositivo do usuário para um serviço remoto.'
  },
  {
    id: 'nuvem-b4-q8', block: 4,
    question: 'O download de um arquivo armazenado na nuvem corresponde a',
    options: [
      'compartilhar automaticamente com todos os contatos.',
      'excluir a versão original.',
      'enviá-lo do computador para o servidor.',
      'transferi-lo do serviço remoto para o dispositivo do usuário.',
      'alterar suas permissões.'
    ],
    answer: 'D',
    explanation: 'Download é a transferência de um arquivo do serviço remoto para o dispositivo do usuário.'
  },
  {
    id: 'nuvem-b4-q9', block: 4,
    question: 'A sincronização seletiva, quando disponível, permite',
    options: [
      'eliminar versões anteriores.',
      'escolher quais pastas ou arquivos serão mantidos sincronizados no dispositivo.',
      'compartilhar arquivos sem autorização.',
      'desativar a autenticação da conta.',
      'sincronizar obrigatoriamente todo o conteúdo da conta.'
    ],
    answer: 'B',
    explanation: 'A sincronização seletiva permite escolher quais arquivos ou pastas serão mantidos sincronizados no dispositivo.'
  },
  {
    id: 'nuvem-b4-q10', block: 4,
    question: 'A capacidade gratuita oferecida por um serviço de nuvem',
    options: [
      'não pode ser alterada pelo provedor.',
      'dispensa a leitura dos termos de uso.',
      'é necessariamente ilimitada.',
      'garante a recuperação de qualquer arquivo excluído.',
      'pode ser limitada, com opções de ampliação mediante contratação ou condições específicas.'
    ],
    answer: 'E',
    explanation: 'A capacidade gratuita pode ser limitada, e alguns serviços oferecem planos ou condições para ampliá-la.'
  },

  // BLOCO 5 – SEGURANÇA, PRIVACIDADE E CONTINUIDADE DOS DADOS

  {
    id: 'nuvem-b5-q1', block: 5,
    question: 'Uma medida recomendada para proteger uma conta de armazenamento em nuvem é',
    options: [
      'reutilizar a mesma senha em todos os serviços.',
      'compartilhar credenciais por mensagens abertas.',
      'utilizar links públicos para arquivos pessoais.',
      'utilizar senha forte e autenticação multifator, quando disponível.',
      'desativar notificações de acesso.'
    ],
    answer: 'D',
    explanation: 'Senhas fortes e autenticação multifator aumentam a proteção contra acessos não autorizados.'
  },
  {
    id: 'nuvem-b5-q2', block: 5,
    question: 'A autenticação multifator aumenta a segurança porque',
    options: [
      'substitui todos os mecanismos de controle de acesso.',
      'exige mais de uma evidência ou fator para confirmar a identidade do usuário.',
      'impede a recuperação de conta.',
      'permite que qualquer pessoa acesse a conta.',
      'elimina a necessidade de senha em qualquer serviço.'
    ],
    answer: 'B',
    explanation: 'A autenticação multifator exige mais de um fator ou evidência para confirmar a identidade do usuário.'
  },
  {
    id: 'nuvem-b5-q3', block: 5,
    question: 'Um risco associado ao compartilhamento indevido de links é',
    options: [
      'aumento automático da capacidade contratada.',
      'eliminação de versões antigas.',
      'redução do tamanho dos arquivos.',
      'acesso não autorizado a informações que deveriam permanecer restritas.',
      'melhoria da criptografia.'
    ],
    answer: 'D',
    explanation: 'Links compartilhados indevidamente podem permitir que pessoas não autorizadas acessem informações restritas.'
  },
  {
    id: 'nuvem-b5-q4', block: 5,
    question: 'A criptografia de dados armazenados ou transmitidos na nuvem tem como objetivo',
    options: [
      'impedir qualquer falha de disponibilidade.',
      'garantir que o conteúdo seja verdadeiro.',
      'proteger a confidencialidade dos dados por meio de transformação criptográfica.',
      'dispensar controles de acesso.',
      'garantir que o usuário nunca perca a senha.'
    ],
    answer: 'C',
    explanation: 'A criptografia transforma os dados de forma que seu conteúdo fique protegido contra leitura não autorizada.'
  },
  {
    id: 'nuvem-b5-q5', block: 5,
    question: 'Antes de armazenar informações pessoais ou institucionais na nuvem, é importante',
    options: [
      'avaliar políticas de privacidade, permissões, requisitos legais e regras da organização.',
      'utilizar qualquer serviço gratuito sem avaliação.',
      'tornar os arquivos públicos por padrão.',
      'compartilhar credenciais com colegas.',
      'desconsiderar a classificação da informação.'
    ],
    answer: 'A',
    explanation: 'É necessário avaliar privacidade, permissões, requisitos legais e regras institucionais antes de armazenar informações.'
  },
  {
    id: 'nuvem-b5-q6', block: 5,
    question: 'Um ataque de phishing relacionado a serviços de nuvem pode ocorrer por meio de',
    options: [
      'página falsa que imita o serviço para capturar credenciais.',
      'cópia de segurança criptografada.',
      'sincronização offline.',
      'mensagem legítima de atualização verificada.',
      'compartilhamento autorizado pelo proprietário.'
    ],
    answer: 'A',
    explanation: 'O phishing pode utilizar páginas falsas que imitam serviços legítimos para capturar senhas e credenciais.'
  },
  {
    id: 'nuvem-b5-q7', block: 5,
    question: 'A exclusão de um arquivo na nuvem',
    options: [
      'impede qualquer restauração por administrador.',
      'não pode ser revertida em nenhum serviço.',
      'sempre elimina todas as cópias imediatamente.',
      'remove automaticamente o arquivo de todos os backups externos.',
      'pode enviar o item à lixeira ou permitir recuperação por prazo limitado, conforme o serviço.'
    ],
    answer: 'E',
    explanation: 'Dependendo do serviço, o arquivo excluído pode permanecer na lixeira ou ser recuperado por um período limitado.'
  },
  {
    id: 'nuvem-b5-q8', block: 5,
    question: 'A continuidade do acesso aos dados na nuvem depende, entre outros fatores,',
    options: [
      'somente da marca do computador.',
      'da utilização obrigatória de mídia óptica.',
      'da cor da interface do serviço.',
      'exclusivamente da quantidade de arquivos.',
      'da disponibilidade do provedor, conectividade, credenciais e condições contratuais.'
    ],
    answer: 'E',
    explanation: 'O acesso depende da disponibilidade do provedor, da conexão, das credenciais e das condições do serviço contratado.'
  },
  {
    id: 'nuvem-b5-q9', block: 5,
    question: 'Em ambiente institucional, o compartilhamento de documentos deve respeitar',
    options: [
      'a ausência de registro das atividades.',
      'a divulgação irrestrita de todos os documentos.',
      'as políticas de segurança, classificação da informação e autorização de acesso.',
      'a preferência individual por links públicos.',
      'a utilização de contas pessoais para qualquer dado.'
    ],
    answer: 'C',
    explanation: 'O compartilhamento institucional deve seguir as políticas de segurança, a classificação da informação e as autorizações de acesso.'
  },
  {
    id: 'nuvem-b5-q10', block: 5,
    question: 'Uma prática adequada para reduzir riscos no uso de serviços de nuvem é',
    options: [
      'usar links sem restrição para dados sigilosos.',
      'revisar periodicamente dispositivos conectados, sessões ativas e permissões de compartilhamento.',
      'desativar atualizações do aplicativo.',
      'manter senhas anotadas junto ao computador.',
      'ignorar alertas de login.'
    ],
    answer: 'B',
    explanation: 'A revisão de dispositivos, sessões e permissões ajuda a identificar acessos e compartilhamentos que não deveriam permanecer ativos.'
  }

];

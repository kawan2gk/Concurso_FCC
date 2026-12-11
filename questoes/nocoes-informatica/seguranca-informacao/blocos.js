
window.QUESTION_SETS = window.QUESTION_SETS || {};

window.QUESTION_SETS['seguranca-informacao'] = [

  // BLOCO 1 – PRINCÍPIOS E FUNDAMENTOS

  {
    id: 'seguranca-b1-q1', block: 1,
    question: 'A segurança da informação busca proteger dados e sistemas. A tríade clássica de princípios é formada por:',
    options: [
      'Privacidade, portabilidade e interoperabilidade.',
      'Identificação, autorização e auditoria.',
      'Autenticidade, publicidade e redundância.',
      'Legalidade, eficiência e economicidade.',
      'Confidencialidade, integridade e disponibilidade.'
    ],
    answer: 'E',
    explanation: 'A tríade CID reúne confidencialidade, integridade e disponibilidade.'
  },
  {
    id: 'seguranca-b1-q2', block: 1,
    question: 'O princípio da confidencialidade está relacionado à garantia de que:',
    options: [
      'As informações sejam acessadas somente por pessoas ou entidades autorizadas.',
      'Os dados sejam eliminados após o uso.',
      'As informações sejam alteradas apenas por usuários autorizados.',
      'Toda operação seja registrada em log.',
      'Os dados permaneçam sempre disponíveis.'
    ],
    answer: 'A',
    explanation: 'Confidencialidade significa restringir o acesso às informações aos usuários autorizados.'
  },
  {
    id: 'seguranca-b1-q3', block: 1,
    question: 'Quando um arquivo é modificado sem autorização, há comprometimento principalmente da:',
    options: [
      'Confidencialidade.',
      'Integridade.',
      'Escalabilidade.',
      'Usabilidade.',
      'Disponibilidade.'
    ],
    answer: 'B',
    explanation: 'A integridade protege a exatidão e a consistência dos dados contra alterações indevidas.'
  },
  {
    id: 'seguranca-b1-q4', block: 1,
    question: 'Um sistema fica indisponível devido a uma falha ou ataque. O princípio diretamente afetado é o da:',
    options: [
      'Confidencialidade.',
      'Autenticidade.',
      'Integridade.',
      'Disponibilidade.',
      'Irretratabilidade.'
    ],
    answer: 'D',
    explanation: 'Disponibilidade é a garantia de acesso aos sistemas e dados quando necessários.'
  },
  {
    id: 'seguranca-b1-q5', block: 1,
    question: 'A autenticidade permite:',
    options: [
      'Garantir que a informação esteja sempre acessível.',
      'Substituir a necessidade de autorização.',
      'Impedir qualquer cópia de arquivo.',
      'Garantir que um sistema não apresente falhas.',
      'Verificar a identidade de uma pessoa ou a origem de uma informação.'
    ],
    answer: 'E',
    explanation: 'Autenticidade permite verificar a identidade ou a origem de uma informação.'
  },
  {
    id: 'seguranca-b1-q6', block: 1,
    question: 'Em segurança da informação, não repúdio significa:',
    options: [
      'Garantia de que todos os dados sejam públicos.',
      'Ocultação da identidade de quem realizou uma operação.',
      'Impossibilidade de negar uma ação ou autoria que possa ser comprovada.',
      'Eliminação automática de mensagens antigas.',
      'Impedimento de acesso físico ao computador.'
    ],
    answer: 'C',
    explanation: 'Não repúdio busca impedir que alguém negue uma ação ou autoria que possa ser comprovada.'
  },
  {
    id: 'seguranca-b1-q7', block: 1,
    question: 'Uma vulnerabilidade é:',
    options: [
      'Um evento que necessariamente causa prejuízo.',
      'Uma fragilidade que pode ser explorada por uma ameaça.',
      'O valor financeiro de um ativo.',
      'Um registro de auditoria.',
      'Uma medida de proteção instalada no sistema.'
    ],
    answer: 'B',
    explanation: 'Vulnerabilidade é uma fragilidade que pode ser explorada por uma ameaça.'
  },
  {
    id: 'seguranca-b1-q8', block: 1,
    question: 'O risco de segurança da informação resulta, em termos gerais, da combinação entre:',
    options: [
      'A velocidade da internet e a capacidade do processador.',
      'A quantidade de usuários e o tamanho da tela.',
      'A idade do equipamento e o tipo de sistema operacional.',
      'A probabilidade de ocorrência de um evento e seus impactos.',
      'O número de arquivos e a extensão utilizada.'
    ],
    answer: 'D',
    explanation: 'O risco considera a probabilidade de um evento e os impactos que ele pode causar.'
  },
  {
    id: 'seguranca-b1-q9', block: 1,
    question: 'Um ativo de informação pode ser entendido como:',
    options: [
      'Qualquer recurso que tenha valor para a organização e demande proteção.',
      'Exclusivamente um documento sigiloso em papel.',
      'Somente um computador conectado à internet.',
      'Apenas um programa antivírus.',
      'Somente equipamentos de armazenamento externo.'
    ],
    answer: 'A',
    explanation: 'Ativos incluem informações, sistemas, equipamentos e outros recursos de valor para a organização.'
  },
  {
    id: 'seguranca-b1-q10', block: 1,
    question: 'A política de segurança da informação tem como finalidade principal:',
    options: [
      'Permitir acesso irrestrito aos dados institucionais.',
      'Substituir todos os controles técnicos por orientações verbais.',
      'Definir diretrizes, responsabilidades e regras para proteger informações e recursos.',
      'Eliminar a necessidade de treinamento dos usuários.',
      'Garantir que incidentes nunca ocorram.'
    ],
    answer: 'C',
    explanation: 'A política estabelece diretrizes e responsabilidades para proteger informações e recursos.'
  },

  // BLOCO 2 – AMEAÇAS, MALWARE E ENGENHARIA SOCIAL

  {
    id: 'seguranca-b2-q1', block: 2,
    question: 'Malware é um termo utilizado para designar:',
    options: [
      'Um sistema operacional de código aberto.',
      'Um mecanismo de cópia de segurança.',
      'Software malicioso desenvolvido para comprometer sistemas ou dados.',
      'Um protocolo de comunicação criptografada.',
      'Qualquer equipamento conectado a uma rede.'
    ],
    answer: 'C',
    explanation: 'Malware é a denominação geral para programas maliciosos.'
  },
  {
    id: 'seguranca-b2-q2', block: 2,
    question: 'Um vírus de computador caracteriza-se, tipicamente, por:',
    options: [
      'Atuar exclusivamente por meio de mensagens de e-mail legítimas.',
      'Ser um dispositivo físico de monitoramento.',
      'Anexar-se a arquivos ou programas e executar sua ação quando estes são acionados.',
      'Impedir toda forma de conexão à internet.',
      'Propagar-se necessariamente sem qualquer ação do usuário ou programa hospedeiro.'
    ],
    answer: 'C',
    explanation: 'O vírus tradicional associa-se a um arquivo ou programa hospedeiro para executar sua ação.'
  },
  {
    id: 'seguranca-b2-q3', block: 2,
    question: 'Um worm (verme) diferencia-se de um vírus tradicional porque:',
    options: [
      'Depende sempre de um arquivo hospedeiro para se replicar.',
      'Não é considerado software malicioso.',
      'É uma ferramenta legítima de backup.',
      'Pode se autorreplicar e se propagar por redes sem depender de um arquivo hospedeiro.',
      'É utilizado apenas para criptografar arquivos.'
    ],
    answer: 'D',
    explanation: 'Worms podem se autorreplicar e se propagar por redes sem depender de um arquivo hospedeiro.'
  },
  {
    id: 'seguranca-b2-q4', block: 2,
    question: 'Um cavalo de Troia (trojan) é um programa que:',
    options: [
      'Protege o computador contra acesso remoto.',
      'Sempre se replica automaticamente pela rede.',
      'Apenas exibe anúncios sem executar outras ações.',
      'Se apresenta como legítimo ou útil, mas contém funções maliciosas.',
      'É empregado para verificar a integridade de arquivos.'
    ],
    answer: 'D',
    explanation: 'O trojan disfarça sua natureza maliciosa apresentando-se como um programa legítimo ou útil.'
  },
  {
    id: 'seguranca-b2-q5', block: 2,
    question: 'Ransomware é um tipo de malware que normalmente:',
    options: [
      'Criptografa ou bloqueia dados e exige pagamento para tentar restaurar o acesso.',
      'Corrige vulnerabilidades do sistema.',
      'Aumenta a velocidade de processamento.',
      'Remove exclusivamente arquivos temporários.',
      'Monitora a temperatura do processador.'
    ],
    answer: 'A',
    explanation: 'Ransomware pode bloquear ou criptografar dados e exigir pagamento para tentar devolver o acesso.'
  },
  {
    id: 'seguranca-b2-q6', block: 2,
    question: 'Spyware tem como característica:',
    options: [
      'Bloquear conexões de rede não autorizadas por regra.',
      'Monitorar atividades e coletar informações do usuário sem consentimento adequado.',
      'Validar certificados digitais.',
      'Realizar cópias de segurança agendadas.',
      'Atualizar automaticamente o sistema operacional.'
    ],
    answer: 'B',
    explanation: 'Spyware monitora atividades e coleta informações do usuário sem consentimento adequado.'
  },
  {
    id: 'seguranca-b2-q7', block: 2,
    question: 'Um keylogger é utilizado para:',
    options: [
      'Registrar as teclas digitadas, podendo capturar senhas e outras informações.',
      'Criptografar o tráfego de uma rede Wi-Fi.',
      'Gerenciar permissões de pastas.',
      'Identificar arquivos duplicados.',
      'Verificar a validade de certificados.'
    ],
    answer: 'A',
    explanation: 'Keylogger registra as teclas digitadas e pode capturar informações sensíveis.'
  },
  {
    id: 'seguranca-b2-q8', block: 2,
    question: 'Phishing é uma fraude que procura:',
    options: [
      'Bloquear tentativas de conexão suspeitas.',
      'Atualizar programas automaticamente.',
      'Melhorar a autenticação por múltiplos fatores.',
      'Compactar anexos de e-mail.',
      'Induzir a vítima a revelar dados ou executar ações por meio de mensagens ou páginas falsas.'
    ],
    answer: 'E',
    explanation: 'Phishing utiliza mensagens e páginas falsas para enganar a vítima e obter informações ou induzir ações.'
  },
  {
    id: 'seguranca-b2-q9', block: 2,
    question: 'Na engenharia social, o atacante explora principalmente:',
    options: [
      'A criptografia de chave pública.',
      'Comportamentos humanos, confiança, medo ou senso de urgência.',
      'A capacidade de processamento do equipamento.',
      'Falhas exclusivamente físicas nos cabos de rede.',
      'A largura de banda do provedor de internet.'
    ],
    answer: 'B',
    explanation: 'Engenharia social explora fatores humanos, como confiança, medo e urgência.'
  },
  {
    id: 'seguranca-b2-q10', block: 2,
    question: 'Uma mensagem inesperada exige que o usuário informe imediatamente sua senha por um link. A conduta mais segura é:',
    options: [
      'Desativar o antivírus antes de abrir a página.',
      'Responder à mensagem solicitando confirmação da senha.',
      'Clicar no link para verificar a solicitação.',
      'Encaminhar a mensagem a todos os contatos.',
      'Não fornecer a senha e confirmar a solicitação por canal oficial independente.'
    ],
    answer: 'E',
    explanation: 'Não se deve fornecer senhas por links suspeitos. A solicitação deve ser confirmada por um canal oficial independente.'
  },

  // BLOCO 3 – CONTROLES, AUTENTICAÇÃO E CRIPTOGRAFIA

  {
    id: 'seguranca-b3-q1', block: 3,
    question: 'O firewall tem como função principal:',
    options: [
      'Recuperar arquivos apagados da Lixeira.',
      'Criar cópias físicas de documentos.',
      'Garantir que todo conteúdo da internet seja confiável.',
      'Filtrar e controlar o tráfego de rede conforme regras de segurança.',
      'Substituir a autenticação dos usuários.'
    ],
    answer: 'D',
    explanation: 'Firewall filtra e controla o tráfego de rede conforme regras estabelecidas.'
  },
  {
    id: 'seguranca-b3-q2', block: 3,
    question: 'Um antivírus moderno pode:',
    options: [
      'Substituir atualizações do sistema operacional.',
      'Garantir proteção absoluta contra qualquer ameaça.',
      'Impedir que usuários cometam erros de engenharia social.',
      'Eliminar a necessidade de backups.',
      'Detectar, bloquear ou colocar em quarentena arquivos e comportamentos maliciosos.'
    ],
    answer: 'E',
    explanation: 'Antivírus pode detectar, bloquear ou colocar ameaças em quarentena, mas não garante proteção absoluta.'
  },
  {
    id: 'seguranca-b3-q3', block: 3,
    question: 'A autenticação é o processo de:',
    options: [
      'Verificar a identidade alegada por um usuário ou sistema.',
      'Registrar exclusivamente o endereço IP.',
      'Criptografar automaticamente todos os discos.',
      'Definir quais arquivos podem ser apagados.',
      'Determinar o valor financeiro de um ativo.'
    ],
    answer: 'A',
    explanation: 'Autenticação verifica se a identidade alegada pelo usuário ou sistema é válida.'
  },
  {
    id: 'seguranca-b3-q4', block: 3,
    question: 'A autorização corresponde à etapa de:',
    options: [
      'Criar uma cópia de segurança dos dados.',
      'Confirmar a identidade do usuário.',
      'Verificar a integridade de um arquivo baixado.',
      'Conceder ou negar permissões de acesso a recursos após a identificação/autenticação.',
      'Atualizar as definições do antivírus.'
    ],
    answer: 'D',
    explanation: 'Autorização define quais recursos o usuário pode acessar e quais ações pode realizar.'
  },
  {
    id: 'seguranca-b3-q5', block: 3,
    question: 'A autenticação multifator (MFA) exige:',
    options: [
      'Duas senhas iguais cadastradas pelo usuário.',
      'Dois ou mais fatores de categorias distintas para confirmar a identidade.',
      'O uso obrigatório de dois computadores.',
      'Apenas uma senha com muitos caracteres.',
      'Uma pergunta secreta em todos os acessos.'
    ],
    answer: 'B',
    explanation: 'MFA exige fatores de categorias distintas, como senha e dispositivo ou biometria.'
  },
  {
    id: 'seguranca-b3-q6', block: 3,
    question: 'São exemplos de categorias de fatores de autenticação:',
    options: [
      'Hardware, software e firmware.',
      'Arquivo, pasta e atalho.',
      'Texto, imagem e áudio.',
      'Nome, endereço e número de telefone.',
      'Algo que se sabe, algo que se possui e algo que se é.'
    ],
    answer: 'E',
    explanation: 'As categorias são conhecimento, posse e característica inerente ao usuário.'
  },
  {
    id: 'seguranca-b3-q7', block: 3,
    question: 'Uma senha forte deve, preferencialmente:',
    options: [
      'Ser curta e fácil de adivinhar.',
      'Ser compartilhada com colegas de confiança.',
      'Ser longa, única e difícil de prever, podendo ser armazenada em gerenciador confiável.',
      'Conter somente o nome do usuário.',
      'Ser reutilizada em todos os serviços para facilitar a memorização.'
    ],
    answer: 'C',
    explanation: 'Uma senha deve ser longa, única e difícil de prever. Gerenciadores confiáveis ajudam a armazená-la.'
  },
  {
    id: 'seguranca-b3-q8', block: 3,
    question: 'Na criptografia simétrica:',
    options: [
      'Os dados são apenas compactados.',
      'A mesma chave secreta é utilizada para cifrar e decifrar os dados.',
      'A chave de decifragem é sempre pública.',
      'Não há uso de chaves.',
      'São utilizadas duas chaves matematicamente relacionadas, uma pública e outra privada.'
    ],
    answer: 'B',
    explanation: 'Na criptografia simétrica, a mesma chave secreta é usada na cifragem e na decifragem.'
  },
  {
    id: 'seguranca-b3-q9', block: 3,
    question: 'Na criptografia assimétrica, utiliza-se:',
    options: [
      'Uma única chave secreta compartilhada por todos.',
      'Um certificado sem qualquer chave criptográfica.',
      'Um par de chaves relacionado: pública e privada.',
      'Somente funções de resumo (hash).',
      'Uma senha idêntica para todos os usuários.'
    ],
    answer: 'C',
    explanation: 'A criptografia assimétrica utiliza um par de chaves relacionadas: pública e privada.'
  },
  {
    id: 'seguranca-b3-q10', block: 3,
    question: 'Uma função hash criptográfica produz:',
    options: [
      'Um resumo de tamanho definido, usado, entre outras aplicações, para verificar integridade.',
      'Uma cópia reversível do conteúdo original.',
      'Uma chave privada automaticamente recuperável.',
      'Uma compactação que sempre reduz o tamanho do arquivo.',
      'Uma assinatura manuscrita digitalizada.'
    ],
    answer: 'A',
    explanation: 'Hash gera um resumo de tamanho definido que pode ser utilizado para verificar integridade.'
  },

  // BLOCO 4 – SEGURANÇA EM REDES, NAVEGAÇÃO E PROTEÇÃO DE DADOS

  {
    id: 'seguranca-b4-q1', block: 4,
    question: 'O protocolo HTTPS utiliza mecanismos de segurança para:',
    options: [
      'Proteger a comunicação entre navegador e servidor, incluindo criptografia e autenticação do servidor.',
      'Impedir que o usuário faça downloads.',
      'Substituir o sistema operacional.',
      'Garantir anonimato absoluto na internet.',
      'Garantir que o site não contenha conteúdo falso.'
    ],
    answer: 'A',
    explanation: 'HTTPS protege a comunicação entre navegador e servidor, mas não garante que o conteúdo seja verdadeiro.'
  },
  {
    id: 'seguranca-b4-q2', block: 4,
    question: 'A presença do cadeado ou do HTTPS no navegador indica, em geral, que:',
    options: [
      'O conteúdo do site é necessariamente verdadeiro e confiável.',
      'O usuário está protegido contra qualquer golpe.',
      'O computador está livre de malware.',
      'O site pertence obrigatoriamente ao governo.',
      'A conexão utiliza proteção criptográfica, mas isso não garante que o site seja honesto.'
    ],
    answer: 'E',
    explanation: 'HTTPS protege a conexão, mas sites fraudulentos também podem utilizar HTTPS.'
  },
  {
    id: 'seguranca-b4-q3', block: 4,
    question: 'Em uma rede Wi-Fi pública, uma boa prática é:',
    options: [
      'Desativar todas as atualizações de segurança.',
      'Acessar livremente qualquer serviço sem verificar sua legitimidade.',
      'Utilizar a mesma senha em todos os serviços.',
      'Evitar operações sensíveis em redes não confiáveis e utilizar conexões seguras, como VPN quando apropriado.',
      'Compartilhar arquivos com todos os dispositivos próximos.'
    ],
    answer: 'D',
    explanation: 'Redes públicas podem oferecer riscos. É importante evitar operações sensíveis e utilizar conexões seguras.'
  },
  {
    id: 'seguranca-b4-q4', block: 4,
    question: 'Uma VPN (rede privada virtual) pode:',
    options: [
      'Eliminar todos os riscos de malware.',
      'Garantir que o usuário nunca seja rastreado.',
      'Criar um túnel protegido para o tráfego entre o dispositivo e a rede/serviço VPN.',
      'Substituir o firewall em qualquer cenário.',
      'Tornar públicos os arquivos privados.'
    ],
    answer: 'C',
    explanation: 'VPN pode criar um túnel protegido para o tráfego, mas não elimina todos os riscos de segurança.'
  },
  {
    id: 'seguranca-b4-q5', block: 4,
    question: 'Manter sistemas e aplicativos atualizados é importante porque:',
    options: [
      'Correções podem eliminar vulnerabilidades conhecidas e melhorar a segurança.',
      'Todo programa atualizado dispensa antivírus.',
      'Atualizações impedem qualquer falha humana.',
      'Atualizações servem apenas para alterar a aparência dos programas.',
      'A atualização torna desnecessário o backup.'
    ],
    answer: 'A',
    explanation: 'Atualizações podem corrigir vulnerabilidades conhecidas e melhorar a proteção.'
  },
  {
    id: 'seguranca-b4-q6', block: 4,
    question: 'O princípio do menor privilégio recomenda:',
    options: [
      'Conceder a todos os usuários permissões administrativas.',
      'Desativar o controle de acesso.',
      'Permitir acesso irrestrito em horários comerciais.',
      'Fornecer apenas as permissões necessárias ao desempenho das atividades.',
      'Manter contas compartilhadas para facilitar o trabalho.'
    ],
    answer: 'D',
    explanation: 'Cada usuário deve receber somente as permissões necessárias para realizar suas atividades.'
  },
  {
    id: 'seguranca-b4-q7', block: 4,
    question: 'O backup é uma medida voltada principalmente à:',
    options: [
      'Substituição da autenticação multifator.',
      'Recuperação de dados após perda, falha ou incidente.',
      'Garantia de confidencialidade por si só.',
      'Eliminação de arquivos duplicados em tempo real.',
      'Prevenção de todo tipo de ataque de engenharia social.'
    ],
    answer: 'B',
    explanation: 'Backup mantém cópias de segurança para permitir a recuperação de dados.'
  },
  {
    id: 'seguranca-b4-q8', block: 4,
    question: 'A estratégia de backup 3-2-1 recomenda, em linhas gerais:',
    options: [
      'Três cópias na mesma pasta e um atalho.',
      'Três cópias dos dados, em dois tipos de mídia, com uma cópia fora do local principal.',
      'Três senhas, dois usuários e um administrador.',
      'Três atualizações por dia e duas restaurações.',
      'Três antivírus, dois firewalls e uma VPN.'
    ],
    answer: 'B',
    explanation: 'A regra 3-2-1 recomenda três cópias, dois tipos de mídia e uma cópia fora do local principal.'
  },
  {
    id: 'seguranca-b4-q9', block: 4,
    question: 'Um backup só é realmente confiável quando:',
    options: [
      'Fica sempre conectado ao computador principal com permissão total.',
      'É realizado uma única vez e nunca verificado.',
      'As cópias são protegidas e a restauração é testada periodicamente.',
      'Não há controle de acesso.',
      'É armazenado exclusivamente na mesma unidade dos dados originais.'
    ],
    answer: 'C',
    explanation: 'É necessário proteger as cópias e testar periodicamente a restauração dos dados.'
  },
  {
    id: 'seguranca-b4-q10', block: 4,
    question: 'A segmentação de rede contribui para a segurança ao:',
    options: [
      'Permitir que todos os dispositivos acessem todos os recursos.',
      'Substituir a criptografia de dados.',
      'Eliminar a necessidade de autenticação.',
      'Desativar o monitoramento de tráfego.',
      'Separar partes da rede e limitar a propagação de ameaças e acessos indevidos.'
    ],
    answer: 'E',
    explanation: 'A segmentação separa partes da rede e ajuda a limitar a propagação de ameaças.'
  },

  // BLOCO 5 – CERTIFICADOS, INCIDENTES E BOAS PRÁTICAS

  {
    id: 'seguranca-b5-q1', block: 5,
    question: 'Um certificado digital é utilizado, entre outras finalidades, para:',
    options: [
      'Impedir a interceptação de todo tipo de comunicação.',
      'Garantir que um computador não tenha vulnerabilidades.',
      'Substituir qualquer senha por um nome de usuário.',
      'Associar uma chave pública à identidade de uma entidade, conforme a confiança da autoridade certificadora.',
      'Armazenar cópias de todos os arquivos do usuário.'
    ],
    answer: 'D',
    explanation: 'O certificado digital associa uma chave pública à identidade de uma entidade, conforme a confiança da autoridade certificadora.'
  },
  {
    id: 'seguranca-b5-q2', block: 5,
    question: 'A assinatura digital baseada em criptografia assimétrica permite:',
    options: [
      'Garantir que o autor não tenha cometido erros no conteúdo.',
      'Impedir que o documento seja copiado.',
      'Ocultar obrigatoriamente o conteúdo de qualquer documento.',
      'Recuperar arquivos apagados.',
      'Verificar autoria e integridade de um documento, conforme a chave e o certificado utilizados.'
    ],
    answer: 'E',
    explanation: 'A assinatura digital permite verificar autoria e integridade, mas não garante que o conteúdo esteja livre de erros.'
  },
  {
    id: 'seguranca-b5-q3', block: 5,
    question: 'A autoridade certificadora (AC) tem como papel:',
    options: [
      'Bloquear todos os sites sem HTTPS.',
      'Emitir e gerenciar certificados digitais conforme suas políticas e procedimentos.',
      'Controlar fisicamente os computadores dos usuários.',
      'Criar senhas para todos os usuários da internet.',
      'Armazenar os backups de todas as organizações.'
    ],
    answer: 'B',
    explanation: 'A AC emite e gerencia certificados digitais conforme suas políticas e procedimentos.'
  },
  {
    id: 'seguranca-b5-q4', block: 5,
    question: 'Um IDS (Sistema de Detecção de Intrusão) tem como função:',
    options: [
      'Detectar atividades suspeitas ou possíveis intrusões e gerar alertas.',
      'Realizar exclusivamente a autenticação biométrica.',
      'Substituir o roteador da rede.',
      'Impedir qualquer conexão externa.',
      'Criptografar todos os arquivos automaticamente.'
    ],
    answer: 'A',
    explanation: 'IDS detecta atividades suspeitas ou possíveis intrusões e gera alertas.'
  },
  {
    id: 'seguranca-b5-q5', block: 5,
    question: 'Um IPS diferencia-se de um IDS tradicional por poder:',
    options: [
      'Gerar certificados digitais para usuários.',
      'Atuar para bloquear ou prevenir tráfego/atividade maliciosa, além de detectar.',
      'Apenas registrar eventos sem qualquer ação.',
      'Executar somente cópias de segurança.',
      'Substituir todas as políticas organizacionais.'
    ],
    answer: 'B',
    explanation: 'O IPS pode atuar preventivamente, bloqueando tráfego ou atividades maliciosas.'
  },
  {
    id: 'seguranca-b5-q6', block: 5,
    question: 'Ao identificar um possível incidente de segurança, o usuário deve:',
    options: [
      'Seguir o procedimento institucional, comunicar a equipe responsável e preservar evidências quando possível.',
      'Apagar imediatamente todos os registros e arquivos envolvidos.',
      'Desativar os controles de segurança para investigar por conta própria.',
      'Ignorar o evento se o computador continuar funcionando.',
      'Publicar os detalhes do incidente em redes sociais.'
    ],
    answer: 'A',
    explanation: 'O incidente deve ser comunicado conforme os procedimentos institucionais, preservando evidências quando possível.'
  },
  {
    id: 'seguranca-b5-q7', block: 5,
    question: 'Uma resposta a incidentes de segurança costuma envolver etapas como:',
    options: [
      'Formatação imediata, sem análise, em todos os casos.',
      'Apenas detecção e reinicialização do computador.',
      'Divulgação pública, exclusão de logs e encerramento.',
      'Compra, instalação, venda e descarte de equipamentos.',
      'Preparação, identificação, contenção, erradicação, recuperação e lições aprendidas.'
    ],
    answer: 'E',
    explanation: 'A resposta a incidentes envolve preparação, identificação, contenção, erradicação, recuperação e aprendizado.'
  },
  {
    id: 'seguranca-b5-q8', block: 5,
    question: 'O registro de logs é importante porque:',
    options: [
      'Deve ser disponibilizado publicamente sem restrições.',
      'Substitui todos os mecanismos de prevenção.',
      'Armazena senhas em texto simples para facilitar auditorias.',
      'Permite rastrear eventos e apoiar auditorias e investigações, respeitadas as regras de proteção e retenção.',
      'Garante que nenhum ataque aconteça.'
    ],
    answer: 'D',
    explanation: 'Logs registram eventos e ajudam a rastrear atividades, realizar auditorias e investigar incidentes.'
  },
  {
    id: 'seguranca-b5-q9', block: 5,
    question: 'Uma medida adequada para proteger dispositivos móveis institucionais é:',
    options: [
      'Instalar aplicativos de fontes desconhecidas.',
      'Desativar mecanismos de localização e gerenciamento em qualquer circunstância.',
      'Utilizar bloqueio de tela, atualizações, criptografia quando disponível e instalação apenas de aplicativos confiáveis.',
      'Deixar o aparelho desbloqueado para facilitar o acesso.',
      'Compartilhar o código de desbloqueio com toda a equipe.'
    ],
    answer: 'C',
    explanation: 'Bloqueio de tela, atualizações, criptografia e aplicativos confiáveis ajudam a proteger dispositivos móveis.'
  },
  {
    id: 'seguranca-b5-q10', block: 5,
    question: 'A conscientização dos usuários é considerada importante para a segurança porque:',
    options: [
      'Torna desnecessárias as políticas institucionais.',
      'Elimina a necessidade de controles tecnológicos.',
      'Reduz a probabilidade de erros e aumenta a capacidade de reconhecer ameaças e reportar incidentes.',
      'Garante que todos os ataques sejam detectados automaticamente.',
      'Permite compartilhar credenciais com maior segurança.'
    ],
    answer: 'C',
    explanation: 'Usuários conscientes reconhecem ameaças com maior facilidade, evitam erros e comunicam incidentes.'
  }

];

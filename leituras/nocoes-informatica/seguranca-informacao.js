
window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['seguranca-informacao'] = {
  title: 'Segurança da Informação',
  intro: 'Estude os princípios fundamentais da segurança da informação, as ameaças digitais, os mecanismos de proteção, a autenticação, a criptografia, a segurança em redes, os certificados digitais e a resposta a incidentes.',
  sections: [
    {
      heading: '1. Princípios e fundamentos da segurança da informação',
      content: `
        <p>A <strong>segurança da informação</strong> reúne práticas, políticas e mecanismos destinados a proteger dados, sistemas e recursos contra acessos, alterações, perdas ou divulgações indevidas.</p>
        <p>A tríade clássica da segurança da informação é formada por <strong>confidencialidade, integridade e disponibilidade (CID)</strong>.</p>
        <p><strong>Confidencialidade:</strong> garante que as informações sejam acessadas somente por pessoas ou entidades autorizadas.</p>
        <p><strong>Integridade:</strong> busca preservar a exatidão e a consistência das informações, evitando alterações indevidas.</p>
        <p><strong>Disponibilidade:</strong> garante que informações e sistemas estejam acessíveis aos usuários autorizados quando necessários.</p>
        <p>Outros princípios importantes são:</p>
        <ul>
          <li><strong>Autenticidade:</strong> permite verificar a identidade de uma pessoa ou a origem de uma informação.</li>
          <li><strong>Não repúdio:</strong> busca impedir que uma pessoa negue uma ação ou autoria que possa ser comprovada.</li>
          <li><strong>Privacidade:</strong> relaciona-se ao tratamento adequado de informações pessoais.</li>
        </ul>
        <p>Uma <strong>ameaça</strong> é uma circunstância ou evento capaz de explorar uma fragilidade e causar prejuízo. Uma <strong>vulnerabilidade</strong> é uma fragilidade que pode ser explorada por uma ameaça.</p>
        <p>O <strong>risco</strong> está relacionado à probabilidade de ocorrência de um evento e aos impactos que ele pode causar.</p>
        <p>Um <strong>ativo de informação</strong> é qualquer recurso que tenha valor para a organização e demande proteção, como documentos, bancos de dados, equipamentos, sistemas e conhecimentos.</p>
        <p>A <strong>política de segurança da informação</strong> estabelece diretrizes, responsabilidades e regras para proteger informações e recursos institucionais.</p>
      `,
      example: 'Exemplo: se uma pessoa não autorizada consegue visualizar um documento sigiloso, há comprometimento da confidencialidade. Se modifica seu conteúdo sem autorização, há comprometimento da integridade. Se o sistema deixa de funcionar, há comprometimento da disponibilidade.'
    },
    {
      heading: '2. Ameaças, malware e engenharia social',
      content: `
        <p><strong>Malware</strong> é a denominação geral de software malicioso desenvolvido para comprometer sistemas, dispositivos ou dados.</p>
        <p>Entre os principais tipos estão:</p>
        <ul>
          <li><strong>Vírus:</strong> normalmente associa-se a arquivos ou programas hospedeiros e executa sua ação quando estes são acionados.</li>
          <li><strong>Worm:</strong> pode se autorreplicar e se propagar por redes sem depender de um arquivo hospedeiro.</li>
          <li><strong>Trojan (cavalo de Troia):</strong> apresenta-se como legítimo ou útil, mas contém funções maliciosas.</li>
          <li><strong>Ransomware:</strong> pode criptografar ou bloquear dados e exigir pagamento para tentar restaurar o acesso.</li>
          <li><strong>Spyware:</strong> monitora atividades e coleta informações do usuário sem consentimento adequado.</li>
          <li><strong>Keylogger:</strong> registra teclas digitadas e pode capturar senhas e outras informações.</li>
        </ul>
        <p><strong>Phishing</strong> é uma fraude que utiliza mensagens, páginas ou comunicações falsas para induzir a vítima a revelar dados ou realizar ações.</p>
        <p>A <strong>engenharia social</strong> explora comportamentos humanos, como confiança, medo, curiosidade ou senso de urgência, para obter informações ou acesso indevido.</p>
        <p>Mensagens inesperadas que solicitam senhas, códigos de autenticação ou dados pessoais devem ser tratadas com desconfiança.</p>
        <p>Uma solicitação suspeita deve ser confirmada por um canal oficial independente, sem utilizar o link ou contato fornecido na própria mensagem.</p>
      `,
      example: 'Exemplo: uma mensagem falsa informa que uma conta será bloqueada e solicita a senha por um link. Essa tentativa pode ser um phishing. A conduta adequada é não fornecer os dados e confirmar a informação pelo canal oficial do serviço.'
    },
    {
      heading: '3. Controles, autenticação e criptografia',
      content: `
        <p>O <strong>firewall</strong> filtra e controla o tráfego de rede conforme regras de segurança. Pode permitir ou bloquear conexões de acordo com critérios configurados.</p>
        <p>O <strong>antivírus</strong> pode detectar, bloquear ou colocar em quarentena arquivos e comportamentos maliciosos. Nenhum antivírus garante proteção absoluta contra todas as ameaças.</p>
        <p><strong>Autenticação</strong> é o processo de verificar a identidade alegada por um usuário ou sistema.</p>
        <p><strong>Autorização</strong> é a etapa que concede ou nega permissões de acesso a recursos, após a identificação e autenticação.</p>
        <p>A <strong>autenticação multifator (MFA)</strong> exige dois ou mais fatores de categorias distintas para confirmar a identidade.</p>
        <p>As principais categorias de fatores são:</p>
        <ul>
          <li><strong>Algo que se sabe:</strong> senha ou PIN.</li>
          <li><strong>Algo que se possui:</strong> token, celular ou chave de segurança.</li>
          <li><strong>Algo que se é:</strong> impressão digital ou reconhecimento facial.</li>
        </ul>
        <p>Uma senha forte deve ser longa, única e difícil de prever. Um gerenciador confiável de senhas pode ajudar a armazená-las.</p>
        <p>Na <strong>criptografia simétrica</strong>, a mesma chave secreta é utilizada para cifrar e decifrar os dados.</p>
        <p>Na <strong>criptografia assimétrica</strong>, utiliza-se um par de chaves matematicamente relacionadas: uma pública e outra privada.</p>
        <p>Uma <strong>função hash criptográfica</strong> produz um resumo de tamanho definido, utilizado, entre outras aplicações, para verificar a integridade dos dados. Hash não é uma criptografia reversível.</p>
      `,
      example: 'Exemplo: uma conta que solicita senha e código enviado ao celular utiliza dois fatores de autenticação. Na criptografia simétrica, a mesma chave secreta cifra e decifra os dados.'
    },
    {
      heading: '4. Segurança em redes, navegação e proteção de dados',
      content: `
        <p>O protocolo <strong>HTTPS</strong> utiliza mecanismos de segurança para proteger a comunicação entre navegador e servidor, incluindo criptografia e autenticação do servidor.</p>
        <p>O cadeado ou HTTPS não garante que o conteúdo do site seja verdadeiro ou que o site seja honesto. Um site fraudulento também pode utilizar uma conexão HTTPS.</p>
        <p>Em redes Wi-Fi públicas, recomenda-se evitar operações sensíveis em redes não confiáveis e utilizar conexões seguras. Uma <strong>VPN</strong> pode criar um túnel protegido entre o dispositivo e a rede ou serviço VPN, mas não elimina todos os riscos.</p>
        <p>Manter sistemas e aplicativos atualizados é importante porque as correções podem eliminar vulnerabilidades conhecidas e melhorar a segurança.</p>
        <p>O princípio do <strong>menor privilégio</strong> recomenda fornecer somente as permissões necessárias ao desempenho das atividades de cada usuário.</p>
        <p>O <strong>backup</strong> é uma cópia de segurança destinada à recuperação de dados após perda, falha ou incidente.</p>
        <p>A estratégia <strong>3-2-1</strong> recomenda, em linhas gerais, manter três cópias dos dados, em dois tipos de mídia, com uma cópia fora do local principal.</p>
        <p>Um backup confiável exige proteção das cópias e testes periódicos de restauração.</p>
        <p>A <strong>segmentação de rede</strong> separa partes da rede e ajuda a limitar a propagação de ameaças e acessos indevidos.</p>
      `,
      example: 'Exemplo: uma organização mantém três cópias de seus dados, utiliza dois tipos de mídia e conserva uma cópia fora do local principal. Essa organização segue a estratégia 3-2-1.'
    },
    {
      heading: '5. Certificados, incidentes e boas práticas',
      content: `
        <p>Um <strong>certificado digital</strong> pode associar uma chave pública à identidade de uma entidade, conforme a confiança depositada na autoridade certificadora.</p>
        <p>A <strong>assinatura digital</strong>, baseada em criptografia assimétrica, permite verificar autoria e integridade de um documento, conforme as chaves e o certificado utilizados.</p>
        <p>A <strong>Autoridade Certificadora (AC)</strong> emite e gerencia certificados digitais de acordo com suas políticas e procedimentos.</p>
        <p>Um <strong>IDS (Intrusion Detection System)</strong> é um sistema de detecção de intrusão. Ele identifica atividades suspeitas ou possíveis intrusões e pode gerar alertas.</p>
        <p>Um <strong>IPS (Intrusion Prevention System)</strong> pode atuar para bloquear ou prevenir tráfego e atividades maliciosas, além de detectar ameaças.</p>
        <p>Um <strong>log</strong> é um registro de eventos. Pode apoiar auditorias, rastreamento de atividades e investigações, respeitando regras de proteção e retenção.</p>
        <p>A resposta a incidentes costuma envolver etapas como preparação, identificação, contenção, erradicação, recuperação e lições aprendidas.</p>
        <p>Ao identificar um possível incidente, o usuário deve seguir o procedimento institucional, comunicar a equipe responsável e preservar evidências quando possível.</p>
        <p>Dispositivos móveis institucionais devem utilizar bloqueio de tela, atualizações, criptografia quando disponível e aplicativos de fontes confiáveis.</p>
        <p>A conscientização dos usuários reduz a probabilidade de erros e aumenta a capacidade de reconhecer ameaças e comunicar incidentes.</p>
      `,
      example: 'Exemplo: um IDS identifica uma atividade suspeita e gera um alerta. Um IPS pode, além de identificar, bloquear o tráfego considerado malicioso.'
    }
  ],
  summary: [
    'A segurança da informação protege dados, sistemas e recursos.',
    'A tríade CID é formada por confidencialidade, integridade e disponibilidade.',
    'Confidencialidade restringe o acesso a pessoas ou entidades autorizadas.',
    'Integridade protege a exatidão e a consistência das informações.',
    'Disponibilidade garante acesso quando necessário.',
    'Autenticidade permite verificar identidade ou origem.',
    'Não repúdio busca impedir a negação de uma ação ou autoria comprovável.',
    'Vulnerabilidade é uma fragilidade que pode ser explorada por uma ameaça.',
    'Risco envolve probabilidade de ocorrência e impactos.',
    'Ativo de informação é um recurso de valor que demanda proteção.',
    'Política de segurança define diretrizes, responsabilidades e regras.',
    'Malware é software malicioso.',
    'Vírus normalmente depende de arquivo ou programa hospedeiro.',
    'Worm pode se autorreplicar e propagar por redes.',
    'Trojan apresenta-se como legítimo, mas contém funções maliciosas.',
    'Ransomware pode bloquear ou criptografar dados e exigir pagamento.',
    'Spyware monitora atividades e coleta informações.',
    'Keylogger registra teclas digitadas.',
    'Phishing utiliza mensagens ou páginas falsas para obter dados ou induzir ações.',
    'Engenharia social explora comportamentos humanos.',
    'Firewall filtra e controla tráfego de rede.',
    'Antivírus detecta, bloqueia ou coloca arquivos maliciosos em quarentena.',
    'Autenticação verifica identidade.',
    'Autorização concede ou nega permissões.',
    'MFA exige dois ou mais fatores de categorias distintas.',
    'Os fatores podem ser algo que se sabe, possui ou é.',
    'Senhas fortes devem ser longas, únicas e difíceis de prever.',
    'Criptografia simétrica utiliza a mesma chave para cifrar e decifrar.',
    'Criptografia assimétrica utiliza chaves pública e privada.',
    'Hash produz resumo utilizado, entre outras aplicações, para verificar integridade.',
    'HTTPS protege a comunicação entre navegador e servidor.',
    'HTTPS não garante que o conteúdo do site seja honesto.',
    'VPN pode criar um túnel protegido para o tráfego.',
    'Atualizações corrigem vulnerabilidades conhecidas.',
    'Menor privilégio limita permissões ao necessário.',
    'Backup permite recuperar dados após perda, falha ou incidente.',
    'A estratégia 3-2-1 recomenda três cópias, dois tipos de mídia e uma cópia fora do local principal.',
    'Backups devem ser protegidos e testados por meio de restaurações.',
    'Segmentação separa partes da rede e limita a propagação de ameaças.',
    'Certificado digital pode associar chave pública à identidade de uma entidade.',
    'Assinatura digital permite verificar autoria e integridade.',
    'Autoridade Certificadora emite e gerencia certificados digitais.',
    'IDS detecta atividades suspeitas e gera alertas.',
    'IPS pode detectar e bloquear atividades maliciosas.',
    'Logs registram eventos e apoiam auditorias e investigações.',
    'Resposta a incidentes inclui preparação, identificação, contenção, erradicação, recuperação e lições aprendidas.',
    'Incidentes devem ser comunicados conforme os procedimentos institucionais.',
    'Dispositivos móveis devem utilizar bloqueio, atualizações e aplicativos confiáveis.',
    'A conscientização ajuda usuários a reconhecer ameaças e reportar incidentes.'
  ]
};

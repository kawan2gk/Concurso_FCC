
window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['redes-computadores-internet-intranet'] = {
  title: 'Redes de computadores – Internet e Intranet',
  intro: 'Material de leitura organizado conforme os cinco blocos da apostila de treinamento no estilo FCC.',
  sections: [
    {
      heading: '1. Conceitos fundamentais de redes de computadores',
      content: `<p>Uma <strong>rede de computadores</strong> é um conjunto de dispositivos interligados para compartilhar dados, recursos e serviços.</p>
      <p>Na arquitetura <strong>cliente-servidor</strong>, um servidor disponibiliza recursos ou serviços aos clientes. Na arquitetura <strong>ponto a ponto (P2P)</strong>, os dispositivos podem atuar tanto como clientes quanto como fornecedores de recursos.</p>
      <p>Quanto à abrangência, uma <strong>PAN</strong> atende ao espaço pessoal; uma <strong>LAN</strong> conecta dispositivos em uma área local, como residência ou escritório; uma <strong>MAN</strong> abrange uma área metropolitana; e uma <strong>WAN</strong> cobre grandes áreas geográficas. A Internet interliga redes e dispositivos distribuídos mundialmente.</p>
      <p>Na topologia em <strong>estrela</strong>, os dispositivos se conectam a um equipamento central. No <strong>barramento</strong>, compartilham um meio de transmissão principal.</p>
      <p><strong>Intranet</strong> é uma rede privada que utiliza tecnologias e protocolos da Internet para atender a uma organização. <strong>Extranet</strong> permite acesso controlado a usuários externos autorizados, como parceiros e fornecedores.</p>`,
      example: 'Uma empresa pode utilizar uma intranet para seus funcionários e uma extranet para compartilhar informações com fornecedores autorizados.'
    },
    {
      heading: '2. Equipamentos e meios de transmissão',
      content: `<p>O <strong>roteador</strong> encaminha pacotes entre redes distintas. O <strong>switch</strong> encaminha quadros em redes Ethernet principalmente pelo endereço MAC de destino. O <strong>hub</strong> tradicional repete os sinais recebidos para as demais portas, sem seleção inteligente pelo MAC.</p>
      <p>O <strong>modem</strong> modula e demodula sinais. O <strong>access point</strong> permite a conexão de dispositivos sem fio à rede. O <strong>repetidor</strong> regenera ou retransmite sinais para ampliar o alcance.</p>
      <p>A <strong>fibra óptica</strong> transmite dados por pulsos de luz. O <strong>par trançado</strong> utiliza pares de fios de cobre entrelaçados para reduzir interferências. O Wi-Fi utiliza ondas de rádio. <strong>Ethernet</strong> designa tecnologias de comunicação utilizadas principalmente em redes locais cabeadas.</p>`,
      example: 'Um roteador pode interligar a rede local à Internet, enquanto um access point oferece conexão Wi-Fi.'
    },
    {
      heading: '3. Endereçamento e serviços de rede',
      content: `<p>O <strong>endereço IP</strong> identifica logicamente uma interface em uma rede IP. O IPv4 utiliza <strong>32 bits</strong>; o IPv6 utiliza <strong>128 bits</strong>. O <strong>endereço MAC</strong> identifica uma interface de rede na camada de enlace.</p>
      <p>O <strong>DNS</strong> traduz nomes de domínio em endereços IP e pode realizar consultas inversas. O <strong>DHCP</strong> atribui automaticamente configurações como endereço IP, máscara e gateway.</p>
      <p>O <strong>gateway padrão</strong> encaminha pacotes destinados a outras redes. A <strong>máscara de sub-rede</strong> distingue a porção de rede da porção de host de um endereço IPv4. O endereço <strong>127.0.0.1</strong> é utilizado para loopback, ou comunicação da máquina consigo mesma. Um IP dinâmico pode ser atribuído temporariamente, frequentemente por DHCP.</p>`,
      example: 'Ao acessar um domínio, o DNS auxilia na localização do endereço IP correspondente.'
    },
    {
      heading: '4. Protocolos e acesso à Internet',
      content: `<p><strong>TCP/IP</strong> é uma família de protocolos que viabiliza a comunicação em redes. O <strong>TCP</strong> é orientado à conexão e oferece mecanismos de confiabilidade. O <strong>UDP</strong> não estabelece conexão antes do envio e possui menor sobrecarga, mas não garante por si só a entrega dos dados.</p>
      <p><strong>HTTP</strong> é utilizado na transferência de recursos e comunicação na Web. <strong>HTTPS</strong> acrescenta proteção criptográfica, normalmente por TLS. <strong>SMTP</strong> está associado ao envio de e-mails. <strong>FTP</strong> é utilizado para transferência de arquivos; <strong>SFTP</strong> realiza essa transferência por canal seguro associado ao SSH.</p>
      <p><strong>Largura de banda</strong> é a capacidade de transmissão de dados por unidade de tempo. <strong>Latência</strong> é o atraso na transmissão entre pontos.</p>`,
      example: 'Uma conexão pode oferecer alta largura de banda e ainda apresentar latência elevada.'
    },
    {
      heading: '5. Segurança e uso de redes',
      content: `<p>Uma <strong>VPN</strong> estabelece uma conexão lógica protegida sobre uma rede pública ou não confiável. <strong>WPA2</strong> e <strong>WPA3</strong> protegem redes Wi-Fi por mecanismos de autenticação e criptografia.</p>
      <p>Recomenda-se utilizar senha forte, segurança Wi-Fi atualizada e manter o firmware do roteador atualizado. O <strong>firewall</strong> controla o tráfego de rede conforme regras definidas.</p>
      <p>Redes públicas podem oferecer riscos de interceptação de dados e exploração de dispositivos desprotegidos. Para informações sensíveis, prefira HTTPS, mantenha o sistema atualizado e, quando adequado, utilize VPN confiável.</p>
      <p>O princípio do <strong>menor privilégio</strong> concede a cada usuário apenas as permissões necessárias. A <strong>segmentação</strong> separa grupos de dispositivos e pode limitar a propagação de incidentes. Um ataque <strong>DoS</strong> busca tornar um serviço indisponível por sobrecarga ou esgotamento de recursos.</p>`,
      example: 'Separar a rede de visitantes da rede administrativa pode reduzir a exposição dos recursos internos.'
    }
  ],
  summary: [
    'Rede: dispositivos interligados para compartilhar dados, recursos e serviços.',
    'Cliente-servidor: servidor fornece serviços; P2P: participantes podem fornecer e consumir recursos.',
    'LAN: área local; MAN: área metropolitana; WAN: grande área geográfica.',
    'Estrela: conexão a equipamento central; barramento: meio principal compartilhado.',
    'Intranet: rede privada organizacional; extranet: acesso externo controlado.',
    'Roteador: encaminha pacotes entre redes; switch: encaminha quadros pelo MAC.',
    'Hub: repete sinais; modem: modula/demodula; access point: conexão sem fio; repetidor: amplia alcance.',
    'Fibra óptica: luz; par trançado: cobre; Wi-Fi: ondas de rádio.',
    'IPv4: 32 bits; IPv6: 128 bits; MAC: identificação na camada de enlace.',
    'DNS: resolução de nomes; DHCP: configuração automática; gateway: saída para outras redes.',
    '127.0.0.1: loopback; máscara: separa rede e host.',
    'TCP: confiável e orientado à conexão; UDP: menor sobrecarga, sem garantia própria de entrega.',
    'HTTP: Web; HTTPS: Web com proteção criptográfica; SMTP: envio de e-mail.',
    'FTP: transferência de arquivos; SFTP: transferência segura associada ao SSH.',
    'Largura de banda: capacidade por tempo; latência: atraso.',
    'VPN: conexão lógica protegida; WPA2/WPA3: segurança Wi-Fi; firewall: controle de tráfego.',
    'Menor privilégio, segmentação e atualização do firmware reforçam a segurança.',
    'DoS: tentativa de tornar serviço ou recurso indisponível.'
  ]
};

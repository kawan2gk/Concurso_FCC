
window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['navegadores-internet'] = {
  title: 'Navegadores de Internet',
  intro: 'Estude os conceitos, recursos, configurações, segurança e boas práticas relacionados aos navegadores de internet, com foco nos assuntos cobrados em concursos públicos.',
  sections: [
    {
      heading: '1. Conceitos e funcionamento dos navegadores',
      content: `
        <p><strong>Navegador de internet</strong> é um programa utilizado para acessar e visualizar conteúdos e aplicações disponibilizados na Web. Ele interpreta os recursos recebidos dos servidores e apresenta páginas, imagens, vídeos, textos e aplicações ao usuário.</p>
        <p>Exemplos de navegadores: <strong>Google Chrome, Mozilla Firefox e Microsoft Edge</strong>.</p>
        <p>A <strong>barra de endereço</strong> permite inserir endereços de páginas e, em muitos navegadores, realizar pesquisas diretamente. Uma URL é um endereço utilizado para localizar um recurso na internet.</p>
        <p>As <strong>abas</strong> permitem abrir várias páginas em uma mesma janela e alternar entre elas. O botão Atualizar ou Recarregar solicita novamente o carregamento da página atual.</p>
        <p>A <strong>página inicial</strong> pode ser configurada pelo usuário para ser exibida ao iniciar o navegador ou ao acionar o comando correspondente.</p>
        <p>Os <strong>favoritos ou marcadores</strong> salvam referências a páginas para facilitar o acesso posterior. O <strong>histórico</strong> registra normalmente as páginas e os sites visitados.</p>
        <p>A navegação anônima ou privativa reduz o armazenamento local de histórico e dados da sessão após seu encerramento, conforme o navegador. Ela não garante anonimato absoluto perante sites, provedores de internet ou administradores de rede.</p>
      `,
      example: 'Exemplo: ao abrir o Chrome, digitar um endereço na barra superior e pressionar Enter, o navegador solicita a página correspondente ao servidor e apresenta seu conteúdo.'
    },
    {
      heading: '2. Navegação, abas, favoritos e downloads',
      content: `
        <p>Os comandos <strong>Voltar</strong> e <strong>Avançar</strong> permitem percorrer as páginas existentes no histórico de navegação da aba atual.</p>
        <p>Um link pode ser aberto em uma nova aba, geralmente utilizando o botão direito do mouse e selecionando a opção correspondente.</p>
        <p>O recurso de <strong>download</strong> transfere arquivos de um servidor ou site para o dispositivo do usuário. A área de downloads permite consultar os arquivos baixados e, conforme o navegador, abrir sua localização ou repetir o download.</p>
        <p>Ao salvar uma página da Web, dependendo do navegador e da opção escolhida, é possível armazenar a página e alguns recursos associados para consulta posterior.</p>
        <p>Atalhos frequentes em muitos navegadores para Windows:</p>
        <ul>
          <li><strong>Ctrl + L:</strong> seleciona a barra de endereço.</li>
          <li><strong>Ctrl + T:</strong> abre uma nova aba.</li>
          <li><strong>Ctrl + Shift + T:</strong> reabre a última aba fechada.</li>
        </ul>
        <p>O recurso de <strong>zoom</strong> amplia ou reduz a visualização do conteúdo da página, sem alterar a resolução física do monitor.</p>
      `,
      example: 'Exemplo: se uma aba for fechada acidentalmente, Ctrl + Shift + T pode reabri-la em navegadores que oferecem esse atalho.'
    },
    {
      heading: '3. Privacidade, cookies, cache e configurações',
      content: `
        <p><strong>Cookies</strong> são pequenos dados armazenados pelo navegador a pedido de sites. Podem guardar preferências, identificadores de sessão e informações utilizadas durante a navegação.</p>
        <p>O <strong>cache</strong> armazena temporariamente recursos de páginas para acelerar carregamentos posteriores. Limpar o cache pode ajudar quando uma página apresenta problemas relacionados a recursos antigos armazenados localmente.</p>
        <p>Ao excluir cookies, o usuário poderá ser desconectado de alguns sites e perder preferências armazenadas.</p>
        <p>A navegação privativa não impede necessariamente que o provedor de internet ou o administrador da rede observe informações sobre o tráfego. Sua finalidade é reduzir determinados registros locais da sessão.</p>
        <p>A <strong>sincronização</strong>, quando habilitada e configurada em uma conta, pode manter favoritos, histórico, senhas ou configurações disponíveis em diferentes dispositivos.</p>
        <p>As permissões de um site podem controlar o acesso à câmera, ao microfone, à localização e às notificações.</p>
        <p>O bloqueio de pop-ups restringe a abertura de janelas ou abas emergentes não solicitadas. A opção <strong>Não rastrear (Do Not Track)</strong>, quando disponível, envia uma solicitação aos sites para que não rastreiem a navegação, mas seu atendimento depende do site.</p>
        <p>O mecanismo de pesquisa padrão determina qual serviço será utilizado quando o usuário realizar pesquisas pela barra de endereço ou pelo campo de pesquisa.</p>
      `,
      example: 'Exemplo: limpar os cookies pode encerrar a sessão de um usuário em determinado site, exigindo que ele informe novamente suas credenciais.'
    },
    {
      heading: '4. Segurança e recursos avançados dos navegadores',
      content: `
        <p>Uma conexão <strong>HTTPS</strong> utiliza criptografia TLS na comunicação entre o navegador e o site. Isso protege a comunicação, mas não garante, por si só, que o site seja legítimo ou que seu conteúdo seja verdadeiro.</p>
        <p>O <strong>certificado digital</strong> auxilia na autenticação da identidade do site conforme a cadeia de confiança e apoia o estabelecimento da conexão criptografada. Alertas de certificado inválido ou não confiável devem ser tratados com cautela, pois podem indicar problemas de identidade, validade ou configuração.</p>
        <p><strong>Extensões</strong> são complementos que adicionam funcionalidades ao navegador. Devem ser instaladas com cuidado: uma extensão maliciosa ou excessivamente permissiva pode coletar dados ou interferir na navegação.</p>
        <p>Manter o navegador atualizado é importante para corrigir falhas, inclusive vulnerabilidades de segurança, e receber melhorias.</p>
        <p>O <strong>preenchimento automático</strong> facilita o uso de dados previamente salvos, mas exige cuidado em dispositivos compartilhados.</p>
        <p>O <strong>gerenciador de senhas</strong> integrado pode armazenar e preencher credenciais. Deve ser protegido por senha forte e autenticação adequada.</p>
        <p>Ao receber um link suspeito solicitando senha bancária, o usuário deve evitar inserir credenciais e acessar o serviço pelo endereço oficial digitado diretamente.</p>
        <p>O <strong>modo de leitura</strong>, oferecido por alguns navegadores, apresenta o conteúdo textual de forma simplificada, reduzindo elementos visuais secundários.</p>
      `,
      example: 'Exemplo: o cadeado ou indicador HTTPS informa que a conexão utiliza criptografia, mas o usuário ainda precisa verificar se está acessando o endereço correto.'
    },
    {
      heading: '5. Compatibilidade, acessibilidade e boas práticas',
      content: `
        <p>A atualização automática de páginas pode interromper a leitura ou a interação do usuário com o conteúdo.</p>
        <p>A <strong>tradução automática</strong> converte o conteúdo para outro idioma, mas pode apresentar imprecisões. Não substitui necessariamente uma tradução humana revisada.</p>
        <p>Recursos de acessibilidade podem incluir zoom, suporte a leitores de tela e configurações de contraste, conforme o navegador.</p>
        <p>A compatibilidade de uma página com diferentes navegadores depende, entre outros fatores, dos padrões Web, das tecnologias adotadas e da implementação do site.</p>
        <p>O recurso de impressão geralmente permite imprimir a página ou salvá-la em PDF, conforme as opções disponíveis.</p>
        <p>Ao compartilhar um computador, recomenda-se encerrar sessões, evitar salvar senhas em perfis compartilhados e utilizar perfis separados quando possível.</p>
        <p>Os <strong>perfis diferentes</strong> permitem separar favoritos, extensões, histórico e configurações de usuários distintos.</p>
        <p>Alguns navegadores possuem leitor de PDF integrado, permitindo visualizar arquivos PDF diretamente no navegador. Os recursos variam conforme o produto.</p>
        <p>Em caso de lentidão ou comportamento anormal, é razoável verificar as extensões instaladas, atualizar o navegador e avaliar o cache e as configurações.</p>
        <p>Os atalhos de teclado agilizam operações frequentes, como abrir abas, localizar texto e acessar o histórico.</p>
      `,
      example: 'Exemplo: em um computador utilizado por várias pessoas, cada usuário pode utilizar seu próprio perfil para manter favoritos e configurações separados.'
    }
  ],
  summary: [
    'Navegadores permitem acessar e visualizar conteúdos e aplicações da Web.',
    'Exemplos: Google Chrome, Mozilla Firefox e Microsoft Edge.',
    'A barra de endereço permite inserir URLs e realizar pesquisas.',
    'URL é um endereço utilizado para localizar um recurso na internet.',
    'Abas permitem alternar entre diferentes páginas na mesma janela.',
    'Atualizar ou Recarregar solicita novamente o carregamento da página atual.',
    'Favoritos salvam referências a páginas; histórico registra páginas visitadas.',
    'A navegação privativa reduz registros locais, mas não garante anonimato absoluto.',
    'Voltar e Avançar percorrem o histórico da aba.',
    'Download transfere arquivos de um servidor para o dispositivo do usuário.',
    'Ctrl + L seleciona a barra de endereço em muitos navegadores para Windows.',
    'Ctrl + T abre uma nova aba em muitos navegadores.',
    'Ctrl + Shift + T reabre a última aba fechada em muitos navegadores.',
    'Zoom amplia ou reduz a visualização do conteúdo.',
    'Cookies armazenam pequenos dados relacionados à navegação.',
    'Cache armazena temporariamente recursos para acelerar carregamentos.',
    'Excluir cookies pode desconectar o usuário de sites.',
    'Sincronização pode disponibilizar favoritos e configurações em diferentes dispositivos.',
    'Permissões controlam acesso à câmera, microfone, localização e notificações.',
    'Bloqueio de pop-ups restringe janelas emergentes não solicitadas.',
    'Do Not Track é uma solicitação; o atendimento depende do site.',
    'HTTPS utiliza criptografia TLS, mas não garante que o site seja legítimo.',
    'Certificados digitais auxiliam na autenticação da identidade do site.',
    'Extensões adicionam funcionalidades e devem ser instaladas com cuidado.',
    'Atualizações corrigem falhas e vulnerabilidades de segurança.',
    'Gerenciadores de senhas armazenam e preenchem credenciais.',
    'O modo de leitura simplifica a apresentação do conteúdo textual.',
    'Recursos de acessibilidade incluem zoom e suporte a leitores de tela.',
    'Perfis separados ajudam a manter dados e configurações de usuários distintos.',
    'O leitor de PDF integrado permite visualizar arquivos PDF no navegador.'
  ]
};

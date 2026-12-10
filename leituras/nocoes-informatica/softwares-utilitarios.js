
window.STUDY_READINGS = window.STUDY_READINGS || {};
window.STUDY_READINGS['softwares-utilitarios'] = {
  title: '05. Softwares utilitários',
  intro: 'Softwares utilitários são programas que auxiliam na manutenção, proteção, organização, recuperação e otimização do sistema e dos dados.',
  sections: [
    {
      heading: '1. Conceitos e funções dos softwares utilitários',
      content: `<p>Os <strong>softwares utilitários</strong> são programas de apoio ao uso e à administração do computador. Auxiliam na manutenção, proteção, organização, recuperação e otimização do sistema e dos dados.</p>
      <p>Exemplos: antivírus, firewall, ferramentas de backup, compactadores, visualizadores de PDF, programas de limpeza, recuperação de arquivos e gerenciadores de senhas.</p>
      <p>Não substituem o sistema operacional. A instalação de muitos utilitários sem necessidade pode consumir recursos, provocar conflitos e aumentar a complexidade da manutenção.</p>`,
      example: 'Uma ferramenta de backup é um utilitário porque cria cópias de segurança.'
    },
    {
      heading: '2. Antivírus, firewall e proteção',
      content: `<p>O <strong>antivírus</strong> ajuda a detectar, bloquear e remover códigos maliciosos. Seus mecanismos podem reconhecer ameaças conhecidas e comportamentos suspeitos. Manter o antivírus atualizado ajuda a reconhecer ameaças recentes.</p>
      <p>A proteção em tempo real examina arquivos e atividades enquanto são acessados ou executados. Quando um arquivo é suspeito, pode ser colocado em <strong>quarentena</strong>, ficando isolado para reduzir o risco de execução ou propagação.</p>
      <p>O <strong>firewall</strong> monitora e controla o tráfego de rede conforme regras de segurança, incluindo conexões de entrada e saída. Antivírus e firewall têm funções diferentes e complementares; nenhum garante proteção absoluta. Dois antivírus em tempo real podem causar conflitos ou consumo desnecessário de recursos.</p>
      <p>Filtros de spam separam mensagens indesejadas ou potencialmente fraudulentas. Uma assinatura digital validada pode ajudar a verificar a identidade do editor e se o arquivo foi alterado desde a assinatura, mas não garante ausência de vulnerabilidades.</p>`,
      example: 'O antivírus examina arquivos; o firewall controla conexões de rede.'
    },
    {
      heading: '3. Backup, recuperação e manutenção',
      content: `<p><strong>Backup</strong> é a criação de cópias de dados para permitir sua recuperação em caso de perda ou dano.</p>
      <p>No <strong>backup completo</strong>, todos os dados selecionados são copiados em cada execução. No <strong>incremental</strong>, copiam-se os dados alterados desde o último backup realizado, completo ou incremental. No <strong>diferencial</strong>, copiam-se os dados alterados desde o último backup completo.</p>
      <p>O incremental reduz o volume copiado em cada execução, mas a restauração pode depender do backup completo e de várias cópias incrementais. O diferencial acumula as alterações desde o último completo.</p>
      <p><strong>Restaurar</strong> é recuperar dados a partir de uma cópia. Defina os dados, a periodicidade e o destino. Mantenha cópias em locais distintos e teste a restauração periodicamente. Uma mídia desconectada ou separada pode reduzir o impacto de incidentes que atinjam o dispositivo principal ou a rede.</p>
      <p>Um <strong>ponto de restauração do Windows</strong> permite reverter determinadas configurações e arquivos do sistema para um estado anterior; não substitui o backup de documentos pessoais. Ferramentas de recuperação tentam localizar dados excluídos ou perdidos, mas não garantem a recuperação, especialmente se os dados foram sobrescritos. Ao perceber perda, evite gravar novos dados na unidade.</p>`,
      example: 'O backup incremental pode exigir o backup completo e as cópias incrementais posteriores para restaurar os dados.'
    },
    {
      heading: '4. Compactação, criptografia e ferramentas do sistema',
      content: `<p>A <strong>compactação</strong> busca reduzir o tamanho de determinados arquivos ou agrupar arquivos e pastas em um pacote. O formato ZIP é um exemplo. Nem todo arquivo necessariamente fica menor. Na compactação <strong>sem perda</strong>, os dados originais são recuperados exatamente após a descompactação.</p>
      <p>A <strong>criptografia</strong> transforma os dados para proteger sua confidencialidade: o conteúdo fica ilegível sem a chave adequada. Não se confunde com compactação, que busca reduzir ou agrupar dados. O BitLocker, em edições compatíveis do Windows, ajuda a proteger dados armazenados no volume contra acesso não autorizado quando o dispositivo está desligado ou bloqueado. Guarde a chave ou o método de recuperação.</p>
      <p>Um <strong>gerenciador de senhas</strong> armazena e organiza credenciais de forma protegida e pode auxiliar na criação de senhas fortes. Use senha mestra forte e exclusiva. Ferramentas de captura de tela registram imagens do monitor. O Gerenciador de Tarefas acompanha processos em execução e consumo de recursos. Ferramentas de monitoramento podem apresentar uso de processador, memória, disco e rede.</p>
      <p>Utilitários de drivers auxiliam na instalação ou atualização do software que permite a comunicação do sistema com dispositivos. Ferramentas de limpeza removem arquivos temporários ou desnecessários conforme as opções escolhidas. A desfragmentação reorganiza partes de arquivos em HDDs; não deve ser rotina em SSDs, que usam memória flash e mecanismos próprios.</p>`,
      example: 'ZIP agrupa arquivos; criptografia protege o conteúdo por meio de uma chave.'
    },
    {
      heading: '5. Uso seguro e boas práticas com utilitários',
      content: `<p>Obtenha utilitários de fontes oficiais ou confiáveis e verifique sua reputação. Analise permissões e ações pretendidas. Desconfie de falsos otimizadores que exibem alertas enganosos para induzir instalações ou pagamentos desnecessários.</p>
      <p>Não execute arquivos de sites desconhecidos nem desative permanentemente as proteções. Atualizações podem corrigir falhas, melhorar compatibilidade e atualizar mecanismos de proteção, mas não garantem ausência total de vulnerabilidades.</p>
      <p>Em backups automáticos, defina dados, periodicidade e destino; verifique falhas e teste a restauração. Ao tentar recuperar dados, evite gravar novos arquivos na unidade afetada, pois isso pode sobrescrever informações recuperáveis.</p>
      <p>Em órgãos públicos, o uso de utilitários deve considerar necessidade, procedência, licenciamento, segurança e compatibilidade com normas institucionais.</p>`,
      example: 'Antes de instalar um utilitário em um órgão público, verifique origem, licença, segurança e regras institucionais.'
    }
  ],
  summary: [
    'Utilitários auxiliam na manutenção, proteção, organização e otimização do sistema e dos dados.',
    'Antivírus detecta, bloqueia e remove códigos maliciosos; firewall controla o tráfego de rede.',
    'Quarentena isola arquivos suspeitos.',
    'Backup cria cópias; restauração recupera dados.',
    'Completo copia todos os dados selecionados; incremental copia alterações desde o último backup; diferencial copia alterações desde o último completo.',
    'Ponto de restauração não substitui backup de documentos pessoais.',
    'Compactação reduz ou agrupa dados; criptografia protege a confidencialidade.',
    'ZIP é usado para agrupar e compactar arquivos.',
    'Gerenciadores de senhas organizam credenciais protegidas.',
    'O Gerenciador de Tarefas acompanha processos e consumo de recursos.',
    'Desfragmentação tradicional é voltada a HDDs e não deve ser rotina em SSDs.',
    'Obtenha utilitários de fontes confiáveis e mantenha-os atualizados.',
    'Mantenha backups em locais distintos e teste a restauração.',
    'Na recuperação de dados, evite gravar novos arquivos na unidade afetada.',
    'Órgãos públicos devem considerar necessidade, procedência, licenciamento, segurança e normas institucionais.'
  ]
};

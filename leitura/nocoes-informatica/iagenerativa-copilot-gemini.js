
window.STUDY_READINGS = window.STUDY_READINGS || {};
window.STUDY_READINGS['ia-generativa-copilot-gemini'] = {
  title: 'Inteligência Artificial Generativa – Copilot e Gemini',
  intro: 'A inteligência artificial generativa é capaz de produzir novos conteúdos a partir de padrões aprendidos em grandes conjuntos de dados. Nesta leitura, você estudará seus conceitos fundamentais, as ferramentas Microsoft Copilot e Google Gemini, a elaboração de prompts, as limitações dos resultados e o uso responsável em organizações, especialmente no serviço público.',
  sections: [
    {
      heading: '1. Conceitos fundamentais de inteligência artificial generativa',
      content: `<p><strong>Inteligência artificial generativa (IA generativa)</strong> é a área da IA voltada à criação de novos conteúdos, como textos, imagens, áudios, vídeos e códigos, com base em padrões aprendidos durante o treinamento. Diferentemente de sistemas que apenas classificam ou recuperam informações, modelos generativos produzem uma saída nova a partir de uma solicitação e do contexto disponível.</p>
      <p>Os <strong>modelos de linguagem de grande escala (LLMs)</strong> são treinados com grandes conjuntos de dados para processar e gerar linguagem natural. Eles aprendem relações e padrões entre palavras e outros elementos da linguagem. Isso não significa que tenham compreensão humana, memória perfeita ou que garantam respostas verdadeiras e atualizadas.</p>
      <p>Um <strong>prompt</strong> é a instrução ou entrada fornecida pelo usuário. A qualidade do resultado depende, entre outros fatores, da clareza da solicitação, do contexto, do formato desejado e das capacidades e limitações do modelo.</p>
      <p>A geração é chamada de <strong>probabilística</strong> porque o modelo seleciona sequências de saída com base em padrões e probabilidades aprendidos. Modelos <strong>multimodais</strong> podem trabalhar com diferentes modalidades, como texto, imagem e áudio e, em alguns sistemas, vídeo.</p>
      <p>A <strong>janela de contexto</strong> corresponde ao volume de informação que o modelo consegue considerar em uma interação ou etapa de processamento. O treinamento, em linhas gerais, envolve ajustar parâmetros a partir de dados para aprender padrões relevantes.</p>`,
      example: 'Prompt: “Explique o que é inteligência artificial generativa para um candidato a concurso, em linguagem simples, com dois exemplos e um resumo final.” A instrução define público, objetivo, linguagem e formato.',
    },
    {
      heading: '2. Microsoft Copilot e Google Gemini',
      content: `<p>O <strong>Microsoft Copilot</strong> é uma solução de IA generativa associada ao ecossistema Microsoft. O <strong>Google Gemini</strong> é uma família de modelos e serviços de IA desenvolvida pelo Google. Ambos podem auxiliar em tarefas de linguagem natural e produtividade, mas pertencem a ecossistemas distintos.</p>
      <p>Conforme os recursos disponíveis, assistentes integrados a aplicativos podem ajudar a redigir textos, resumir documentos, organizar informações e apoiar a criação ou edição de documentos, apresentações e planilhas. A integração não significa acesso irrestrito aos arquivos: permissões, licenças e configurações continuam relevantes.</p>
      <p>A disponibilidade de funcionalidades pode variar de acordo com a versão do serviço, o tipo de conta, a licença contratada, a região e as configurações administrativas. Portanto, não se deve presumir que todos os usuários tenham os mesmos recursos.</p>
      <p>Resumos e respostas de pesquisa produzidos por IA são pontos de partida. O usuário deve conferir se pontos importantes foram omitidos, verificar a data das informações e consultar as fontes originais, sobretudo quando a informação for relevante.</p>`,
      example: 'Um servidor pode solicitar que um assistente resuma um relatório e organize os principais pontos em tópicos. Antes de utilizar o resumo, deve compará-lo com o documento original e observar as regras de acesso e confidencialidade.',
    },
    {
      heading: '3. Prompts, produtividade e aplicações práticas',
      content: `<p>Um <strong>prompt bem estruturado</strong> apresenta objetivo claro, contexto relevante, formato esperado e restrições necessárias. Também pode indicar público-alvo, tom, extensão, critérios e exemplos do resultado desejado.</p>
      <p>Em tarefas complexas, dividir o trabalho em etapas menores facilita a execução, a revisão e o controle. Depois de avaliar a resposta, o usuário pode refinar o prompt com instruções específicas para corrigir lacunas ou ajustar o resultado.</p>
      <p>Na produção textual, a IA pode sugerir estruturas, revisar clareza e propor alternativas. Na educação, pode apoiar professores na elaboração de exemplos, atividades e explicações, que devem ser avaliados e adaptados pelo docente.</p>
      <p>Na análise de planilhas, é necessário verificar se a ferramenta e a conta estão autorizadas para tratar os dados e conferir cálculos e interpretações. Na programação, a IA pode sugerir trechos de código e explicar erros, mas o código precisa ser testado e revisado, inclusive quanto a falhas e vulnerabilidades.</p>
      <p>Ao automatizar tarefas, devem existir supervisão adequada, validação dos resultados e definição de responsabilidades. Não se deve compartilhar senhas, credenciais ou dados pessoais desnecessários em prompts.</p>`,
      example: 'Para obter uma tabela: “Organize as informações em uma tabela com as colunas tarefa, responsável e prazo. Use linguagem objetiva e não acrescente dados que não estejam no texto fornecido.”',
    },
    {
      heading: '4. Limitações, confiabilidade e avaliação de resultados',
      content: `<p>Uma limitação conhecida é a <strong>alucinação</strong>: a IA pode produzir uma resposta convincente e plausível, mas incorreta, inventada ou sem correspondência confiável com os fatos. A forma segura e confiante da escrita não comprova a veracidade do conteúdo.</p>
      <p>Também podem existir <strong>vieses</strong>, decorrentes dos dados de treinamento ou de escolhas de projeto que favoreçam determinados padrões ou grupos. Além disso, informações podem estar desatualizadas porque o conhecimento do modelo ou suas fontes de consulta possuem limites temporais.</p>
      <p>Informações importantes devem ser verificadas em fontes primárias ou oficiais e comparadas com outras referências confiáveis. Referências bibliográficas geradas pela IA precisam ser verificadas quanto à existência, autoria, título e pertinência. A presença de citações não garante que as fontes existam.</p>
      <p>Uma avaliação de ferramenta para uso institucional deve considerar precisão, segurança, privacidade, custos, acessibilidade e adequação à finalidade. Quando faltar contexto, é adequado solicitar informações adicionais ou explicitar as limitações, em vez de inventar detalhes.</p>
      <p>A revisão humana é especialmente importante quando o conteúdo envolve decisões relevantes, dados sensíveis ou consequências para pessoas. A avaliação crítica deve considerar exatidão, coerência, fontes, possíveis vieses e adequação ao contexto.</p>`,
      example: 'Se a IA apresentar uma lei, estatística ou referência bibliográfica, confirme o texto e a origem em um portal oficial ou na publicação original antes de citar ou tomar uma decisão.',
    },
    {
      heading: '5. Integração, governança e uso institucional',
      content: `<p><strong>Governança de IA</strong> é o conjunto de princípios, papéis, controles e responsabilidades que orienta o desenvolvimento e o uso de inteligência artificial em uma organização. Ela ajuda a assegurar que a tecnologia seja utilizada de forma responsável e compatível com as regras aplicáveis.</p>
      <p>Antes de inserir documentos internos em uma ferramenta pública, o usuário deve avaliar a classificação da informação, as regras institucionais e as condições de privacidade da ferramenta. A integração com sistemas corporativos deve observar controle de acesso, segurança, necessidade e rastreabilidade.</p>
      <p>Em decisões administrativas apoiadas por IA, devem existir supervisão, critérios transparentes e possibilidade de revisão, conforme o impacto da decisão. A transparência pode envolver informar quando e como a IA é utilizada, de acordo com o contexto e as regras aplicáveis.</p>
      <p>A <strong>rastreabilidade</strong> permite registrar operações e apoiar auditorias, responsabilização e investigação de problemas. Políticas internas podem definir ferramentas autorizadas, tipos de dados permitidos, responsabilidades e procedimentos de revisão.</p>
      <p>Na administração pública, a adoção deve considerar interesse público, legalidade, segurança, acessibilidade, transparência e proteção de dados. O objetivo é melhorar serviços e processos sem afastar direitos, controles, supervisão e responsabilidade humana.</p>`,
      example: 'Antes de usar uma IA pública para resumir um processo administrativo, verifique se o documento pode ser compartilhado, se a ferramenta está autorizada e quem revisará e responderá pelo resultado.',
    }
  ],
  summary: [
    'IA generativa cria novos conteúdos com base em padrões aprendidos.',
    'LLMs processam e geram linguagem natural; não garantem verdade ou atualização.',
    'Prompt é a instrução fornecida pelo usuário; clareza e contexto melhoram a resposta.',
    'Copilot é associado à Microsoft; Gemini é desenvolvido pelo Google.',
    'Recursos variam conforme versão, conta, licença, região e configurações.',
    'Prompts eficientes indicam objetivo, contexto, público, formato e restrições.',
    'Alucinações são respostas plausíveis, mas incorretas ou inventadas.',
    'Verifique fatos e referências em fontes primárias ou oficiais.',
    'Não insira dados sensíveis ou credenciais sem autorização e necessidade.',
    'Governança envolve princípios, controles, papéis, transparência e responsabilidade humana.'
  ]
};


window.STUDY_READINGS = window.STUDY_READINGS || {};

window.STUDY_READINGS['uso-responsavel-ia-protecao-informacoes'] = {
  title: 'Uso responsável da IA e proteção de informações',
  intro: 'A inteligência artificial (IA) está presente em atividades profissionais, educacionais e administrativas. Seu uso exige atenção à ética, à privacidade, à segurança, à transparência e à responsabilidade humana. Nesta leitura, você estudará os principais cuidados cobrados em provas de Noções de Informática.',
  sections: [
    {
      heading: '1. Princípios do uso responsável da inteligência artificial',
      content: `
        <p>O uso responsável da inteligência artificial deve considerar os direitos das pessoas, a segurança, a transparência, a equidade e a responsabilidade. A eficiência tecnológica não deve ser buscada ignorando os efeitos que os sistemas podem produzir na sociedade.</p>
        <p><strong>Supervisão humana:</strong> consiste em permitir que pessoas avaliem os resultados produzidos pela IA, identifiquem erros e intervenham quando necessário. A automação não elimina a responsabilidade de quem utiliza ou administra o sistema.</p>
        <p><strong>Transparência:</strong> envolve informar adequadamente quando a IA é utilizada, quais são suas finalidades e quais limitações relevantes devem ser consideradas.</p>
        <p><strong>Explicabilidade:</strong> busca tornar compreensíveis, na medida adequada, os fatores relevantes que influenciaram o funcionamento ou o resultado de um sistema.</p>
        <p><strong>Equidade:</strong> procura evitar discriminações injustificadas. Um sistema pode reproduzir vieses quando seus dados ou critérios refletem desigualdades existentes.</p>
        <p><strong>Inclusão:</strong> exige considerar diferentes usuários, capacidades, idiomas e contextos, incluindo pessoas com deficiência.</p>
        <p><strong>Responsabilização:</strong> pessoas e organizações devem responder pelos usos e decisões que estejam sob sua competência. Em atividades de alto impacto, os resultados da IA precisam de revisão adequada e possibilidade de intervenção.</p>
      `,
      example: 'Um órgão público utiliza IA para auxiliar na análise de solicitações. Um servidor deve conferir o resultado, verificar possíveis erros ou vieses e tomar a decisão conforme as regras aplicáveis. A ferramenta não substitui automaticamente a responsabilidade humana.'
    },
    {
      heading: '2. Privacidade e proteção de informações em ferramentas de IA',
      content: `
        <p>Antes de inserir informações em uma ferramenta de IA, é necessário verificar se os dados podem ser compartilhados e se o serviço está autorizado para aquela finalidade. Ferramentas públicas não devem ser consideradas ambientes de sigilo absoluto.</p>
        <p><strong>Minimização de dados:</strong> recomenda utilizar somente as informações necessárias para alcançar a finalidade pretendida. Não se deve enviar documentos completos quando apenas parte do conteúdo é necessária.</p>
        <p><strong>Anonimização:</strong> busca impedir ou tornar não razoavelmente viável a identificação do titular, considerando os meios disponíveis.</p>
        <p><strong>Pseudonimização:</strong> substitui identificadores diretos por outros elementos. A associação com a pessoa ainda pode ser possível por meio de informações adicionais mantidas separadamente.</p>
        <p>A Lei Geral de Proteção de Dados Pessoais (LGPD) considera sensíveis informações sobre origem racial ou étnica, convicção religiosa, opinião política, saúde, vida sexual, dados genéticos e biométricos, entre outras categorias previstas em lei.</p>
        <p>O envio de prontuários, documentos funcionais ou dados de estudantes a uma IA pública sem autorização pode expor informações pessoais ou sigilosas e violar normas legais ou institucionais.</p>
        <p>Também é importante consultar as configurações e políticas de privacidade da ferramenta para compreender como os dados são tratados, por quanto tempo são retidos e se podem ser utilizados pelo serviço.</p>
      `,
      example: 'Para revisar um relatório, substitua nomes, números de documentos e outros identificadores por informações fictícias, quando possível. Utilize apenas uma ferramenta aprovada para aquela finalidade e não envie dados desnecessários.'
    },
    {
      heading: '3. Propriedade intelectual, autoria e integridade acadêmica',
      content: `
        <p>Textos, imagens, códigos e outros materiais produzidos com auxílio de IA podem envolver questões de propriedade intelectual, direitos autorais, licenças e condições de uso.</p>
        <p>O conteúdo gerado deve ser revisado. É necessário verificar informações, fontes, citações e referências antes de utilizar ou divulgar o material. Uma referência bibliográfica sugerida pela IA não é automaticamente verdadeira: deve-se confirmar sua existência, autoria, título, publicação e pertinência.</p>
        <p><strong>Integridade acadêmica:</strong> exige honestidade na apresentação do trabalho e respeito às regras da instituição. Quando exigido, o uso de IA deve ser declarado. A ferramenta não deve ser utilizada para fabricar resultados, dados ou referências e apresentá-los como reais.</p>
        <p>As condições de utilização de conteúdos gerados ou auxiliados por IA podem depender dos termos do serviço, das fontes envolvidas e da legislação aplicável. Não se deve presumir que todo material gerado possui exclusividade autoral ou está livre de direitos de terceiros.</p>
        <p>O código sugerido por IA também precisa ser testado e revisado quanto ao funcionamento, à segurança, às licenças e à adequação ao projeto.</p>
      `,
      example: 'Se uma IA sugerir uma referência bibliográfica, consulte a publicação original antes de incluí-la no trabalho. Se a instituição exigir declaração de uso da ferramenta, informe essa utilização de maneira honesta.'
    },
    {
      heading: '4. Riscos, segurança e prevenção de incidentes',
      content: `
        <p>O envio de informações confidenciais a uma ferramenta de IA não aprovada pode provocar exposição ou utilização indevida de dados por terceiros ou pelo próprio serviço.</p>
        <p><strong>Prompt injection:</strong> é uma tentativa de manipular o comportamento de um modelo por meio de instruções maliciosas inseridas em conteúdos ou dados externos.</p>
        <p>Mensagens, imagens, áudios e vídeos sintéticos podem ser utilizados em golpes, phishing, fraudes e personificação de pessoas ou instituições. Por isso, solicitações sensíveis devem ser confirmadas por um canal independente e previamente conhecido.</p>
        <p>Entre as medidas de proteção estão o controle de acesso, a classificação da informação, a prevenção contra perda de dados, o treinamento dos usuários e a utilização de camadas complementares de segurança.</p>
        <p><strong>Defesa em profundidade:</strong> significa combinar diferentes controles de segurança, em vez de depender de uma única barreira.</p>
        <p>Se uma informação sigilosa for inserida acidentalmente em uma ferramenta não autorizada, o usuário deve seguir o procedimento institucional de incidente e comunicar imediatamente a equipe responsável. Ocultar o ocorrido pode dificultar a contenção do problema.</p>
        <p>A avaliação de riscos deve considerar a probabilidade e o impacto de falhas, usos indevidos, vieses e exposição de dados. Organizações devem manter procedimentos para identificar, reportar, tratar e aprender com incidentes.</p>
      `,
      example: 'Se alguém enviar um áudio aparentemente produzido por um gestor solicitando uma transferência urgente, confirme o pedido por um telefone ou canal institucional já conhecido antes de realizar qualquer ação.'
    },
    {
      heading: '5. Uso responsável no serviço público e na educação',
      content: `
        <p>No serviço público, a utilização de IA deve estar alinhada ao interesse público, à legalidade, à eficiência e à proteção dos direitos dos cidadãos. A tecnologia deve apoiar a prestação de serviços, sem eliminar os controles administrativos ou a responsabilidade dos agentes públicos.</p>
        <p>Uma decisão administrativa apoiada por IA deve permitir análise, supervisão e revisão conforme as normas e o impacto envolvido. A utilização de tecnologia não dispensa a motivação, os registros e os mecanismos de questionamento aplicáveis.</p>
        <p>Na educação, professores devem avaliar a adequação pedagógica dos materiais gerados, revisar o conteúdo e proteger os dados dos estudantes. Atividades devem considerar correção, faixa etária, objetivos de aprendizagem, acessibilidade e possíveis vieses.</p>
        <p>A análise de desempenho escolar exige cuidado com dados pessoais dos estudantes, transparência, finalidade e revisão humana. A acessibilidade também deve ser considerada, oferecendo meios adequados de acesso e interação a diferentes usuários.</p>
        <p>Na contratação de soluções de IA por órgãos públicos, devem ser avaliados segurança, privacidade, desempenho, transparência, custos, riscos e requisitos legais.</p>
        <p>O servidor que utiliza IA para elaborar um documento oficial continua responsável por revisar o texto e verificar as informações sob sua atribuição. A organização deve acompanhar a solução por meio de monitoramento, avaliação periódica e revisão de riscos e resultados.</p>
      `,
      example: 'Um professor pode utilizar IA para elaborar uma lista de exercícios, mas deve conferir se as questões estão corretas, se correspondem à faixa etária e aos objetivos da aula e se não expõem dados pessoais dos estudantes.'
    }
  ],
  summary: [
    'O uso responsável da IA considera direitos, segurança, transparência, equidade e responsabilidade.',
    'A supervisão humana permite avaliar resultados, corrigir erros e intervir quando necessário.',
    'Minimização de dados significa utilizar apenas as informações necessárias.',
    'Anonimização busca impedir a identificação do titular; pseudonimização substitui identificadores, mas pode permitir associação posterior.',
    'Dados sensíveis incluem informações sobre saúde, religião, opinião política, origem racial ou étnica, vida sexual e dados genéticos ou biométricos.',
    'Conteúdos, referências e códigos gerados por IA precisam ser conferidos.',
    'Prompt injection é uma tentativa de manipular um modelo por meio de instruções maliciosas.',
    'Defesa em profundidade utiliza camadas complementares de controles de segurança.',
    'No serviço público e na educação, a IA deve respeitar regras, proteger dados e manter revisão humana.',
    'A utilização da IA não elimina a responsabilidade de pessoas e organizações.'
  ]
};

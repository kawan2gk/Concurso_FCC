# Concurso FCC — Conhecimentos Gerais

Site estático organizado por disciplina e tema.

## Estrutura de pastas
- `questoes/geografia-historia-maranhao/`: arquivos dos temas dessa disciplina.
- `questoes/lingua-portuguesa/`: arquivos dos temas de Língua Portuguesa.
- `questoes/nocoes-informatica/`: temas de Informática.
- `questoes/nocoes-informatica/hardware-software/blocos.js`: banco atual com 50 questões, em cinco blocos de dez.
- `js/catalogo.js`: lista disciplinas e temas e aponta para o arquivo de cada tema.
- `js/app.js`: navegação, embaralhamento, correção e progresso.
- `style.css`: aparência do site.

## Como adicionar um tema
1. Crie uma pasta para o tema dentro da disciplina correspondente.
2. Crie um arquivo JavaScript próprio para as questões, seguindo o formato de `blocos.js`.
3. Registre o tema em `js/catalogo.js`, informando `id`, `name`, `description`, `file`, `questionSet`, `blocks` e `questionsPerBlock`.
4. O carregamento do arquivo é automático: basta informar o caminho correto no campo `file` do catálogo.

Cada questão deve ter `id`, `question`, `options` (cinco textos), `answer` (letra A a E na ordem original), `explanation` e `block`. O sistema embaralha as questões e as alternativas automaticamente e preserva a alternativa correta.

## Executar e publicar
Abra `index.html` no navegador ou publique todos os arquivos na raiz de um repositório GitHub e habilite GitHub Pages em Settings > Pages > Deploy from a branch > main > /(root).

O progresso fica salvo no navegador por meio de localStorage. As 50 questões existentes são material inédito de treinamento em estilo FCC, não transcrições oficiais da banca.


## Leituras por tema
Cada tema pode ter um arquivo independente em `leituras/`. O catálogo informa `readingFile` e `readingSet`; o arquivo define explicações, exemplos e resumo. As questões permanecem em arquivos separados na pasta `questoes/`. O tema Sistemas operacionais – Windows já possui leitura inicial; seus cinco blocos estão preparados na navegação, mas as questões serão cadastradas posteriormente.

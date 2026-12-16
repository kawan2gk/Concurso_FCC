const $ = s => document.querySelector(s);
const letters = ['A', 'B', 'C', 'D', 'E'];
const loadedFiles = new Set();

function loadScript(file, label) {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject(new Error(label + ' ainda não foi cadastrado.'));
            return;
        }

        if (loadedFiles.has(file)) {
            resolve();
            return;
        }

        const script = document.createElement('script');
        script.src = file;

        script.onload = () => {
            loadedFiles.add(file);
            resolve();
        };

        script.onerror = () =>
            reject(new Error('Não foi possível carregar ' + label + ': ' + file));

        document.body.append(script);
    });
}

const loadTopicFile = topic =>
    loadScript(topic.file, 'o arquivo de questões');

const loadReading = topic =>
    loadScript(topic.readingFile, 'o arquivo de leitura');

const loadPractice = topic =>
    loadScript(topic.practiceFile, 'o arquivo de propostas de redação');

const state = {
    discipline: null,
    topic: null,
    block: 1,
    index: 0,
    questions: [],
    selected: null,
    validated: false,
    results: [],
    answers: {},
    completed: JSON.parse(
        localStorage.getItem('fccStudyProgress') || '{}'
    ),
    view: 'disciplines'
};

const shuffle = list => {
    const a = [...list];

    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }

    return a;
};

const key = () =>
    `${state.topic?.id || 'none'}-bloco-${state.block}`;

function save() {
    localStorage.setItem(
        'fccStudyProgress',
        JSON.stringify(state.completed)
    );
}

function allTopics() {
    return window.STUDY_CATALOG.flatMap(d => d.topics || []);
}

function showOnly(id) {
    ['homeSection', 'readingSection', 'quizSection', 'resultSection']
        .forEach(x => {
            const element = $('#' + x);

            if (element) {
                element.classList.toggle('hidden', x !== id);
            }
        });
}

function renderProgress() {
    const rows = Object.values(state.completed);

    const done = rows.reduce(
        (n, r) => n + (Number.isFinite(r.answered) ? r.answered : (r.total || 0)),
        0
    );

    const correct = rows.reduce(
        (n, r) => n + (r.score || 0),
        0
    );

    // O progresso considera somente temas com banco de questões.
    // Leituras e propostas de redação não entram no denominador.
    const total = allTopics()
        .filter(t => t.file && t.questionsAvailable !== false && !t.practiceFile)
        .reduce(
            (n, t) => n + Number(t.blocks || 5) * Number(t.questionsPerBlock || 10),
            0
        );

    $('#overallPercent').textContent =
        (total ? Math.round(correct / total * 100) : 0) + '%';

    $('#overallBar').style.width =
        (total ? Math.min(100, correct / total * 100) : 0) + '%';

    const answeredCount = $('#answeredCount');
    const correctCount = $('#correctCount');

    correctCount.textContent = correct + ' acertos';
    answeredCount.textContent = done + ' questões respondidas';

    if (correctCount.parentElement === answeredCount.parentElement) {
        correctCount.parentElement.insertBefore(
            correctCount,
            answeredCount
        );
    }

    correctCount.style.fontSize = '16px';
    answeredCount.style.fontSize = '16px';

    $('#totalAnswered').textContent = done;
    $('#topicCount').textContent = allTopics().length;
}

function card(title, description, meta, action, kind = '') {
    const b = document.createElement('button');

    b.className = 'block-card ' + kind;

    b.innerHTML = `
        <div class="card-top">
            <span class="block-number">✦</span>
            <span class="status">Acessar</span>
        </div>
        <h3>${title}</h3>
        <p>${description || meta || ''}</p>
    `;

    b.onclick = action;

    return b;
}

function setBreadcrumb(html) {
    $('#breadcrumb').classList.remove('hidden');
    $('#breadcrumb').innerHTML = html;
}

function renderDisciplines() {
    state.view = 'disciplines';
    state.discipline = null;
    state.topic = null;

    $('#homeTitle').textContent = 'Disciplinas';
    $('#breadcrumb').classList.add('hidden');
    $('#catalog').innerHTML = '';

    showOnly('homeSection');

    window.STUDY_CATALOG.forEach(d =>
        $('#catalog').append(
            card(
                d.name,
                d.description,
                `${(d.topics || []).length} temas`,
                () => renderTopics(d.id)
            )
        )
    );

    renderProgress();
}

function renderTopics(id) {
    const d = window.STUDY_CATALOG.find(x => x.id === id);

    if (!d) {
        alert('Disciplina não encontrada.');
        return;
    }

    state.view = 'topics';
    state.discipline = d;
    state.topic = null;

    $('#homeTitle').textContent = d.name;

    setBreadcrumb(`
        <button class="return-button compact" id="toDisciplines">
            ← Retornar às disciplinas
        </button>
        <span>/ ${d.name}</span>
    `);

    $('#toDisciplines').onclick = renderDisciplines;

    $('#catalog').innerHTML = '';

    showOnly('homeSection');

    if (!d.topics?.length) {
        $('#catalog').append(
            card(
                'Temas em preparação',
                'Os temas desta disciplina serão adicionados aqui.',
                '',
                () => {}
            )
        );

        return;
    }

    // AGRUPAMENTO DOS TÓPICOS POR MÓDULO.

    let currentModule = null;

    d.topics.forEach(t => {

        if (t.module && t.module !== currentModule) {
            currentModule = t.module;

            const moduleHeading = document.createElement('div');

            moduleHeading.className = 'module-heading full-row';

            moduleHeading.innerHTML = `
                <span class="eyebrow">MÓDULO ${t.module}</span>
                <h3>${t.moduleTitle || 'Conteúdo programático'}</h3>
            `;

            $('#catalog').append(moduleHeading);
        }

        const topicCard = card(
            t.name,
            t.description,
            `${t.blocks || 5} blocos`,
            () => renderBlocks(t)
        );

        $('#catalog').append(topicCard);
    });
}

function renderReadingContent(reading) {
    $('#readingContent').innerHTML = `
        <div class="reading-heading">
            <span class="eyebrow">MATERIAL DE ESTUDO</span>
            <h2>${reading.title || state.topic?.name || 'Material de estudo'}</h2>
            <p>${reading.intro || ''}</p>
        </div>

        ${(reading.sections || []).map((section, index) => `
            <section class="reading-section">
                <h3>${section.heading || section.title || section.name || `Seção ${index + 1}`}</h3>
                <div>${section.content || section.text || ''}</div>

                ${section.example ? `
                    <div class="reading-example">
                        <b>Exemplo</b>
                        <p>${section.example}</p>
                    </div>
                ` : ''}
            </section>
        `).join('')}

        <div class="reading-summary">
            <h3>Resumo para revisão</h3>
            <ul>
                ${Array.isArray(reading.summary)
                    ? reading.summary.map(item => `<li>${item}</li>`).join('')
                    : reading.summary
                        ? `<li>${reading.summary}</li>`
                        : '<li>Revise os conceitos apresentados nas seções anteriores.</li>'}
            </ul>
        </div>

        <div class="reading-footer">
            <button
                type="button"
                class="return-button"
                id="returnToTopicsFromReading"
            >
                ← Retornar aos blocos do tema
            </button>
        </div>
    `;

    $('#returnToTopicsFromReading').onclick = () => {
        backToBlocks();
    };
}

async function openReading() {
    try {
        if (state.topic.readingAvailable === false) {
            throw new Error(
                'A leitura deste tema ainda será cadastrada.'
            );
        }

        await loadReading(state.topic);

        const readingKey =
            state.topic.readingSet || state.topic.id;

        const reading =
            window.STUDY_READINGS?.[readingKey] ||
            window.READING_SETS?.[readingKey];

        if (!reading) {
            throw new Error(
                'O conteúdo de leitura não foi encontrado. Verifique a chave de registro no arquivo.'
            );
        }

        renderReadingContent(reading);

        showOnly('readingSection');

        $('#backFromReading').textContent =
            '← Retornar aos blocos do tema';

        state.view = 'reading';

    } catch (err) {
        alert(err.message);
    }
}


function renderBlocks(topic) {
    state.view = 'blocks';
    state.topic = topic;

    $('#homeTitle').textContent = topic.name;

    setBreadcrumb(`
        <button class="return-button compact" id="toTopics">
            ← Retornar aos temas
        </button>

        <span>/</span>

        <button class="return-button compact" id="toDisciplines">
            ← Retornar às disciplinas
        </button>

        <span>/ ${topic.name}</span>
    `);

    $('#toTopics').onclick = () => {
        renderTopics(state.discipline.id);
    };

    $('#toDisciplines').onclick = renderDisciplines;

    $('#catalog').innerHTML = '';

    showOnly('homeSection');

    // CARTÃO DE LEITURA

    if (topic.readingFile) {
        const readingReady =
            topic.readingAvailable !== false;

        const readingCard = card(
            'Leitura do tema',
            readingReady
                ? 'Acesse o material teórico e as orientações de estudo.'
                : 'Material de leitura em preparação.',
            '',
            () => readingReady
                ? openReading()
                : alert('A leitura deste tema ainda será cadastrada.'),
            'reading-card'
        );

        readingCard.querySelector('.status').textContent =
            readingReady ? 'Ler conteúdo' : 'Em breve';

        if (!readingReady) {
            readingCard.disabled = true;
            readingCard.classList.add('card-disabled');
        }

        $('#catalog').append(readingCard);
    }

    // TRATAMENTO ESPECIAL PARA PRÁTICA DE REDAÇÃO

    if (topic.practiceFile) {
        const heading = document.createElement('div');

        heading.className =
            'section-head block-list-heading full-row';

        heading.innerHTML = `
            <div>
                <span class="eyebrow">TREINAMENTO</span>
                <h2>Propostas de redação</h2>
                <p>Escolha um tema para ler o texto motivador e conhecer a proposta.</p>
            </div>
        `;

        $('#catalog').append(heading);

        const grid = document.createElement('div');

        grid.className = 'block-grid full-row';

        openPracticeMenu(grid);

        return;
    }

    // FUNCIONAMENTO NORMAL DOS BLOCOS DE QUESTÕES

    const heading = document.createElement('div');

    heading.className =
        'section-head block-list-heading full-row';

    heading.innerHTML = `
        <div>
            <span class="eyebrow">FIXAÇÃO DO CONTEÚDO</span>
            <h2>Blocos de questões</h2>
        </div>
    `;

    $('#catalog').append(heading);

    const grid = document.createElement('div');

    grid.className = 'block-grid full-row';

    const totalBlocks = Number(topic.blocks || 5);
    const questionsPerBlock = Number(topic.questionsPerBlock || 10);

    for (let n = 1; n <= totalBlocks; n++) {
        const r = state.completed[
            `${topic.id}-bloco-${n}`
        ];

        const ready =
            !!topic.file && topic.questionsAvailable !== false;

        const blockDetail =
            window.BLOCK_DETAILS?.[topic.id]?.[n] || {};

        const blockTitle =
            blockDetail.title || 'Conteúdo do bloco';

        const blockDescription =
            blockDetail.description ||
            'Resolva as questões e revise os conceitos abordados neste bloco.';

        const progressText = r
            ? `${r.score}/${r.total} acertos`
            : 'Prática e revisão';

        const item = card(
            `Bloco ${n}: ${blockTitle}`,
            ready
                ? `${blockDescription} · ${questionsPerBlock} questões · ${progressText}`
                : 'Questões em preparação',
            '',
            () => ready
                ? startBlock(n)
                : alert(
                    'As questões deste tema ainda serão cadastradas.'
                )
        );

        if (!ready) {
            item.disabled = true;
            item.classList.add('card-disabled');

            item.querySelector('.status').textContent =
                'Em breve';
        }

        grid.append(item);
    }

    $('#catalog').append(grid);

    renderProgress();
}


async function openPracticeMenu(container) {
    try {
        await loadPractice(state.topic);

        const topics =
            window.PRACTICE_SETS?.[state.topic.practiceSet];

        if (!topics || !topics.length) {
            throw new Error(
                'As propostas de redação não foram encontradas.'
            );
        }

        topics.forEach((theme, index) => {
            const item = card(
                theme.title,
                'Texto motivador e proposta de redação.',
                '',
                () => openPracticeTopic(theme),
                'practice-card'
            );

            item.querySelector('.block-number').textContent =
                String(index + 1).padStart(2, '0');

            item.querySelector('.status').textContent =
                'Ler proposta';

            container.append(item);
        });

        $('#catalog').append(container);

    } catch (err) {
        alert(err.message);
    }
}


function openPracticeTopic(theme) {
    state.view = 'practice-topic';

    $('#readingContent').innerHTML = `
        <div class="reading-heading">
            <span class="eyebrow">PRÁTICA DE REDAÇÃO</span>

            <h2>${theme.title}</h2>

            <p>
                Leia atentamente o texto motivador e, em seguida,
                observe a proposta de redação.
            </p>
        </div>

        <section class="reading-section">
            <h3>Texto motivador</h3>

            <div class="motivating-text">
                ${theme.motivatingText}
            </div>
        </section>

        <section class="reading-section proposal-section">
            <h3>Proposta de redação</h3>

            <div class="proposal-content">
                <p>${theme.proposal}</p>
            </div>
        </section>

        <div class="reading-footer">
            <button
                type="button"
                class="return-button"
                id="returnToPracticeThemes"
            >
                ← Voltar aos temas
            </button>
        </div>
    `;

    showOnly('readingSection');

    $('#backFromReading').textContent =
        '← Voltar aos temas';

    $('#returnToPracticeThemes').onclick = () => {
        renderBlocks(state.topic);
    };
}


// ======================================================
// NORMALIZAÇÃO DOS FORMATOS DE QUESTÕES
// ======================================================

function getQuestionOptions(options, answer) {
    let entries = [];

    if (Array.isArray(options)) {
        entries = options.map((value, index) => [
            letters[index],
            value
        ]);
    } else if (options && typeof options === 'object') {
        entries = Object.entries(options);
    }

    return entries.map(([letter, value]) => ({
        letter,
        text: typeof value === 'string'
            ? value
            : value?.text || '',
        correct: letter === answer
    }));
}

function getModernQuestions(topic, blockNumber) {
    const questionKey =
        topic.questionSet || topic.id;

    const source =
        window.QUESTION_SETS?.[questionKey];

    if (!Array.isArray(source)) {
        return null;
    }

    return source
        .filter(q => Number(q.block) === Number(blockNumber))
        .map(q => {
            const answer =
                q.answer || q.correctAnswer || q.correct;

            return {
                ...q,
                question:
                    q.question || q.statement || q.enunciado || '',
                explanation:
                    q.explanation || q.comment || '',
                options: getQuestionOptions(q.options, answer)
            };
        });
}

function getLegacyQuestions(topic, blockNumber) {
    const questionKey =
        topic.questionSet || topic.id;

    const source =
        window.STUDY_QUESTIONS?.[questionKey];

    if (!source || !Array.isArray(source.blocks)) {
        return null;
    }

    const selectedBlock = source.blocks.find((block, index) =>
        Number(block.block || block.number || index + 1) ===
        Number(blockNumber)
    );

    if (!selectedBlock) {
        return [];
    }

    return (selectedBlock.questions || []).map(q => {
        const answer =
            q.answer || q.correctAnswer || q.correct;

        return {
            ...q,
            question:
                q.question || q.statement || q.enunciado || '',
            explanation:
                q.explanation || q.comment || '',
            options: getQuestionOptions(q.options, answer)
        };
    });
}


// ======================================================
// INÍCIO DO BLOCO
// ======================================================

async function startBlock(n) {
    try {
        if (state.topic.questionsAvailable === false) {
            throw new Error(
                'As questões deste tema ainda serão cadastradas.'
            );
        }

        await loadTopicFile(state.topic);

    } catch (err) {
        alert(err.message);
        return;
    }

    state.block = n;
    state.index = 0;
    state.selected = null;
    state.validated = false;
    state.results = [];
    state.answers = {};

    let source =
        getModernQuestions(state.topic, n);

    if (source === null) {
        source =
            getLegacyQuestions(state.topic, n);
    }

    if (source === null) {
        alert(
            'O banco de questões não foi encontrado. Verifique o registro QUESTION_SETS ou STUDY_QUESTIONS no arquivo.'
        );
        return;
    }

    state.questions = shuffle(source)
        .map(q => ({
            ...q,
            options: shuffle(q.options || [])
        }))
        .map(q => ({
            ...q,
            correctOption:
                q.options.find(o => o.correct)?.text
        }));

    if (!state.questions.length) {
        alert('Este bloco ainda não possui questões cadastradas.');
        return;
    }

    const invalidQuestion = state.questions.find(q =>
        !q.correctOption ||
        q.options.length === 0
    );

    if (invalidQuestion) {
        alert(
            'Foi encontrada uma questão sem alternativa correta identificada. Verifique o gabarito no arquivo de questões.'
        );
        return;
    }

    $('#blockLabel').textContent = 'Bloco ' + n;
    $('#quizTitle').textContent = state.topic.name;

    showOnly('quizSection');

    renderQuestion();
}


// ======================================================
// EXIBIÇÃO DAS QUESTÕES
// ======================================================

function renderQuestion() {
    const qs = state.questions;
    const q = qs[state.index];

    if (state.answers[state.index] !== undefined) {
        state.selected = state.answers[state.index];
    }

    $('#questionCounter').textContent =
        `QUESTÃO ${state.index + 1} DE ${qs.length}`;

    $('#blockScore').textContent =
        state.results.filter(r => r.correct).length + '/' + qs.length;

    $('#blockBar').style.width =
        (state.results.length / qs.length * 100) + '%';

    let html = `
        <div class="question-card">
            <div class="question-number">
                QUESTÃO ${state.index + 1}
            </div>

            <div class="question-text">
                ${q.question}
            </div>
    `;

    q.options.forEach((op, i) => {
        const chosen = state.selected === op.text;

        let cl = 'option' + (chosen ? ' selected' : '');

        if (state.validated) {
            if (op.correct) {
                cl += ' correct';
            } else if (chosen) {
                cl += ' wrong';
            }
        }

        html += `
            <label class="${cl}">
                <input
                    type="radio"
                    name="answer"
                    value="${i}"
                    ${chosen ? 'checked' : ''}
                    ${state.validated ? 'disabled' : ''}
                >

                <span class="letter">${letters[i]}</span>
                <span>${op.text}</span>
            </label>
        `;
    });

    html += '</div>';

    $('#questionArea').innerHTML = html;

    $('#questionArea')
        .querySelectorAll('input')
        .forEach(inp => {
            inp.addEventListener('change', e => {
                if (state.validated) return;

                state.selected =
                    q.options[Number(e.target.value)].text;

                state.answers[state.index] = state.selected;

                renderQuestion();
            });
        });

    $('#validateAnswer').classList.remove('hidden');

    $('#validateAnswer').disabled =
        !state.selected || state.validated;

    $('#nextQuestion').classList.remove('hidden');

    $('#nextQuestion').disabled = false;

    $('#nextQuestion').textContent =
        state.index === qs.length - 1
            ? 'Concluir bloco e ver resultado'
            : 'Próxima questão →';

    $('#finishArea').classList.add('hidden');

    $('#validationFeedback').classList.toggle(
        'hidden',
        !state.validated
    );

    if (state.validated) {
        const ok = state.selected === q.correctOption;

        $('#validationFeedback').className =
            'validation-feedback ' +
            (ok ? 'feedback-good' : 'feedback-bad');

        $('#validationFeedback').innerHTML = `
            <strong>
                ${ok ? '✓ Resposta correta!' : '✗ Resposta incorreta.'}
            </strong>

            <p>
                ${
                    ok
                        ? 'Muito bem!'
                        : `A resposta correta é ${
                            letters[
                                q.options.findIndex(o => o.correct)
                            ]
                        }.`
                }

                ${q.explanation || ''}
            </p>
        `;

    } else {
        $('#validationFeedback').innerHTML = '';
    }

    $('#finishBlock').textContent =
        'Concluir bloco e ver resultado';
}


// ======================================================
// VALIDAÇÃO E AVANÇO
// ======================================================

function validateAnswer() {
    if (!state.selected || state.validated) return;

    state.answers[state.index] = state.selected;
    state.validated = true;

    renderQuestion();
}

function recordCurrent() {
    const q = state.questions[state.index];

    if (
        state.results.some(
            r => r.questionIndex === state.index
        )
    ) {
        return;
    }

    const selected =
        state.answers[state.index] ?? state.selected ?? null;

    state.results.push({
        id: q.id,
        questionIndex: state.index,
        selected,
        unanswered: selected === null,
        correct: selected !== null && selected === q.correctOption
    });
}

function advanceQuestion() {
    recordCurrent();

    if (state.index < state.questions.length - 1) {
        state.index++;

        state.selected =
            state.answers[state.index] ?? null;

        state.validated = false;

        renderQuestion();

    } else {
        showResult();
    }
}


// ======================================================
// RESULTADO DO BLOCO
// ======================================================

function showResult() {
    while (state.results.length < state.questions.length) {
        const i = state.results.length;
        const q = state.questions[i];
        const selected = state.answers[i] ?? null;

        state.results.push({
            id: q.id,
            questionIndex: i,
            selected,
            unanswered: selected === null,
            correct: selected !== null && selected === q.correctOption
        });
    }

    const score = state.results.filter(r => r.correct).length;
    const unanswered = state.results.filter(r => r.unanswered || r.selected === null).length;
    const answered = state.questions.length - unanswered;
    const wrong = answered - score;

    const previousResult = state.completed[key()];
    const bestScore = Math.max(previousResult?.score || 0, score);
    const keepCurrentAttempt = score >= (previousResult?.score || 0);

    state.completed[key()] = {
        score: bestScore,
        total: state.questions.length,
        answered: keepCurrentAttempt ? answered : (previousResult?.answered ?? answered),
        unanswered: keepCurrentAttempt ? unanswered : (previousResult?.unanswered ?? unanswered)
    };

    save();
    renderProgress();

    $('#resultTitle').textContent = 'Bloco ' + state.block + ' concluído';
    $('#resultPercent').textContent = Math.round(score / state.questions.length * 100) + '%';
    $('#resultSummary').textContent =
        `Acertos: ${score} · Erros: ${wrong} · Não respondidas: ${unanswered}.`;

    $('#answerReview').innerHTML = state.questions.map((q, i) => {
        const r = state.results[i];
        const ok = r.correct;
        const notAnswered = r.unanswered || r.selected === null;
        const letter = letters[q.options.findIndex(o => o.correct)];
        const status = notAnswered ? 'Não respondida' : (ok ? 'Correta' : 'Incorreta');
        const tagClass = notAnswered ? 'unanswered' : (ok ? 'good' : 'bad');

        return `
            <div class="review-item">
                <strong>
                    Questão ${i + 1} ·
                    <span class="review-tag ${tagClass}">${status}</span>
                </strong>
                <p>
                    Sua resposta: ${notAnswered ? 'Não respondida' : r.selected} ·
                    Gabarito: ${letter}. ${q.explanation || ''}
                </p>
            </div>
        `;
    }).join('');

    // Exibe a tela de resultado depois da última questão.
    showOnly('resultSection');

    const advanceButton = $('#advanceBlock');
    const totalBlocks = Number(state.topic.blocks || 5);
    const minimumScore = Math.ceil(state.questions.length * 0.8);

    // Só libera o próximo bloco com pelo menos 80% de aproveitamento.
    const canAdvance =
        score >= minimumScore &&
        state.block < totalBlocks;

    advanceButton.classList.toggle('hidden', !canAdvance);

    if (canAdvance) {
        advanceButton.textContent =
            `Avançar para o Bloco ${state.block + 1} →`;
    }
}


// ======================================================
// RETORNAR AOS BLOCOS
// ======================================================

function backToBlocks() {
    if (!state.topic) {
        renderDisciplines();
        return;
    }

    renderBlocks(state.topic);
}


// ======================================================
// NAVEGAÇÃO
// ======================================================

$('#backHome').onclick = backToBlocks;

$('#backFromReading').onclick = backToBlocks;

$('#backBlocks').onclick = () => {
    if (state.discipline) renderTopics(state.discipline.id);
    else renderDisciplines();
};

$('#retryBlock').onclick = () =>
    startBlock(state.block);

$('#advanceBlock').onclick = () =>
    startBlock(state.block + 1);

$('#validateAnswer').onclick = validateAnswer;

$('#nextQuestion').onclick = advanceQuestion;

$('#finishBlock').onclick = advanceQuestion;


// ======================================================
// APAGAR PROGRESSO
// ======================================================

$('#resetProgress').onclick = () => {
    if (
        confirm(
            'Deseja apagar todo o progresso salvo neste navegador?'
        )
    ) {
        state.completed = {};

        save();
        renderProgress();

        if (state.topic && state.view === 'blocks') {
            renderBlocks(state.topic);
        }
    }
};


// ======================================================
// ATUALIZAR MATERIAL
// ======================================================

const refreshButton = $('#refreshMaterial');

if (refreshButton) {
    refreshButton.addEventListener('click', function () {
        this.disabled = true;
        this.textContent = 'Atualizando...';

        const url = new URL(window.location.href);

        url.searchParams.set(
            'atualizar',
            Date.now().toString()
        );

        window.location.replace(url.toString());
    });
}


// ======================================================
// INICIALIZAÇÃO
// ======================================================

window.STUDY_READINGS = window.STUDY_READINGS || {};
window.READING_SETS = window.READING_SETS || {};
window.STUDY_QUESTIONS = window.STUDY_QUESTIONS || {};
window.QUESTION_SETS = window.QUESTION_SETS || {};

renderDisciplines();

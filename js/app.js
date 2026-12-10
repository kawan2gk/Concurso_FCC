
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
            $('#' + x).classList.toggle('hidden', x !== id);
        });
}

function renderProgress() {
    const rows = Object.values(state.completed);

    const done = rows.reduce(
        (n, r) => n + (r.total || 0),
        0
    );

    const correct = rows.reduce(
        (n, r) => n + (r.score || 0),
        0
    );

    const total = allTopics().reduce(
        (n, t) => n + (t.blocks || 0) * (t.questionsPerBlock || 0),
        0
    );

    $('#overallPercent').textContent =
        (done ? Math.round(correct / done * 100) : 0) + '%';

    $('#overallBar').style.width =
        (total ? Math.min(100, done / total * 100) : 0) + '%';

    $('#answeredCount').textContent =
        done + ' questões respondidas';

    $('#correctCount').textContent =
        correct + ' acertos';
    
    // Cria o botão Atualizar Material apenas uma vez.
if (!document.getElementById('refreshMaterial')) {
    const button = document.createElement('button');

    button.id = 'refreshMaterial';
    button.type = 'button';
    button.textContent = '↻ Atualizar Material';

    button.style.cssText = `
        display: block;
        margin-top: 12px;
        padding: 10px 18px;
        border: none;
        border-radius: 8px;
        background: #173b78;
        color: white;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
    `;

    button.addEventListener('click', () => {
        button.textContent = 'Atualizando...';
        button.disabled = true;

        const novaVersao = Date.now();

        window.location.replace(
            window.location.pathname +
            '?atualizar=' + novaVersao +
            window.location.hash
        );
    });

    $('#correctCount').insertAdjacentElement('afterend', button);
}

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


document.getElementById('refreshMaterial').addEventListener('click', async function () {
    const button = this;

    button.disabled = true;
    button.textContent = 'Atualizando...';

    try {
        // Verifica se o site publicado está acessível.
        const response = await fetch(
            window.location.pathname + '?verificar=' + Date.now(),
            { cache: 'no-store' }
        );

        if (!response.ok) {
            throw new Error('Não foi possível verificar a versão publicada.');
        }

        // Recarrega a página sem utilizar a versão armazenada em cache.
        window.location.reload();
    } catch (error) {
        alert('Não foi possível atualizar agora. Verifique sua conexão e tente novamente.');
        button.disabled = false;
        button.textContent = '↻ Atualizar Material';
    }
});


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

    d.topics.forEach(t =>
        $('#catalog').append(
            card(
                t.name,
                t.description,
                `${t.blocks} blocos`,
                () => renderBlocks(t)
            )
        )
    );
}

function renderReadingContent(reading) {
    $('#readingContent').innerHTML = `
        <div class="reading-heading">
            <span class="eyebrow">MATERIAL DE ESTUDO</span>
            <h2>${reading.title}</h2>
            <p>${reading.intro || ''}</p>
        </div>

        ${(reading.sections || []).map(section => `
            <section class="reading-section">
                <h3>${section.heading}</h3>
                <div>${section.content}</div>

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
                ${(reading.summary || []).map(item => `
                    <li>${item}</li>
                `).join('')}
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
        await loadReading(state.topic);

        const reading =
            window.STUDY_READINGS?.[state.topic.readingSet];

        if (!reading) {
            throw new Error(
                'O conteúdo de leitura não foi encontrado.'
            );
        }

        renderReadingContent(reading);

        showOnly('readingSection');

        $('#backFromReading').textContent =
            '← Retornar aos blocos do tema';

        state.view = 'reading';

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    } catch (err) {
        alert(err.message);
    }
}

function renderBlocks(topic) {
    state.view = 'blocks';
    state.topic = topic;

    $('#homeTitle').textContent = topic.name;

    setBreadcrumb(`
        <button class="return-button compact" id="toDisciplines">
            ← Retornar às disciplinas
        </button>

        <span>/</span>

        <button class="return-button compact" id="toTopics">
            ← Retornar aos temas
        </button>

        <span>/ ${topic.name}</span>
    `);

    $('#toDisciplines').onclick = renderDisciplines;

    $('#toTopics').onclick = () => {
        renderTopics(state.discipline.id);
    };

    $('#catalog').innerHTML = '';

    showOnly('homeSection');

    if (topic.readingFile) {
        const readingCard = card(
            'Leitura do tema',
            'Acesse o material teórico, exemplos e resumo para revisão.',
            '',
            openReading,
            'reading-card'
        );

        readingCard.querySelector('.status').textContent =
            'Ler conteúdo';

        $('#catalog').append(readingCard);
    }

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

    for (let n = 1; n <= topic.blocks; n++) {
        const r = state.completed[
            `${topic.id}-bloco-${n}`
        ];

        const ready = !!topic.file;

        const item = card(
            `Bloco ${n}`,
            ready
                ? `${topic.questionsPerBlock} questões · ${
                    r
                        ? `${r.score}/${r.total} acertos`
                        : 'Prática e revisão'
                }`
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

async function startBlock(n) {
    try {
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

    const source =
        window.QUESTION_SETS[state.topic.questionSet] || [];

    state.questions = shuffle(
        source.filter(q => q.block === n)
    )
        .map(q => ({
            ...q,
            options: shuffle(
                q.options.map((text, i) => ({
                    text,
                    correct: letters[i] === q.answer
                }))
            )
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

    $('#blockLabel').textContent = 'Bloco ' + n;
    $('#quizTitle').textContent = state.topic.name;

    showOnly('quizSection');

    renderQuestion();

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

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

    // Botão de validação: opcional.
    $('#validateAnswer').classList.remove('hidden');

    $('#validateAnswer').disabled =
        !state.selected || state.validated;

    // Botão de próxima questão: sempre disponível.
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
        correct:
            selected !== null && selected === q.correctOption
    });
}

function advanceQuestion() {
    // Não exige validação para avançar.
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

function showResult() {
    while (state.results.length < state.questions.length) {
        const i = state.results.length;
        const q = state.questions[i];

        const selected = state.answers[i] ?? null;

        state.results.push({
            id: q.id,
            questionIndex: i,
            selected,
            correct:
                selected !== null && selected === q.correctOption
        });
    }

    const score =
        state.results.filter(r => r.correct).length;

    state.completed[key()] = {
        score,
        total: state.questions.length
    };

    save();
    renderProgress();

    $('#resultTitle').textContent =
        'Bloco ' + state.block + ' concluído';

    $('#resultPercent').textContent =
        Math.round(score / state.questions.length * 100) + '%';

    $('#resultSummary').textContent =
        `Você acertou ${score} de ${state.questions.length} questões e errou ${state.questions.length - score}.`;

    $('#answerReview').innerHTML =
        state.questions.map((q, i) => {
            const r = state.results[i];
            const ok = r.correct;

            const letter =
                letters[q.options.findIndex(o => o.correct)];

            return `
                <div class="review-item">
                    <strong>
                        Questão ${i + 1} ·

                        <span class="review-tag ${ok ? 'good' : 'bad'}">
                            ${ok ? 'Correta' : 'Incorreta'}
                        </span>
                    </strong>

                    <p>
                        Sua resposta: ${r.selected ?? 'Não respondida'} ·
                        Gabarito: ${letter}. ${q.explanation || ''}
                    </p>
                </div>
            `;
        }).join('');

    showOnly('resultSection');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// RETORNA À TELA DOS BLOCOS DO TEMA ATUAL.
function backToBlocks() {
    if (!state.topic) {
        renderDisciplines();
        return;
    }

    renderBlocks(state.topic);

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Botões de navegação.
$('#backHome').onclick = backToBlocks;

// Botão de retorno da leitura: volta aos blocos do tema.
$('#backFromReading').onclick = backToBlocks;

// Botão de retorno dos resultados: volta aos blocos do tema.
$('#backBlocks').onclick = backToBlocks;

$('#retryBlock').onclick = () =>
    startBlock(state.block);

$('#validateAnswer').onclick = validateAnswer;

$('#nextQuestion').onclick = advanceQuestion;

$('#finishBlock').onclick = advanceQuestion;

// Apagar progresso.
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

// Inicialização.
renderDisciplines();

function startTest() {
    const count = parseInt(document.getElementById('questionCount').value);
    const quizForm = document.getElementById('quiz');
    const allQuestions = Array.from(document.querySelectorAll('.question-block'));

    // 1. Скрываем стартовый экран и чистим старые результаты
    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('resultText').innerText = '';
    document.getElementById('resultProcent').innerText = '';
    
    // 2. ПЕРЕМЕШИВАНИЕ ВОПРОСОВ
    allQuestions.sort(() => Math.random() - 0.5);

    // 3. Очищаем форму и вставляем только нужное количество
    quizForm.innerHTML = '';
    const selected = allQuestions.slice(0, count);

    selected.forEach((qBlock, index) => {
        // Меняем номер вопроса в тексте
        const title = qBlock.querySelector('.q-text');
        title.innerHTML = `${index + 1}. ${title.innerText.replace(/^\d+\.\s*/, '')}`;
        
        // ПЕРЕМЕШИВАНИЕ ОТВЕТОВ (только для radio и checkbox)
        const answersContainer = qBlock.querySelector('.answers');
        const labels = Array.from(answersContainer.querySelectorAll('label'));
        if (labels.length > 0) {
            labels.sort(() => Math.random() - 0.5);
            labels.forEach(l => answersContainer.appendChild(l));
        }

        quizForm.appendChild(qBlock);
    });

    quizForm.style.display = 'block';
    document.getElementById('finishBtn').style.display = 'inline-block';
}

function finishTest() {
    let score = 0;
    const questions = document.querySelectorAll('.question-block');

    questions.forEach(q => {
        const type = q.dataset.type;

        if (type === 'radio') {
            const checked = q.querySelector('input[type="radio"]:checked');
            if (checked && checked.hasAttribute('data-is-correct')) {
                score++;
            }
        } 
        else if (type === 'checkbox') {
            const allCheckboxes = q.querySelectorAll('input[type="checkbox"]');
            const correctChecked = Array.from(allCheckboxes).every(cb => {
                // Должен быть нажат если правильный, и не нажат если неправильный
                return cb.hasAttribute('data-is-correct') === cb.checked;
            });
            if (correctChecked) score++;
        } 
        else if (type === 'text') {
            const input = q.querySelector('.text-input').value.trim().toLowerCase();
            const correctAnswer = q.dataset.answer.toLowerCase();
            if (input === correctAnswer) {
                score++;
            }
        }
    });

    // Расчет процентов
    const total = questions.length;
    const percent = (score / total) * 100;

    // Вывод результатов
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('finishBtn').style.display = 'none';
    document.getElementById('resultText').innerText = `Вы ответили правильно на ${score} из ${total} вопросов.`;
    document.getElementById('resultProcent').innerText = `Точность: ${percent.toFixed(1)}%`;
    document.getElementById('restartBtn').style.display = 'inline-block';
}

function goToStart() {
    window.location.href = "index.html"
}
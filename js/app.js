
const questionElement = document.querySelector('.quiz__question')
const answersListButtons = document.querySelector('.quiz__list')
const effectsElement = document.getElementById('effects')

const questions = [
	{
		id: 1,
		question: 'Как создать массив в <span class="span-color do">JavaScript?</span>',
		answers: ['const arr = {}', 'const arr = []', 'const arr = ()', 'const arr = <>'],
	},
	{
		id: 2,
		question: 'Как добавить элемент в конец <span class="span-color do">массива?</span>',
		answers: ['pop()', 'push()', 'shift()', 'unshift()'],
	},
	{
		id: 3,
		question: 'Какой метод возвращает новый массив, содержащий элементы, прошедшие <span class="span-color do">проверку?</span>',
		answers: ['find()', 'some()', 'filter()', 'includes()'],
	},
	{
		id: 4,
		question: 'Что возвращает метод <span class="span-color do">some()</span>',
		answers: ['Новый массив.', 'Первый подходящий элемент.', 'Индекс элемента.', 'true или false.'],
	},
	{
		id: 5,
		question: 'Что делает метод <span class="span-color do">reduce()</span>',
		answers: ['Удаляет последний элемент массива.', 'Объединяет элементы массива в одно итоговое значение.', 'Сортирует массив.', 'Создаёт копию массива.'],
	},
]

const correctAnswers = [1, 1, 2, 3, 1] // Индексы правильных ответов. Нумерация с 0

let correct = 0

function getAnswer() {
	return new Promise((resolve) => {
		answersListButtons.onclick = function (event) {
			const button = event.target.closest('button[data-id]')
			if (!button) {
				return 
			} else {
				resolve(Number(button.dataset.id))
			}
		}
	})
}

async function render(questions) {
	for (let i = 0; i < questions.length; i++) {
		questionElement.innerHTML = `${questions[i].question}`
		const answers = questions[i].answers
		answersListButtons.innerHTML = ''
		for (let j = 0; j < answers.length; j++) {
			getTemplate(j, answers[j])
		}
		const answer = await getAnswer()
		checkingAnswer(answer, i)
		renderResult(i)
	}
}

function checkingAnswer(answer, currentID) {
	if (answer === correctAnswers[currentID]) {
		correct += 1 // Количество правильных ответов
		effectsElement.classList.add('green')
		setTimeout(function() {
			effectsElement.classList.remove('green')
		}, 150)
	} else {
		effectsElement.classList.add('red')
		setTimeout(function() {
			effectsElement.classList.remove('red')
		}, 150)
	}
}

function renderResult(index) {
	if (index === (correctAnswers.length - 1)) {
		answersListButtons.remove()
		questionElement.innerHTML = `Результат: <span class='span-color'>${correct}</span> / ${correctAnswers.length}`

	} 
}

render(questions)

function getTemplate(index, title) {
	answersListButtons.insertAdjacentHTML('beforeend', `
		<li class="quiz__item">
			<button class="quiz__item-button" type="button" data-id="${index}">${title}</button>
		</li>
		`)
}

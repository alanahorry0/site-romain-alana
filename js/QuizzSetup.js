const quizz = document.querySelector("#leQuizz")

const question = new Quizz();
quizz.innerHTML = question.buttonSetup()


document.querySelector("#button_1").addEventListener("click", () => question.checkAnswer(document.querySelector("#button_1").innerText, "#button_1"))
document.querySelector("#button_2").addEventListener("click", () => question.checkAnswer(document.querySelector("#button_2").innerText, "#button_2"))
document.querySelector("#button_3").addEventListener("click", () => question.checkAnswer(document.querySelector("#button_3").innerText, "#button_3"))
document.querySelector("#button_4").addEventListener("click", () => question.checkAnswer(document.querySelector("#button_4").innerText, "#button_4"))

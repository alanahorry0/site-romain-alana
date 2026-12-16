class Quizz {
  constructor() {
    let answerArray = []
    let rightAnswer = 0
  }

  setAnswer() {
    this.answerArray = ["insulte", "mot pas gentil", "bite"];
    this.rightAnswer = Math.round(Math.random(0,1)*3);
    console.log(this.rightAnswer)
    this.answerArray.splice(this.rightAnswer,0,"Lé Poiffon")
  }

  buttonSetup() {
    this.setAnswer()
    return `
      <li class="carte" id="button_1">
        <p>`+this.answerArray[0]+`</p>
      </li>
      <li class="carte" id="button_2">
        <p>`+this.answerArray[2]+`</p>
      </li>
      <li class="carte" id="button_3">
        <p>`+this.answerArray[3]+`</p>
      </li>
      <li class="carte" id="button_4">
        <p>`+this.answerArray[1]+`</p>
      </li>`;
  }

  setCardColor(id, laCouleur) {
    console.log(id)
    document.querySelector(id).style.setProperty('--button_color', laCouleur)
}

  checkAnswer(answer, button){

    
    if(answer === this.answerArray[this.rightAnswer]){

      this.setCardColor(button, "rgba(0, 255, 13, 0.64)")
    }
    else{
      console.log("Les boules dans le jus d'orange")
    }
  }


}



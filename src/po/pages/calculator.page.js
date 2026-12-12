const BasePage = require("./base.page");
const {pages} = require("./index");
const {pagedata} = require("../data");

class CalculatorPage extends BasePage{

    constructor() {
        super("/BasicCalculator");
    }

    get inputField1(){
        return $("#number1Field")
    }
    get inputField2(){
        return $("#number2Field")
    }
    get operationOption(){
        return $("#selectOperationDropdown")
    }
    get calculateButton(){
        return $("#calculateButton")
    }
    get answerFieldValue(){
        return $("#numberAnswerField")
    }
    async fillCalculationForm(type){
        await this.inputField1.setValue(pagedata("calculator")["firstnumber"]);
        await this.inputField2.setValue(pagedata("calculator")["secondnumber"]);
        await this.operationOption.selectByAttribute("value", pagedata("calculator")[type.toLowerCase()]);
    }
}

module.exports = CalculatorPage;
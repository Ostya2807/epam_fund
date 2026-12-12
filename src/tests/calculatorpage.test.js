const {pages, pagedata} = require("./../po");

describe("CalculatorPage", () =>{
    beforeEach(async () => {
        await  pages("calculator").open();
    })

    it('Check calculator title', async () => {
        await expect(browser).toHaveTitle(pagedata("calculator")["title"])
    });
    it("Add two numbers 20 and 10 ", async ()=>{
        await pages("calculator").fillCalculationForm("add");
        await pages("calculator").calculateButton.click();
        await expect(pages("calculator").answerFieldValue).toHaveValue("30");
    })
    it("Subtract two numbers 10 and 20 ", async ()=>{
        await pages("calculator").fillCalculationForm("subtract");
        await pages("calculator").calculateButton.click();
        await expect(pages("calculator").answerFieldValue).toHaveValue("10");
    })
    it("Multiply two numbers 10 and 20 ", async ()=>{
        await pages("calculator").fillCalculationForm("multiply");
        await pages("calculator").calculateButton.click();
        await expect(pages("calculator").answerFieldValue).toHaveValue("200");
    })
    it("Divide two numbers 10 and 20 ", async ()=>{
        await pages("calculator").fillCalculationForm("divide");
        await pages("calculator").calculateButton.click();
        await expect(pages("calculator").answerFieldValue).toHaveValue("2");
    })
    it("Concatenate two numbers 10 and 20 ", async ()=>{
        await pages("calculator").fillCalculationForm("concatenate");
        await pages("calculator").calculateButton.click();
        await expect(pages("calculator").answerFieldValue).toHaveValue("2010");
    })
})
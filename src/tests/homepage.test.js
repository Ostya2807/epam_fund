const {pages} = require("./../po");

describe("Homepage ", () =>{
    beforeEach(async () => {
        await pages("home").open();
    })

    it('Check home page title', async () => {
            await expect(browser).toHaveTitle("TestSheepNZ Resource Page");
    });
    it('Navigate to the basic calculator page', async () => {
        await pages("home").getCalculatorIcon().click();
        await expect(browser).toHaveUrl("https://testsheepnz.github.io/BasicCalculator.html#main-body");
    });
})
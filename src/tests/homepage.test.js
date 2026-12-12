const {pages, pagedata} = require("./../po");

describe("Homepage ", () =>{
    beforeEach(async () => {
        await pages("home").open();
    })

    it('Check home page title', async () => {
            await expect(browser).toHaveTitle(pagedata("home")["title"]);
    });
    it('Navigate to the basic calculator page', async () => {
        await pages("home").getCalculatorIcon().click();
        await expect(browser).toHaveUrl(pagedata("home")["calculatorUrl"]);
    });
})
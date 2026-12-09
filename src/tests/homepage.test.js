const {pages} = require("./../po");

describe("Homepage ", () =>{
    beforeEach(async () => {
        await pages("home").open();
    })

    it('Check home page title', async () => {
            await expect(browser).toHaveTitle("TestSheepNZ Resource Page")
    });
})
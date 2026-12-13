const { When , Before } = require("@wdio/cucumber-framework")
const { pages } = require("../po")

Before({ tags:"@HomePage"}, async function (){
    await pages("home").open();
})
Before({ tags:"@CalculatorPage"}, async function (){
    await pages("calculator").open();
})

When("I click to the calculator icon", function (){
    return pages("home").getCalculatorIcon().click();
})

When("I fill the calculation form with {string}", async function (operation) {
    await pages("calculator").fillCalculationForm(operation);
});

When("I click the calculate button", async function () {
    await pages("calculator").calculateButton.click();
});
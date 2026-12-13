const { Then } = require("@wdio/cucumber-framework")
const { pages } = require("../po")

Then("The title should be equal to {string}", function (title){
    return expect(browser).toHaveTitle(title)
})
Then("The url should be equal to {string}", function (url){
    return expect(browser).toHaveUrl(url);
})

Then("The answer field should have value {string}", async function (expectedResult) {
    await expect(pages("calculator").answerFieldValue).toHaveValue(expectedResult);
});
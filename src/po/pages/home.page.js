const BasePage = require("./base.page");

class HomePage extends BasePage {

    constructor() {
        super("/")
    }

    getCalculatorIcon() {
        return $('#gotoBasicCalc');
    }
}

module.exports = HomePage;
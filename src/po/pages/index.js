const HomePage = require("./home.page");
const CalculatorPage = require("./calculator.page")

function pages(name){
    const items = {
        home: new HomePage(),
        calculator: new CalculatorPage()
    }
    return items[name.toLowerCase()];
}

module.exports = {
    pages
}
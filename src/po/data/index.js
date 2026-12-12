const HomePageData = require("./homepageData.json")
const CalculatorPageData = require("./calculatorpageData.json")


function pagedata(name){
    const items = {
        home: HomePageData,
        calculator: CalculatorPageData
    }
    return items[name.toLowerCase()];
}

module.exports={
    pagedata
}
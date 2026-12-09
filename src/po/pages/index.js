const HomePage = require("./home.page");


function pages(name){
    const items = {
        home: new HomePage()
    }
    return items[name];
}
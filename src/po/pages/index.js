const HomePage = require("./home.page");


function pages(name){
    const items = {
        homa: new HomePage
    }
    return items[name];
}
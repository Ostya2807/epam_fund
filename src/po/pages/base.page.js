const NavBar = require("./../components")
class BasePage{

    constructor(url){
        this.url = url;
        this.navbar = new NavBar();
    }

    async open(){
        return browser.url(this.url);
    }

}

module.exports = BasePage
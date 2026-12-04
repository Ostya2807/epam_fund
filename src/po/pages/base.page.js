const NavBar = require("./../components/common/navbar.component")
class BasePage{

    constructor(url){
        this.url = url;
        this.navbar = new NavBar();
    }

    open(){
        return browser.url(this.url);
    }

}

module.exports = BasePage
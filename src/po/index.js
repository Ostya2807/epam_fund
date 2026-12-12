const pages = require("./pages");
const {NavBar} = require("./components");
const pagedata = require("./data");


module.exports = {
    ...pages,
    ...pagedata
}

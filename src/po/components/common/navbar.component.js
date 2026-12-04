class NavbarComponent {
    get rootEL(){
        return $('nav');
    }

    get name(){
        return this.rootEL.$('.name');
    }

    item(param) {
        const selectors = {
            numbergame: 'a[href*="index.html#the-number-game"]',
            automationkata: 'a[href*="index.html#automationkata"]',
            workshops: 'a[href*="index.html#workshops"]',
            media: 'a[href*="index.html#media"]',
            miketalks: 'a[href*="index.html#miketalks"]'
        }
        return this.rootEL.$(selectors[param.toLowerCase()]);
    }

}
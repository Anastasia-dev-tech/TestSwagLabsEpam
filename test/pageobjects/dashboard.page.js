class DashboardPage {
    get pageTitle() {
        return $('//span[@class="title"]');
    }

    get inventoryContainer() {
        return $('//div[@id="inventory_container"]');
    }

    async getPageTitle() {
        await this.pageTitle.waitForDisplayed({ timeout: 5000 });
        return await this.pageTitle.getText();
    }

    async isDashboardDisplayed() {
        return await this.inventoryContainer.isDisplayed();
    }
}

module.exports = new DashboardPage();
import { Page } from '@playwright/test';

export class RequirementHomePage {
    private page: Page

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToObject() {
        await this.page.goto("https://auto.businessbywire.com/mainlinesql/businessnext/Home/Requirement");
    }

    async clickOnCreateNewButton() {
        await this.page.getByTitle("Create New").click();
    }

    async enterLayoutName() {
        await this.page.getByPlaceholder('Search', { exact: true }).click();
        await this.page.getByPlaceholder('Search', { exact: true }).fill('Requirements_System');
    }

    async clickOnLayoutName() {
        await this.page.getByTitle('Requirements_System').click();
    }

}
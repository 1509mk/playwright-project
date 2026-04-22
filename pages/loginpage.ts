import { Page } from '@playwright/test';

export class LoginPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate() {
        await this.page.goto("https://auto.businessbywire.com/mainlinesql/login/login");
    }

    async enterUserName(username: string) {
        // await this.page.locator("//input[@name='UserName']").fill(username);
        await this.page.locator('#TxtName').fill(username);
    }

    async enterPassword(password: string) {
        await this.page.locator("#TxtPassword").fill(password);
    }

    async clickOnLoginButton() {
        await this.page.locator("#acid_login-submit").click();
    }

    async login(username: string, password: string) {
        await this.enterUserName(username);
        await this.enterPassword(password);
        await this.clickOnLoginButton();
    }
}
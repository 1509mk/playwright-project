import { Page } from '@playwright/test';

export class RequirementDetailPage {
    private page: Page

    constructor(page: Page) {
        this.page = page;
    }

    async clickOnDetailPageActionButton(buttonname: string) {
        await this.page.locator(`[data-autoid*="${buttonname}"]`).click();
    }

}
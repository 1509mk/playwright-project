import { Page } from '@playwright/test';

export class RequirementCreationPage {
    private page: Page

    constructor(page: Page) {
        this.page = page;
    }

    async enterRequirementSubject() {
        const subjectField = this.page.locator('[name="ISSUEREQ_SUBJECT"]');

        await subjectField.clear();
        await subjectField.fill("Requirement21");
    }

    async clickOnCreationPageActionButton(buttonname: string) {
        await this.page.locator(`[data-autoid="${buttonname}"]`).click();
    }

}
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { RequirementHomePage } from '../pages/RequirementHomePage';
import { RequirementCreationPage } from '../pages/RequirementCreationPage';
import { RequirementDetailPage } from '../pages/RequirementDetailPage';

test('Valid Login Test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const requirementHomePage = new RequirementHomePage(page);
    const requirementCreationPage = new RequirementCreationPage(page);
    const requirementDetailPage = new RequirementDetailPage(page);
    await loginPage.navigate();
    await loginPage.login("autoall", "Cogent@4680");
    await expect(page.getByTestId('tab-trigger').filter({ hasText: 'Leads' })).toHaveText('Leads');
    await requirementHomePage.navigateToObject();
    await requirementHomePage.clickOnCreateNewButton();
    await requirementHomePage.enterLayoutName();
    await requirementHomePage.clickOnLayoutName();
    await requirementCreationPage.enterRequirementSubject();
    await requirementCreationPage.clickOnCreationPageActionButton("Save");
    await expect(page.getByTitle('Requirement21')).toBeVisible();
    await requirementDetailPage.clickOnDetailPageActionButton("Edit");
    await requirementCreationPage.enterRequirementSubject();
    await requirementCreationPage.clickOnCreationPageActionButton("Save");

});
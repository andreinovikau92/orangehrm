import { myTest, expect } from "../fixtures/fixture";
import { ClaimPage} from "../pages/claim";

myTest.describe('Claim Page', () => {

    myTest('Verify after clicking the Claim option on the side menu the Claim page is opened', async ({ page, startPage }) => {
        const claimPage = new ClaimPage(page);
        await claimPage.clickClaimOption();
        await expect(page).toHaveURL(/viewAssignClaim/);
        const employeeClaim = page.locator('h5').getByText('Employee Claims');
        await expect(employeeClaim).toBeVisible();
    });

    myTest('Verify after clicking Assign Claim button Creat Claim Request page is opened', async ({ page, startPage }) => {
        const claimPage = new ClaimPage(page);
        await claimPage.clickClaimOption();
        await claimPage.clcikAssignClaimButton();
        const createClaimRequestHeader = page.locator('h6').getByText('Create Claim Request');
        await expect(createClaimRequestHeader).toBeVisible();
    });

    myTest.only('Verify the claim is assign', async ({ page, startPage }) => {
        const claimPage = new ClaimPage(page);
        await claimPage.clickClaimOption();
        await claimPage.clcikAssignClaimButton();
        await claimPage.typeEmployeeNameField();
        await page.waitForTimeout(5000);
        await claimPage.selectEmployee();
        await claimPage.clickEventDropdown();
        await claimPage.selectEvent();
        await claimPage.clickCurrencyDropdown();
        await claimPage.selectCurrency();
        await claimPage.clickCreatBtn();
        const toastMessage = page.getByText('Successfully Saved');
        await expect(toastMessage).toBeVisible();
    });
})
import { Page, Locator } from "@playwright/test";

export class ClaimPage {
    readonly page: Page;
    readonly claimOption: Locator;
    readonly assignClaimButton: Locator;
    readonly employeeNameField: Locator;
    readonly valueFromEmployeeNameField: Locator;
    readonly eventField: Locator;
    readonly valueFromEventField: Locator;
    readonly currencyField: Locator;
    readonly valueFromCurrencyField: Locator;
    readonly createButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.claimOption = page.getByText('Claim');
        this.assignClaimButton = page.getByRole('button', { name: ' Assign Claim '});
        this.employeeNameField = page.getByPlaceholder('Type for hints...');
        this.valueFromEmployeeNameField = page.getByRole('listbox');
        this.eventField = page.getByText('-- Select --').first();
        this.valueFromEventField = page.getByText('Accommodation');
        this.currencyField = page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2);
        this.valueFromCurrencyField = page.getByText('Afghanistan Afghani');
        this.createButton = page.getByRole('button', { name: ' Create ' });
    }

    async clickClaimOption() {
        await this.claimOption.click();
    }

    async clcikAssignClaimButton() {
        await this.assignClaimButton.click();
    }

    async typeEmployeeNameField() {
        await this.employeeNameField.fill('t');
    }

    async selectEmployee() {
        await this.valueFromEmployeeNameField.click();
    }

    async clickEventDropdown() {
        await this.eventField.click();
    }

    async selectEvent() {
        await this.valueFromEventField.click();
    }

    async clickCurrencyDropdown() {
        await this.currencyField.click();
    }

    async selectCurrency() {
        await this.valueFromCurrencyField.click();
    }

    async clickCreatBtn() {
        await this.createButton.click();
    }
}
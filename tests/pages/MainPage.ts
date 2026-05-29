import { Page, Locator } from '@playwright/test';

export class MainPage {
    readonly page: Page;
    readonly heading: Locator;

    constructor(page: Page) {
        this.page = page;
        // Знаходить головний заголовок h1 на твоїй сторінці
        this.heading = page.locator('h1').first();
    }

    async goto() {
        await this.page.goto('/');
    }
}
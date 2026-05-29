import { test, expect } from '@playwright/test';
import { MainPage } from './pages/MainPage';

test.describe('Тестування сайту-портфоліо через POM', () => {

    test('Головна сторінка відображає заголовок через сторінкову модель', async ({ page }) => {
        const mainPage = new MainPage(page);
        await mainPage.goto();
        await expect(mainPage.heading).toBeVisible();
    });

    test('Перевірка прямого переходу на контакти', async ({ page }) => {
        await page.goto('/contacts.html');
        await expect(page).toHaveURL(/.*contacts.html/);
    });

    test('Сторінка контактів успішно завантажує body', async ({ page }) => {
        await page.goto('/contacts.html');
        await expect(page.locator('body')).toBeVisible();
    });

});
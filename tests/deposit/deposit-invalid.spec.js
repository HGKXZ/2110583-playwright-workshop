import { test, expect } from '@playwright/test';
import { login } from '../../utils/login';

const URL = 'https://atm-buddy-lite.lovable.app/?fbclid=IwY2xjawOBoDxleHRuA2FlbQIxMABicmlkETFwekE4U2hZY1JsSzQ1VGdTc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHrA7efRDrz7nH4dkJdp7L8CCzTtIVBE8ShlMBHksDCKRedwWMCGi2T-ZEB8-_aem_abDokkmapiecX9CfG2r-6g'

test(`[Deposit][Invalid] - TC01 - Negative Amount`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '567890', '0000');

  await page.getByText('ฝากเงินDeposit').click();

  await page.getByPlaceholder('0').fill('-5000');

  await expect(page.getByRole('button', { name: 'ฝากเงิน ฿' })).toBeHidden();

});

test(`[Deposit][Invalid] - TC02 - Zero Amount`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '246810', '2468');

  await page.getByText('ฝากเงินDeposit').click();

  await page.getByPlaceholder('0').fill('0');

  await expect(page.getByRole('button', { name: 'ฝากเงิน ฿' })).toBeDisabled();

});

test(`[Deposit][Invalid] - TC03 - Empty Amount`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '135791', '1357');

  await page.getByText('ฝากเงินDeposit').click();

  await expect(page.getByPlaceholder('0')).toHaveValue('');

  await expect(page.getByRole('button', { name: 'ฝากเงิน ฿' })).toBeHidden();

});

test(`[Deposit][Invalid] - TC04 - Alphabet Amount`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '468102', '4681');

  await page.getByText('ฝากเงินDeposit').click();

  await page.getByPlaceholder('0').click();
  await page.keyboard.type('chulalongkorn');

  await expect(page.getByPlaceholder('0')).toHaveValue('');

});

test(`[Deposit][Invalid] - TC05 - Amount Exceeds Maximum Limit`, async ({ page }) => {

  const balance = '฿50,000.00';

  await page.goto(URL);
  await login(page, '123456', '1234');

  await expect(page.locator('#root')).toContainText(balance);

  await page.getByText('ฝากเงินDeposit').click();

  await page.getByPlaceholder('0').fill('150000');

  await page.getByRole('button', { name: 'ฝากเงิน ฿' }).click();

  await expect(page.locator('#root')).toContainText(balance);

});

test(`[Deposit][Invalid] - TC06 - Amount Below Minimum Limit`, async ({ page }) => {

  const balance = '฿75,000.00';

  await page.goto(URL);
  await login(page, '789012', '5678');

  await expect(page.locator('#root')).toContainText(balance);

  await page.getByText('ฝากเงินDeposit').click();

  await page.getByPlaceholder('0').fill('0.75');

  await page.getByRole('button', { name: 'ฝากเงิน ฿' }).click();

  await expect(page.locator('#root')).toContainText(balance);

});

test(`[Deposit][Invalid] - TC07 - Amount Contains Decimal Value`, async ({ page }) => {

  const balance = '฿120,000.00';

  await page.goto(URL);
  await login(page, '345678', '9999');

  await expect(page.locator('#root')).toContainText(balance);

  await page.getByText('ฝากเงินDeposit').click();

  await page.getByPlaceholder('0').fill('5000.25');

  await page.getByRole('button', { name: 'ฝากเงิน ฿' }).click();

  await expect(page.locator('#root')).toContainText(balance);

});

import { test, expect } from '@playwright/test';
import { login } from '../../utils/login';

const URL = 'https://atm-buddy-lite.lovable.app/?fbclid=IwY2xjawOBoDxleHRuA2FlbQIxMABicmlkETFwekE4U2hZY1JsSzQ1VGdTc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHrA7efRDrz7nH4dkJdp7L8CCzTtIVBE8ShlMBHksDCKRedwWMCGi2T-ZEB8-_aem_abDokkmapiecX9CfG2r-6g'

test(`[Transfer][Invalid] - TC01 - Self Account`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '123456', '1234');

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('123456');

  await page.getByPlaceholder('0').fill('5000');

  await page.getByRole('button', { name: 'โอนเงิน ฿' }).click();

  await expect(page.getByText('ไม่สามารถโอนได้', { exact: true })).toBeVisible();
  await expect(page.getByText('ไม่สามารถโอนเงินให้ตนเองได้', { exact: true })).toBeVisible();

});

test(`[Transfer][Invalid] - TC02 - Non-Existent Account`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '123456', '1234');

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('999999');

  await page.getByPlaceholder('0').fill('5000');

  await page.getByRole('button', { name: 'โอนเงิน ฿' }).click();

  await expect(page.getByText('ไม่พบบัญชีปลายทาง', { exact: true })).toBeVisible();
  await expect(page.getByText('หมายเลขบัญชีที่กรอกไม่ถูกต้องหรือไม่มีอยู่ในระบบ', { exact: true })).toBeVisible();

});

test(`[Transfer][Invalid] - TC03 - Empty Account`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '123456', '1234');

  await page.getByText('โอนเงินTransfer').click();

  await expect(page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' })).toHaveValue('');

  await page.getByPlaceholder('0').fill('5000');

  await expect(page.getByRole('button', { name: 'โอนเงิน ฿' })).toBeDisabled();

});

test(`[Transfer][Invalid] - TC04 - Alphabet Account`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '123456', '1234');

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('cedtc0u');

  await page.getByPlaceholder('0').fill('5000');

  await page.getByRole('button', { name: 'โอนเงิน ฿' }).click();

  await expect(page.getByText('ไม่พบบัญชีปลายทาง', { exact: true })).toBeVisible();
  await expect(page.getByText('หมายเลขบัญชีที่กรอกไม่ถูกต้องหรือไม่มีอยู่ในระบบ', { exact: true })).toBeVisible();

});

test(`[Transfer][Invalid] - TC05 - Negative Amount`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '123456', '1234');

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');

  await page.getByPlaceholder('0').fill('-5000');

  await expect(page.getByRole('button', { name: 'โอนเงิน ฿' })).toBeHidden();

});

test(`[Transfer][Invalid] - TC06 - Zero Amount`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '123456', '1234');

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');

  await page.getByPlaceholder('0').fill('0');

  await expect(page.getByRole('button', { name: 'โอนเงิน ฿' })).toBeDisabled();

});

test(`[Transfer][Invalid] - TC07 - Empty Amount`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '123456', '1234');

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');

  await expect(page.getByPlaceholder('0')).toHaveValue('');

  await expect(page.getByRole('button', { name: 'โอนเงิน ฿' })).toBeHidden();

});

test(`[Transfer][Invalid] - TC08 - Alphabet Amount`, async ({ page }) => {

  await page.goto(URL);
  await login(page, '123456', '1234');

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');

  await page.getByPlaceholder('0').click();
  await page.keyboard.type('chulalongkorn');

  await expect(page.getByPlaceholder('0')).toHaveValue('');

});

test(`[Transfer][Invalid] - TC09 - Amount Exceeds Maximum Limit`, async ({ page }) => {

  const balance = '฿220,000.00';

  await page.goto(URL);
  await login(page, '345678', '9999');
  
  // Increase balance by 100,000 baht
  await page.getByText('ฝากเงินDeposit').click();
  await page.getByPlaceholder('0').fill('100000');
  await page.getByRole('button', { name: 'ฝากเงิน ฿' }).click();
  await page.getByRole('button', { name: 'กลับ' }).click();

  await expect(page.locator('#root')).toContainText(balance);

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');

  await page.getByPlaceholder('0').fill('220000');

  await page.getByRole('button', { name: 'โอนเงิน ฿' }).click();

  await expect(page.locator('#root')).toContainText(balance);

});

test(`[Transfer][Invalid] - TC10 - Amount Below Minimum Limit`, async ({ page }) => {

  const balance = '฿50,000.00';

  await page.goto(URL);
  await login(page, '123456', '1234');

  await expect(page.locator('#root')).toContainText(balance);

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');

  await page.getByPlaceholder('0').fill('0.50');

  await page.getByRole('button', { name: 'โอนเงิน ฿' }).click();

  await expect(page.locator('#root')).toContainText(balance);

});

test(`[Transfer][Invalid] - TC11 - Amount Contains Decimal Value`, async ({ page }) => {

  const balance = '฿50,000.00';

  await page.goto(URL);
  await login(page, '123456', '1234');

  await expect(page.locator('#root')).toContainText(balance);

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');

  await page.getByPlaceholder('0').fill('37500.75');

  await page.getByRole('button', { name: 'โอนเงิน ฿' }).click();

  await expect(page.locator('#root')).toContainText(balance);

});

test(`[Transfer][Invalid] - TC12 - Remark Exceeds Maximum Length`, async ({ page }) => {

  const longRemark = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

  await page.goto(URL);
  await login(page, '123456', '1234');

  await page.getByText('โอนเงินTransfer').click();

  await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');

  await page.getByPlaceholder('0').fill('5000');

  await page.getByRole('textbox', { name: 'เช่น เงินค่าอาหาร, ค่าเช่าบ้าน' }).click();
  await page.keyboard.type(longRemark);

  await expect(page.getByRole('textbox', { name: 'เช่น เงินค่าอาหาร, ค่าเช่าบ้าน' })).toHaveValue(longRemark.slice(0, 50));

});

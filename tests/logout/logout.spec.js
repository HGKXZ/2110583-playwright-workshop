import { test, expect } from '@playwright/test';
import { readCSV } from '../../utils/csv';
import path from 'path';

const URL = 'https://atm-buddy-lite.lovable.app/?fbclid=IwY2xjawOBoDxleHRuA2FlbQIxMABicmlkETFwekE4U2hZY1JsSzQ1VGdTc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHrA7efRDrz7nH4dkJdp7L8CCzTtIVBE8ShlMBHksDCKRedwWMCGi2T-ZEB8-_aem_abDokkmapiecX9CfG2r-6g'

const accounts = readCSV(
  path.join(__dirname, '../../test-data/account.csv')
);

for (const account of accounts) {

  test(`[Logout][Valid] - TC0${account.seq}`, async ({ page }) => {

    await page.goto(URL);

    await page.getByRole('textbox', { name: 'ตัวอย่าง:' }).click();
    await page.getByRole('textbox', { name: 'ตัวอย่าง:' }).fill(account.account_number);

    await page.getByRole('textbox', { name: 'รหัส PIN 4 หลัก' }).click();
    await page.getByRole('textbox', { name: 'รหัส PIN 4 หลัก' }).fill(account.pin);

    await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeHidden();
    await expect(page.getByRole('button', { name: 'ออกจากระบบ' })).toBeVisible();

    await expect(page.getByText('เข้าสู่ระบบสำเร็จ', { exact: true })).toBeVisible();
    await expect(page.getByText('ยินดีต้อนรับสู่ระบบ ATM', { exact: true })).toBeVisible();

    await expect(page.getByText(`ยินดีต้อนรับ ${account.owner_name}`)).toBeVisible();
    await expect(page.getByText(`บัญชีเลขที่: ${account.account_number}`)).toBeVisible();
    await expect(page.getByText(`฿${account.start_balance}`)).toBeVisible();

    await page.getByRole('button', { name: 'ออกจากระบบ' }).click();

    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'ออกจากระบบ' })).toBeHidden();

    await expect(page.getByText(`ยินดีต้อนรับ ${account.owner_name}`)).toBeHidden();
    await expect(page.getByText(`บัญชีเลขที่: ${account.account_number}`)).toBeHidden();
    await expect(page.getByText(`฿${account.start_balance}`)).toBeHidden();

    await expect(page.getByRole('heading', { name: 'เข้าสู่ระบบ' })).toBeVisible();
    await expect(page.getByText('กรุณากรอกหมายเลขบัญชีและรหัส')).toBeVisible();

  });

};

import { test, expect } from '@playwright/test';
import { readCSV } from '../../utils/csv';
import path from 'path';

const URL = 'https://atm-buddy-lite.lovable.app/?fbclid=IwY2xjawOBoDxleHRuA2FlbQIxMABicmlkETFwekE4U2hZY1JsSzQ1VGdTc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHrA7efRDrz7nH4dkJdp7L8CCzTtIVBE8ShlMBHksDCKRedwWMCGi2T-ZEB8-_aem_abDokkmapiecX9CfG2r-6g'
const INVALID_ACCOUNT_NUMBER = '235711'
const INVALID_PIN = '2357'

const accounts = readCSV(
  path.join(__dirname, '../../test-data/account.csv')
);

for (const account of accounts) {

  test(`[Login][Invalid] - TC0${account.seq}-A - Wrong Account Number`, async ({ page }) => {

    await page.goto(URL);

    await page.getByRole('textbox', { name: 'ตัวอย่าง:' }).fill(INVALID_ACCOUNT_NUMBER);
    await page.getByRole('textbox', { name: 'รหัส PIN 4 หลัก' }).fill(account.pin);

    await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'ออกจากระบบ' })).toBeHidden();

    await expect(page.getByText('ข้อมูลไม่ถูกต้อง', { exact: true })).toBeVisible();
    await expect(page.getByText('กรุณาตรวจสอบหมายเลขบัญชีและรหัส PIN', { exact: true })).toBeVisible();

  });

  test(`[Login][Invalid] - TC0${account.seq}-B - Wrong PIN`, async ({ page }) => {

    await page.goto(URL);

    await page.getByRole('textbox', { name: 'ตัวอย่าง:' }).fill(account.account_number);
    await page.getByRole('textbox', { name: 'รหัส PIN 4 หลัก' }).fill(INVALID_PIN);

    await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'ออกจากระบบ' })).toBeHidden();

    await expect(page.getByText('ข้อมูลไม่ถูกต้อง', { exact: true })).toBeVisible();
    await expect(page.getByText('กรุณาตรวจสอบหมายเลขบัญชีและรหัส PIN', { exact: true })).toBeVisible();

  });

  test(`[Login][Invalid] - TC0${account.seq}-C - Empty Account Number`, async ({ page }) => {

    await page.goto(URL);

    await expect(page.getByRole('textbox', { name: 'ตัวอย่าง:' })).toHaveValue('');
    await page.getByRole('textbox', { name: 'รหัส PIN 4 หลัก' }).fill(account.pin);

    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeDisabled();

  });

  test(`[Login][Invalid] - TC0${account.seq}-D - Empty PIN`, async ({ page }) => {

    await page.goto(URL);

    await page.getByRole('textbox', { name: 'ตัวอย่าง:' }).fill(account.account_number);
    await expect(page.getByRole('textbox', { name: 'รหัส PIN 4 หลัก' })).toHaveValue('');

    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeDisabled();

  });

};

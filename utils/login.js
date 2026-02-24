import { expect } from '@playwright/test';

export async function login(page, accountNumber, pin) {

  await page.getByRole('textbox', { name: 'ตัวอย่าง:' }).fill(accountNumber);
  await page.getByRole('textbox', { name: 'รหัส PIN 4 หลัก' }).fill(pin);

  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

  await expect(page.getByText('เข้าสู่ระบบสำเร็จ', { exact: true })).toBeVisible();
  await expect(page.getByText('ยินดีต้อนรับสู่ระบบ ATM', { exact: true })).toBeVisible();

}
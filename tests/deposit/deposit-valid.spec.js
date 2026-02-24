import { test, expect } from '@playwright/test';
import { login } from '../../utils/login';

const URL = 'https://atm-buddy-lite.lovable.app/?fbclid=IwY2xjawOBoDxleHRuA2FlbQIxMABicmlkETFwekE4U2hZY1JsSzQ1VGdTc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHrA7efRDrz7nH4dkJdp7L8CCzTtIVBE8ShlMBHksDCKRedwWMCGi2T-ZEB8-_aem_abDokkmapiecX9CfG2r-6g'

const depositTests = [
  {
    seq: 'TC01',
    account: '123456',
    pin: '1234',
    startBalance: '฿50,000.00',
    deposit: '5000',
    expectedTotal: '฿55,000.00'
  },
  {
    seq: 'TC02',
    account: '789012',
    pin: '5678',
    startBalance: '฿75,000.00',
    deposit: '12e3',
    expectedTotal: '฿87,000.00'
  },
  {
    seq: 'TC03',
    account: '345678',
    pin: '9999',
    startBalance: '฿120,000.00',
    quickButton: '฿10,000.00',
    expectedTotal: '฿130,000.00'
  }
];

for (const data of depositTests) {

  test(`[Deposit][Valid] - ${data.seq}`, async ({ page }) => {

    await page.goto(URL);
    await login(page, data.account, data.pin);

    await expect(page.locator('#root')).toContainText(data.startBalance);

    await page.getByText('ฝากเงินDeposit').click();

    if (data.deposit) {
      await page.getByPlaceholder('0').fill(data.deposit);
    }

    if (data.quickButton) {
      await page.getByRole('button', { name: data.quickButton }).click();
    }

    await page.getByRole('button', { name: 'ฝากเงิน ฿' }).click();

    await expect(page.getByText('ฝากเงินสำเร็จ', { exact: true })).toBeVisible();

    await expect(page.locator('#root')).toContainText(data.expectedTotal);

  });

}

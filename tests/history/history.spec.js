import { test, expect } from '@playwright/test';
import { login } from '../../utils/login';

const URL = 'https://atm-buddy-lite.lovable.app/?fbclid=IwY2xjawOBoDxleHRuA2FlbQIxMABicmlkETFwekE4U2hZY1JsSzQ1VGdTc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHrA7efRDrz7nH4dkJdp7L8CCzTtIVBE8ShlMBHksDCKRedwWMCGi2T-ZEB8-_aem_abDokkmapiecX9CfG2r-6g'

const historyTests = [
  {
    seq: 'TC01',
    startBalance: '฿50,000.00',
    option: 'deposit',
    amount: '10000',
    amountText: '฿10,000.00',
    expectedTotal: '฿60,000.00'
  },
  {
    seq: 'TC02',
    startBalance: '฿50,000.00',
    option: 'deposit',
    amount: '25000',
    amountText: '฿25,000.00',
    expectedTotal: '฿25,000.00'
  },
  {
    seq: 'TC03',
    startBalance: '฿50,000.00',
    option: 'withdrawal',
    amount: '10000',
    amountText: '฿10,000.00',
    expectedTotal: '฿40,000.00'
  },
  {
    seq: 'TC04',
    startBalance: '฿50,000.00',
    option: 'withdrawal',
    amount: '30000',
    amountText: '฿30,000.00',
    expectedTotal: '฿20,000.00'
  },
  {
    seq: 'TC05',
    startBalance: '฿50,000.00',
    option: 'transfer',
    amount: '10000',
    amountText: '฿10,000.00',
    expectedTotal: '฿40,000.00'
  },
  {
    seq: 'TC06',
    startBalance: '฿50,000.00',
    option: 'transfer',
    amount: '5000',
    amountText: '฿5,000.00',
    expectedTotal: '฿45,000.00'
  }
];

for (const data of historyTests) {

  test(`[History][Valid] - ${data.seq}`, async ({ page }) => {

    await page.goto(URL);
    await login(page, '123456', '1234');

    await expect(page.locator('#root')).toContainText(data.startBalance);

    switch (data.option) {

      case 'deposit':
        await page.getByText('ฝากเงินDeposit').click();
        await page.getByPlaceholder('0').fill(data.amount);
        await page.getByRole('button', { name: 'ฝากเงิน ฿' }).click();
        await expect(page.getByText('ฝากเงินสำเร็จ', { exact: true })).toBeVisible();
        break;

      case 'withdrawal':
        await page.getByText('ถอนเงินWithdrawal').click();
        await page.getByPlaceholder('0').fill(data.amount);
        await page.getByRole('button', { name: 'ถอนเงิน ฿' }).click();
        await expect(page.getByText('ถอนเงินสำเร็จ', { exact: true })).toBeVisible();
        break;

      case 'transfer':
        await page.getByText('โอนเงินTransfer').click();
        await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');
        await page.getByPlaceholder('0').fill(data.amount);
        await page.getByRole('button', { name: 'โอนเงิน ฿' }).click();
        await expect(page.getByText('โอนเงินสำเร็จ', { exact: true })).toBeVisible();
        break;

    };

    await page.getByRole('button', { name: 'กลับ' }).click();

    await expect(page.locator('#root')).toContainText(data.expectedTotal);

    switch (data.option) {

      case 'deposit':

        await expect(page.getByText('ฝากเงินสด').first()).toBeVisible();
        await expect(page.getByText(`+${data.amountText}`).first()).toBeVisible();

        break;

      case 'withdrawal':

        await expect(page.getByText('ถอนเงินสด').first()).toBeVisible();
        await expect(page.getByText(`-${data.amountText}`).first()).toBeVisible();

        break;

      case 'transfer':

        await expect(page.getByText('โอนเงินไปยัง 789012').first()).toBeVisible();
        await expect(page.getByText(`-${data.amountText}`).first()).toBeVisible();

        break;

    };

    await page.getByText('ประวัติHistory').click();

    switch (data.option) {

      case 'deposit':

        await expect(page.getByText('ฝากเงินสด').first()).toBeVisible();
        await expect(page.getByText(`+${data.amountText}`).first()).toBeVisible();

        await page.getByRole('button', { name: /ฝากเงิน \(\d+\)/ }).click();

        await expect(page.getByText('ฝากเงินสด').first()).toBeVisible();
        await expect(page.getByText(`+${data.amountText}`).first()).toBeVisible();

        break;

      case 'withdrawal':

        await expect(page.getByText('ถอนเงินสด').first()).toBeVisible();
        await expect(page.getByText(`-${data.amountText}`).first()).toBeVisible();

        await page.getByRole('button', { name: /ถอนเงิน \(\d+\)/ }).click();

        await expect(page.getByText('ถอนเงินสด').first()).toBeVisible();
        await expect(page.getByText(`-${data.amountText}`).first()).toBeVisible();

        break;

      case 'transfer':

        await expect(page.getByText('โอนเงินไปยัง 789012').first()).toBeVisible();
        await expect(page.getByText(`-${data.amountText}`).first()).toBeVisible();

        await page.getByRole('button', { name: /โอนเงิน \(\d+\)/ }).click();

        await expect(page.getByText('โอนเงินไปยัง 789012').first()).toBeVisible();
        await expect(page.getByText(`-${data.amountText}`).first()).toBeVisible();

        break;

    }

  });

}

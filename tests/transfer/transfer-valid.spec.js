import { test, expect } from '@playwright/test';
import { login } from '../../utils/login';

const URL = 'https://atm-buddy-lite.lovable.app/?fbclid=IwY2xjawOBoDxleHRuA2FlbQIxMABicmlkETFwekE4U2hZY1JsSzQ1VGdTc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHrA7efRDrz7nH4dkJdp7L8CCzTtIVBE8ShlMBHksDCKRedwWMCGi2T-ZEB8-_aem_abDokkmapiecX9CfG2r-6g'

const transferTests = [
  {
    seq: 'TC01',
    startBalance: '฿50,000.00',
    transfer: '5000',
    transferAmount: '฿5,000.00',
    expectedTotal: '฿45,000.00'
  },
  {
    seq: 'TC02',
    startBalance: '฿50,000.00',
    transfer: '12e3',
    transferAmount: '฿12,000.00',
    expectedTotal: '฿38,000.00'
  },
  {
    seq: 'TC03',
    startBalance: '฿50,000.00',
    quickButton: '฿10,000.00',
    transferAmount: '฿10,000.00',
    expectedTotal: '฿40,000.00'
  },
  {
    seq: 'TC04',
    startBalance: '฿50,000.00',
    transfer: '3000',
    remark: 'ค่าอาหาร',
    transferAmount: '฿3,000.00',
    expectedTotal: '฿47,000.00'
  },
  {
    seq: 'TC05',
    startBalance: '฿50,000.00',
    quickButton: '฿1,000.00',
    remark: 'ค่าเดินทาง',
    transferAmount: '฿1,000.00',
    expectedTotal: '฿49,000.00'
  },
  {
    seq: 'TC06',
    startBalance: '฿50,000.00',
    quickButton: '฿20,000.00',
    remark: '12345678901234567890123456789012345678901234567890',
    transferAmount: '฿20,000.00',
    expectedTotal: '฿30,000.00'
  }
];

for (const data of transferTests) {

  test(`[Transfer][Valid] - ${data.seq}`, async ({ page }) => {

    await page.goto(URL);
    await login(page, '123456', '1234');

    await expect(page.locator('#root')).toContainText(data.startBalance);

    await page.getByText('โอนเงินTransfer').click();

    await page.getByRole('textbox', { name: 'กรอกหมายเลขบัญชี 6 หลัก' }).fill('789012');

    if (data.transfer) {
      await page.getByPlaceholder('0').fill(data.transfer);
    }

    if (data.quickButton) {
      await page.getByRole('button', { name: data.quickButton }).click();
    }

    if (data.remark) {
      await page.getByRole('textbox', { name: 'เช่น เงินค่าอาหาร, ค่าเช่าบ้าน' }).fill(data.remark);
    }

    await page.getByRole('button', { name: 'โอนเงิน ฿' }).click();
    
    await expect(page.getByText('โอนเงินสำเร็จ', { exact: true })).toBeVisible();
    await expect(page.getByText(`โอนเงิน ${data.transferAmount} ไปยัง สมศรี วงค์ใหญ่ เรียบร้อยแล้ว`, { exact: true })).toBeVisible();

    await expect(page.locator('#root')).toContainText(data.expectedTotal);

  });

}

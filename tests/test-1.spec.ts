import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('button', { name: 'Open All Categories Menu' }).click();
  await page.getByRole('link', { name: 'Bestsellers' }).click();
  await page.locator('#B0DTTXM92H > a').click();
  await page.goto('https://www.amazon.in/Astrotalk-Prosperity-Aventurine-Certificate-Authenticity/dp/B0DTTXM92H/ref=zg_bs_c_jewelry_d_sccl_1/522-5815192-9169130?pd_rd_w=zqVOF&content-id=amzn1.sym.b908f532-cbe7-4274-8b24-b671acc58bd2&pf_rd_p=b908f532-cbe7-4274-8b24-b671acc58bd2&pf_rd_r=1MJ6T5R29EXFQQCTMMA8&pd_rd_wg=JfTKP&pd_rd_r=055c85a1-16fe-4c0c-a23b-928235804edc&pd_rd_i=B0DTTXM92H&th=1');
  await page.getByRole('link', { name: 'Amazon.in' }).click();
});
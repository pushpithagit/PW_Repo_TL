import {test as fixture} from '@playwright/test'
export const customfix=fixture.extend<{saleslogin:any}>({
    saleslogin:async({page},use)=>{
        await page.goto('https://login.salesforce.com/')
        await page.fill('#username','pushpitharao11584@agentforce.com')
        await page.fill('#password','Redminote5')
        await page.click('#Login')
        await use(page)
    }
})
import test from '@playwright/test'
import { Leadspage } from './Pages/Leadspage'
import { Accountspage } from './Pages/Accountspage'
test.use({
storageState:"Data/salesforceLogin.json"
})

test('Create Lead',async({page})=>{
    const exe=new Leadspage(page)
await exe.loginpage()
await exe.logindetails()
await exe.clickonLogin()
await exe.Clickonleads()
await exe.newlead()
    
})
test.use({
storageState:"Data/salesforceLogin.json"
})
test("Click Account",async({page})=>{
    const object=new Accountspage(page)
    await object.loginpage()
    await object.logindetails()
    await object.clickonLogin()
    await object.ClickonAccounts()
    await object.accounts()
})
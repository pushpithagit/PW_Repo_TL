import { expect } from '@playwright/test'
import test from '@playwright/test'
import { request } from 'http'
test.describe.configure({ mode: 'serial' });
test.use({
storageState:"Data/salesforceLogin.json"
})
let accessToken:any
let instanceUrl:any
let tokenType:any
let ID:any

test('Genereate SF API token',async({request})=>{
    const tokenInfo= await request.post("https://login.salesforce.com/services/oauth2/token",{
headers:{
    "Content-Type":"application/x-www-form-urlencoded",
    "Connection":"keep-alive"
},
form:{
    "grant_type":"password",
    "client_id":"3MVG97L7PWbPq6Uzen6gTc2OSXKCY9SVpUN9CB3xspu8mbaiCmo9A7PSXDpqUWzUOw6QkbQfFx8TOspedcuzx",
    "client_secret":"CA5FB8E48E0644EBB333B6B2D746DDBF4853A96E9EB253B6FC0434CC1E29010F",
    "username":"pushpitharao11584@agentforce.com",
    "password":"Redminote5mPRwxxYczGrzBJHjgK7UzROXx"

}
    })
const response=await tokenInfo.json()
console.log(response)
accessToken=await response.access_token
instanceUrl=await response.instance_url
tokenType=await response.token_type
})   
test("Create Lead in SF",async({request})=>{
    const response=await request.post(`${instanceUrl}/services/data/v64.0/sobjects/Lead`,{
headers:{
    "Authorization":`${tokenType} ${accessToken}`,
    "Content-Type":"application/json"
},
data:{
    "Salutation":"Mr",
    "LastName":"Kumar",
    "Company":"Amazon"
    
     
}

    })
    const res=await response.json()
    console.log(res)
    ID=res.id
console.log(ID)
})
test("Update the record in SF",async({request})=>{
    const response=await request.patch(`${instanceUrl}/services/data/v64.0/sobjects/Lead/${ID}`,{
headers:{
     "Authorization":`${tokenType} ${accessToken}`,
    "Content-Type":"application/json"
},
data:{
    "FirstName":"Manoj",
    "Title":"Updating lead"
    
}


   })
   
   })
   test('Get the updated lead',async({request})=>{
    const response=await request.get(`${instanceUrl}/services/data/v64.0/sobjects/Lead/${ID}`,{
  headers:{
             "Authorization":`${tokenType} ${accessToken}`,
              "Content-Type":"application/json"
        }
        
    })
    const resp=await response.json()
    console.log(resp)
   })
    test('Deletion of record',async({page})=>{
    await page.goto('https://orgfarm-46e4003770-dev-ed.develop.lightning.force.com/lightning/page/home')
    await page.locator(".appLauncher.slds-context-bar__icon-action").click()
    await page.locator("//button[@aria-label='View All Applications']").click()
    await page.locator('//input[@placeholder="Search apps or items..."]').fill('Leads')
    await page.locator('//a[@data-label="Leads"]').click()
    await page.locator("(//span[text()='Show Actions'])[3]").click()
    await page.locator('//a[@title="Delete"]').click()
    await page.locator('//button[@title="Delete"]').click()
  
    })
   
  



    
   
  
    


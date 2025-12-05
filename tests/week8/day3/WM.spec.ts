import test from '@playwright/test';
import { Leads } from './Leads';
test('Create Wrappermethods',async({page})=>{
let newob=new Leads(page)
await newob.launchapp()
await newob.Logindetails('pushpitharao11584@agentforce.com','Redminote5')
await newob.clicklogin()
await newob.Leadnav()
await newob.clickleads()
})
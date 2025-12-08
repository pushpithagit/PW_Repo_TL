import { customfix } from "./customfixture.ts";

customfix('Using custom fixture',async({saleslogin})=>{
    await saleslogin.click('.slds-icon-waffle')
}) 

import { customfix } from "./customfixture.spec";

customfix('Using custom fixture',async({saleslogin})=>{
    await saleslogin.click('.slds-icon-waffle')
}) 

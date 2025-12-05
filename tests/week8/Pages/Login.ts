import { Page } from '@playwright/test';
export class Loginpage{
    page:Page
    constructor(page:Page){
       this.page=page
    }
    async loginpage(){
        await this.page.goto('https://login.salesforce.com/')
    }
    async logindetails(p0: string, p1: string){
        await this.page.fill('#username','pushpitharao11584@agentforce.com')
        await this.page.fill('#password','Redminote5')
    }
    async clickonLogin(){
        await this.page.click('#Login')
    }
}
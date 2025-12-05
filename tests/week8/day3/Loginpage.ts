import { Page } from '@playwright/test'
export abstract class PlaywrightWrapper{
    lpage:Page
    constructor(page:Page){
    this.lpage=page
    }
    Loginselectors={
        "url":"https://login.salesforce.com/",
        "username":"#username",
        "password":"#password",
        "login":"#Login"
    }
    async launchapp(){
        await this.lpage.goto(this.Loginselectors.url)
    }
    async Logindetails(username:string,password:string){
        await this.lpage.fill(this.Loginselectors.username,username)
        await this.lpage.fill(this.Loginselectors.password,password)
    }
    async clicklogin(){
     await this.lpage.click(this.Loginselectors.login)   
     await this.lpage.waitForTimeout(10000)
    }
    }

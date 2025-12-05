import { Loginpage } from "./Login";

export class Homepage extends Loginpage{
    async Clickonleads(){
        await this.page.click('//a[@title="Leads"]')
    }
    async ClickonAccounts(){
        await this.page.click('//span[text()="Accounts"]')
    }
    async ClickonTasks(){
        await this.page.click('//a[@title="Tasks"]')
    }
}
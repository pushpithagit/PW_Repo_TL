import { Leadspage } from "./Leadspage";

export class Accountspage extends Leadspage{
    async accounts(){
        await this.page.click('//a[@title="Assign Label"]')
    }
}
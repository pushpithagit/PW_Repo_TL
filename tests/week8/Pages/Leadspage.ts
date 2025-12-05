import { Homepage } from "./HomePage";

export class Leadspage extends Homepage{
    async newlead(){
        await this.page.click('//button[@name="New"]')
    }
}

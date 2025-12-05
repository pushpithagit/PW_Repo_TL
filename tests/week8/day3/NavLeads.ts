
import { PlaywrightWrapper } from "./Loginpage";

export class NavLeads extends PlaywrightWrapper{
    MainpageSelectors={
      "Leads":'//a[@title="Leads"]' 
    }
    async Leadnav(){
        await this.lpage.click(this.MainpageSelectors.Leads)
    }
}
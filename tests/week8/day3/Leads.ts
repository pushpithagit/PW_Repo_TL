import { NavLeads } from "./NavLeads";


export class Leads extends NavLeads{
    Leadselectors={
        "NewLeads":'//button[@name="New"]'
    }
    async clickleads(){
        await this.lpage.click(this.Leadselectors.NewLeads)
    }
}
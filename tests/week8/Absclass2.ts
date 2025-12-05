import { CanaraBank } from "./Absclass";

export class Amazon extends CanaraBank{

}
async function run() {
    

let newobj=new Amazon
await newobj.cashondelivery()
await newobj.upipayments()
await newobj.cardpayments()
await newobj.internetBanking()
await newobj.recordpayments()
}
run()
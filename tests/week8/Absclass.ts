interface Payments{
    cashondelivery():void
    upipayments():void
    cardpayments():void
    internetBanking():void
}
export abstract class CanaraBank implements Payments{
    cashondelivery(): void {
        console.log('Cashondelivery available')
    }
    upipayments(): void {
        console.log('Upi payments accepted')
    }
    cardpayments(): void {
        console.log('Rupay cards accepted')

    }
    internetBanking(): void {
        console.log('Neft accpeted')
    }
    recordpayments(){
        console.log('Payments gateway recorded')
    }
}

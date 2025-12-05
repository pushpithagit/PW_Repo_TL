abstract class methods {
    fill():void{
        console.log('Data filled')
    }

 clear(){
    console.log('Data cleared')
 }
   abstract locator():void
   abstract frame():void
        
    
}
class wrappedmethods extends methods{
locator():void{
    console.log('Located')
}
frame(): void {
    console.log('Frames found')
}
}
let ob=new wrappedmethods()
ob.fill()
ob.clear()
ob.locator()
ob.frame()

interface DataBaseConnection{
    connect():void
    disconnect():void
    executeupdate():void
}
class data implements DataBaseConnection{
    connect() {
        console.log('connected')
    }
    disconnect() {
        console.log('disconnected')
    }
    executeupdate() {
        console.log('Execution Success')
    }
}
let ab=new data
ab.connect()
ab.disconnect()
ab.executeupdate()
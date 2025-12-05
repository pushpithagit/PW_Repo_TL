var data = /** @class */ (function () {
    function data() {
    }
    data.prototype.connect = function () {
        console.log('connected');
    };
    data.prototype.disconnect = function () {
        console.log('disconnected');
    };
    data.prototype.executeupdate = function () {
        console.log('Execution Success');
    };
    return data;
}());
var ab = new data;
ab.connect();
ab.disconnect();
ab.executeupdate();

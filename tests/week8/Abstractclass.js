var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var methods = /** @class */ (function () {
    function methods() {
    }
    methods.prototype.fill = function () {
        console.log('Data filled');
    };
    methods.prototype.clear = function () {
        console.log('Data cleared');
    };
    return methods;
}());
var wrappedmethods = /** @class */ (function (_super) {
    __extends(wrappedmethods, _super);
    function wrappedmethods() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    wrappedmethods.prototype.locator = function () {
        console.log('Located');
    };
    wrappedmethods.prototype.frame = function () {
        console.log('Frames found');
    };
    return wrappedmethods;
}(methods));
var ob = new wrappedmethods();
ob.fill();
ob.clear();
ob.locator();
ob.frame();

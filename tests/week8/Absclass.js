"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CanaraBank = void 0;
var CanaraBank = /** @class */ (function () {
    function CanaraBank() {
    }
    CanaraBank.prototype.cashondelivery = function () {
        console.log('Cashondelivery available');
    };
    CanaraBank.prototype.upipayments = function () {
        console.log('Upi payments accepted');
    };
    CanaraBank.prototype.cardpayments = function () {
        console.log('Rupay cards accepted');
    };
    CanaraBank.prototype.internetBanking = function () {
        console.log('Neft accpeted');
    };
    CanaraBank.prototype.recordpayments = function () {
        console.log('Payments gateway recorded');
    };
    return CanaraBank;
}());
exports.CanaraBank = CanaraBank;

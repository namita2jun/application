"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var House = /** @class */ (function () {
    function House(houseNumber, area, pincode) {
        var _this = this;
        this.houseValue = function (value) {
            console.log("Calculating value for house ".concat(_this.houseNumber));
            console.log("Calculating value for house ".concat(_this.area));
            console.log("Calculating value for house ".concat(_this.pincode));
            return "The value of the house is ".concat(value);
        };
        this.houseNumber = houseNumber;
        this.area = area;
        this.pincode = pincode;
    }
    return House;
}());
var myHouse = new House(123, "Downtown", 123456);
console.log("House Number: " + myHouse.houseNumber + "\n House Area: " + myHouse.area + ", Pincode: " + myHouse.pincode + "\nHouseValue: " + myHouse.houseValue(500000));

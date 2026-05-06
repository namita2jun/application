"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var house = {
    houseNumber: 123,
    area: "Downtown",
    pincode: 123456,
    houseValue: function (value) {
        return "The value of the house is ".concat(value);
    }
};
console.log("House Number: " + house.houseNumber + "\n House Area: " + house.area + ", Pincode: " + house.pincode + "\nHouseValue: " + house.houseValue(500000));

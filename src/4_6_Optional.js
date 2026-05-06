var val_1 = {
    houseValue: function (value) {
        return "The value of the house is ".concat(value);
    }
};
console.log(val_1.houseValue(200000));
var val_2 = {
    houseNumber: 123,
    houseValue: function (value) {
        return "The value of the house is ".concat(value);
    }
};
console.log("House Number: " + val_2.houseNumber + "\nHouseValue: " + val_2.houseValue(500000));
var val_3 = {
    area: "Downtown",
    houseValue: function (value) {
        return "The value of the house is ".concat(value);
    }
};
console.log("House Area: " + val_3.area + "\nHouseValue: " + val_3.houseValue(240000));

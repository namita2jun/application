import  Ihouse  from "./4_1_Interface.js"
let house: Ihouse = {
    houseNumber: 123,
    area: "Downtown",
    pincode: 123456,
    houseValue: function(value: number):string{
        return `The value of the house is ${value}`
    }
}
console.log("House Number: "+ house.houseNumber+"\n House Area: "+ house.area+", Pincode: "+ house.pincode+"\nHouseValue: "+ house.houseValue(500000))
    
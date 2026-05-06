import Ihouse from "./4_1_Interface";
class House  implements Ihouse {
    houseNumber: number;
    area: string//string
    pincode: number 

    constructor(houseNumber: number, area: string, pincode: number) {
        this.houseNumber = houseNumber;
        this.area = area;
        this.pincode = pincode;
    }   
    houseValue = (value: number):string => {
        console.log(`Calculating value for house ${this.houseNumber}`); 
        console.log(`Calculating value for house ${this.area}`);
        console.log(`Calculating value for house ${this.pincode}`);

        return `The value of the house is ${value}`
    }

}
let myHouse = new House(123, "Downtown", 123456)
console.log("House Number: "+ myHouse.houseNumber+"\n House Area: "+ myHouse.area+", Pincode: "+ myHouse.pincode+"\nHouseValue: "+ myHouse.houseValue(500000))  

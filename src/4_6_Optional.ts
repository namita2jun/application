interface IHome {
    houseNumber?: number
    area?: string   
    pincode?: number
    houseValue: (value: number) => string}

    const val_1: IHome = {
        houseValue(value: number): string {
            return `The value of the house is ${value}`   
        }
    }
    console.log( val_1.houseValue(200000))
    const val_2: IHome = {
        houseNumber: 123,
        houseValue(value: number): string {
            return `The value of the house is ${value}`}
        }
    console.log("House Number: "+ val_2.houseNumber+"\nHouseValue: "+ val_2.houseValue(500000))
    const val_3: IHome = {
        area: "Downtown",
        houseValue(value: number): string { 
            return `The value of the house is ${value}`}
        }
    console.log("House Area: "+ val_3.area+"\nHouseValue: "+ val_3.houseValue(240000))
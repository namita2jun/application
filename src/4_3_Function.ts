interface INewHouses {
    (value: number): number
}
function enquireHouseDetails(value: number): number {
    return value 
}
let HouseDetails: INewHouses = enquireHouseDetails
console.log("The value of the house is: "+ HouseDetails(500000))
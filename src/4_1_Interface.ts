interface Ihouse {
    houseNumber: number
    area:string
    pincode: number
    houseValue:(value: number) => string 
}
export default Ihouse
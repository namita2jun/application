interface INumberList {
    [index: number]: number
}
let arrNumbers: INumberList = [1, 2, 3, 4, 5]
console.log("Array of numbers: "+ arrNumbers[0] +", "+ arrNumbers[1]+", "+ arrNumbers[2]+", "+ arrNumbers[3]+", "+ arrNumbers[4])

interface IStringList {  
    [index: string]: string 
}
let arrStrings: IStringList = {}
arrStrings["first"] = "Hello"   
arrStrings["second"] = "World"
arrStrings["third"] = "TypeScript"
arrStrings[""] = "Array of strings: "
    console.log("Array of strings: "+ arrStrings["first"] +", "+ arrStrings["second"]+", "+ arrStrings["third"])
var id : number = 123345;
function getGlobalValue() : void {
    console.log(id);
    var f_name : string = "Jonathon"
}

    getGlobalValue();
    
    //Named Function
    function getValue(){
        console.log("Named function")
        var l_name : string = "John"
        console.log(id)
    }
    getValue()

    console.log("-------------------------------More on functions-------------------------------")
    var storeValue = function()
    { 
    return"Anonymous function without return type \n"+ (5+4)
}
console.log (storeValue())

console.log("Named function with number as return type")
var storeResult = function sum() : number
{ return(5+3)}
console.log(storeResult())

console.log("Anonymous function with parameter inputs and number as return type")

var storeData = (x : number, y : number) =>{ return x+y}
console.log(storeData(3,12))

console.log("Anonymous function with optional parameter")

var getDate = (f_name : string = "James", l_name? : string) =>{ 
    return f_name+ ' '+l_name}
    console.log(getDate("Jojin"))
var id = 123345;
function getGlobalValue() {
    console.log(id);
    var f_name = "Jonathon";
}
getGlobalValue();
//Named Function
function getValue() {
    console.log("Named function");
    var l_name = "John";
    console.log(id);
}
getValue();
console.log("-------------------------------More on functions-------------------------------");
var storeValue = function () {
    return "Anonymous function without return type \n" + (5 + 4);
};
console.log(storeValue());
console.log("Named function with number as return type");
var storeResult = function sum() { return (5 + 3); };
console.log(storeResult());
console.log("Anonymous function with parameter inputs and number as return type");
var storeData = function (x, y) { return x + y; };
console.log(storeData(3, 12));
console.log("Anonymous function with optional parameter");
var getDate = function (f_name, l_name) {
    if (f_name === void 0) { f_name = "James"; }
    return f_name + ' ' + l_name;
};
console.log(getDate("Jojin"));

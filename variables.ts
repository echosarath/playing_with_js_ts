
// declaratrion of variables
// var [identifier] : [type-annotation] = value;
var usrNme: string = "Sarath"
console.log("usrNme: "+usrNme)

// type annotation is optional
// TypeScript will infer the type based on the first value assigned to the variable
// typeof => to check the type of a variable
var age = 27
console.log("age: "+age)
console.log(typeof(age))

// null and undefined are also types in TypeScript
var usrStatus = null
console.log("usrStatus: "+usrStatus)
console.log(typeof(usrStatus))

var address = undefined
console.log("address: "+address)
console.log(typeof(address))

// Any type is the super type of all types in TypeScript. It can hold any value and can be assigned to any other type.
var anyValue: any = "This is a string"
console.log("anyValue: "+anyValue)
console.log(typeof(anyValue))

anyValue = 42
console.log("anyValue: "+anyValue)
console.log(typeof(anyValue))

// Type assertion in TypeScript
// This is comparable to type casting in other languages
var numString = "42"
console.log("numString: "+numString)
console.log(typeof(numString))

var numValue: number = Number(numString)
console.log("numValue: "+numValue)
console.log(typeof(numValue))

/*
Output:

usrNme: Sarath
age: 27
number
usrStatus: null
object
address: undefined
undefined
anyValue: This is a string
string
anyValue: 42
number
numString: 42
string
numValue: 42
numbe

*/
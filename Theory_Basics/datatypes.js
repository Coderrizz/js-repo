"use strict"; // treat all code as newer js version

/*Primitive datatypes
number
 bigint : typeof -> undefined
 string
 boolean
 undefined
 null -> eg when temp not available assign null not 0 as 0 is a valid temp value
 symbol -> unique values
*/ 
/* Non-primitive datatypes:
Object
Function : typeof -> object function
Array

NOTE: typeof(non-primitive) always returns object 
*/
let meow = [1,2,3,4]
console.log(typeof meow) // object

console.log(typeof null)    //->object
console.log(typeof undefined) //-> undefined
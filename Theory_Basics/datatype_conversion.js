let score = "33qbc"
console.log(typeof score) // -> string
let scoreInNumber = Number(score)
console.log(typeof scoreInNumber) // -> number
console.log(scoreInNumber) //-> NaN

let x  = null // Number(x) -> 0
let y = undefined // Number(y)->NaN
// Number(true) -> 1, NUmber(false)->0

/*
Boolean() :- ""-> false, "xyu" -> true , 0-> false, 1->true
String() 
*/

/* + operator works as addition and concatenation.
"1"+ 2 + 2 -> 122
1+"2"->12
"1"+"2"->12
1+2 + "2"-> 32
RULE- If string is first then it will be converted to string.
*/

//***************************************************** 

// Pre Increment and Post Increment operator
let m = 3;
const n = m++;

console.log(`m:${m}, n:${n}`);
// Expected output: "m:4, n:3"

let a = 3;
const b = ++a;

console.log(`a:${a}, b:${b}`);
// Expected output: "a:4, b:4"
//If used postfix, with operator after operand (for example, x++), the increment operator increments and returns the value before incrementing.
//If used prefix, with operator before operand (for example, ++x), the increment operator increments and returns the value after incrementing.




//*********************** 
// Comparison between variables of different datatypes is unpredictable and should be avoided.
// 2=="2" Gives true 
// 2===2 Gives false
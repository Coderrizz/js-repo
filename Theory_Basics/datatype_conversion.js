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
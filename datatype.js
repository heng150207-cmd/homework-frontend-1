

let value = 50;
console.log("The type of value:", typeof(value));

value = "ISTAD";
console.log("The type of value:",typeof(value));

value = true;
console.log("The type of value:", typeof (value));

//basic data type
//1, string
let message1 = "I love Frontend";
let message2 = "I really love Frontend so much";
let message3 = 'My quote is : ${message1}-${message2}';

console.log(message1);
console.log(message2);
console.log(message3);

//2, number
let number1 = 20;
let number2 = 30.2;
let number3 = 3e6; //3x10^6

let result1 = number1 / 3;
let result2 = -number2 / 3;
let result3 = "abc" / number3;

console.log(`
    number1: ${ number1 }
    number2: ${number2}
    number3: ${ number3 }
_______________________________
    result1: ${ result1.toFixed(2) }
    result2: ${ result2.toFixed(3)}
    result2: ${ Math.round(number2) }
    result3: ${result3}
    
    
       ` )


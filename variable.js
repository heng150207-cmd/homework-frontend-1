var firstName = "luffy";
console.log(firstName);
var firstName = "zoro";
console.log(firstName);

let lastName = "Nami";
console.log("My last name is", lastName);
// let lastName = "Sanji";
// console.log("My last name", lastName);

const respone = "abc";
console.log(respone);
// const respone = "def"; erro can't add ❌
// console.log(respone);

a = "apple";
console.log("Type of a: ", typeof(a));
console.log(a);
//1, single-line comment (//)
// Hello world

//2, multiple-line comment (/*....*/)
/*Hello world*/

//3, documentation comment (/** */)
/**
 * 
 * @param {number} x 
 * @param {number} y 
 * @returns x+y;
 */
function sumOfTwoNumbers(x, y) {
    return x + y;
}

//the rule of declare variable
//1, can use with letter, $, _
//ex:
let amount = 100;
let _amount = 300;
let $amount = 400;

//2, can not declare start with nummber
//ex:
//let 2a="hello" ❌

//3, case-sensitive
//ex:
let a = 10;
let A = "hello";

//4, can not use with keyword
//ex:
let funtion = "hi"; //❌
let myFuntion = "hi";//✅

// 5, meaningful variable add case-sensitive style(camelCase) 
// ex:
let nameStudent = "luffy";
// let x = 1000; not recommendation

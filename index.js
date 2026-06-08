
console.log("Hello World!");

let name = "Lyheng";
console.log("My name is " + name);

// alert("Who am I?");

//some important types of console
console.log("print output");
console.error("Error");
console.warn("Warning");
console.info("This is information log");
console.debug("This console is use for debug log");
console.count("Default ");
console.dir("This is a directory log");
console.table({ name: "Lyheng", age: 18, city: "Phnom Penh" });
// console.clear();

let users = {
    firstname: "Luffy",
    lastname: "Monkey D.",
    age: 19,
}
console.table([users]);

let rs = confirm("Do you want more homework?");

if (rs) {
    alert("Yes! I need more homework because homework make me happy😂")
} else {
    alert("Ohh no, I don't want more homework because I have a lot of homework already😭")
}

//prompt
let userInput = prompt("What is your name?");
console.log(userInput);
let name ="Maria";
let age = 30;
let isStudent = false;
console.log("Name: " + name);
console.log("Age: " + age);
console.log("Is Student: " + isStudent);


let a=1;
let b=1;
console.log(a+" + " + b + " = " + (a+b));
console.log(a+" - " + b + " = " + (a-b));
console.log(a+" * " + b + " = " + (a*b));
console.log(a+" / " + b + " = " + (a/b));


function addTask(){
    let task = document.getElementById("taskInput").value;
    let Li = document.getElementById("Li");
    Li.textContent = task;
    document.getElementById("task").appendChild(Li);
}

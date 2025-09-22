let input = document.getElementById("input");
let result = document.getElementById("result");

let factorial = function () {
    let fact = 1;
    for (let i = input.value; i > 0; i--) {
        fact *= i;
    }
    result.textContent = "Factorial of " + `${input.value}` + " is " + fact;
    result.style.textAlign = "center";
    result.style.marginTop = "20px";
    result.style.fontSize = "23px";
    result.style.color = "deeppink";
}


let input1 = document.getElementById("input1");
let result1 = document.getElementById("result1");

function prime() {
    if (input1.value <= 1) {
        result1.textContent = `${input1.value}` + " is Not-Prime";
        result1.style.textAlign = "center";
        result1.style.marginTop = "20px";
        result1.style.fontSize = "23px";
        result1.style.color = "deeppink";
        return;

    }
    for (let i = 2; i * i <= input1.value; i++) {
        if (input1.value % i == 0) {
            result1.textContent = `${input1.value}` + " is Not-Prime";
            result1.style.textAlign = "center";
            result1.style.marginTop = "20px";
            result1.style.fontSize = "23px";
            result1.style.color = "deeppink";
            return;
        }
    }
    result1.textContent = `${input1.value}` + " is Prime";
    result1.style.textAlign = "center";
    result1.style.marginTop = "20px";
    result1.style.fontSize = "23px";
    result1.style.color = "deeppink";
}


let first = document.getElementById("first");
let second = document.getElementById("second");
let totalsum = document.getElementById("totalsum");

function sum(c, d) {
    return c + d;
}

function calculateSum() {
    let n1 = Number(first.value);
    let n2 = Number(second.value);
    totalsum.textContent = "Total Sum : " + `${first.value}` + " + " + `${second.value}` + " = " + sum(n1, n2); 4
    totalsum.style.textAlign = "center";
    totalsum.style.marginTop = "20px";
    totalsum.style.fontSize = "23px";
    totalsum.style.color = "deeppink";
}


let reverse = document.getElementById("reverse");
let result2 = document.getElementById("result2");

function reverseString() {
    let rev = "";
    for (let i = 0; i < reverse.value.length; i++) {
        rev = reverse.value.charAt(i) + rev;
    }
    result2.textContent = `${reverse.value}` + " -> " + rev;
    result2.style.textAlign = "center";
    result2.style.marginTop = "20px";
    result2.style.fontSize = "23px";
    result2.style.color = "deeppink";
}


let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let num3 = document.getElementById("num3");
let max = document.getElementById("max");

let maximumNumber = function () {
    let n1 = Number(num1.value);
    let n2 = Number(num2.value);
    let n3 = Number(num3.value);

    if (n1 > n2 && n1 > n3) {
        max.textContent = "Maximum Number is " + n1;
    } else if (n2 > n3) {
        max.textContent = "Maximum Number is " + n2;
    } else {
        max.textContent = "Maximum Number is " + n3;
    }

    max.style.textAlign = "center";
    max.style.marginTop = "7px";
    max.style.fontSize = "23px";
    max.style.color = "deeppink";
}


let val = document.getElementById("val");
let resultfabonacci = document.getElementById("resultfabonacci");


function checkFabonacci(num2) {
    if (num2 == 0) {
        return 0;
    }
    if (num2 == 1) {
        return 1;
    }

    return checkFabonacci(num2 - 1) + checkFabonacci(num2 - 2);
}

function fabonacci() {
    let n = Number(val.value);
    let series = "";
    for (let i = 0; i < n; i++) {
        series += checkFabonacci(i) + " ";
    }
    resultfabonacci.textContent = "Result : " + series;
    resultfabonacci.style.textAlign = "center";
    resultfabonacci.style.marginTop = "7px";
    resultfabonacci.style.fontSize = "23px";
    resultfabonacci.style.color = "deeppink";
}


let rem = document.getElementById("rem");

function callback(name, fun) {
    rem.textContent = "Hello " + name;
    rem.style.textAlign = "center";
    rem.style.marginTop = "15px";
    rem.style.fontSize = "25px";
    rem.style.color = "deeppink";
    setTimeout(fun, 2000);
}

function gudbye() {
    rem.textContent = "good bye";
    rem.style.textAlign = "center";
    rem.style.marginTop = "15px";
    rem.style.fontSize = "25px";
    rem.style.color = "deeppink";
}
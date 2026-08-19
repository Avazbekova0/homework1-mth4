
function task1(str) {
    return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

console.log(task1("пРИВЕТ мИР"));

const task2 =  " Hello world ";

console.log(task2.trim());

const task3 =  "JavaScript";

console.log(task3.toLowerCase().includes('javascript'));

const task4 = "n";

console.log (task4.repeat(10));

const task5 = "Привет. Как дела.";

console.log(task5.split(' . ').join('.'))

const task6 = "Hello"

console.log(task6.slice(2,-2))

function task7(str) {
    return str === str.split("").reverse().join("")    
}

console.log(task7("level"));
console.log(task7("java"));

function task8(str) {
    return str.split("@")[1];
}

console.log(task8("user@example.com" ));
console.log(task8("ivan@mail.ru"));

const task9 = "привет";

console.log(task9.replace(/[аеёиоуыэюя]/gi, "*"));

const task10 = "Иван Петрович"

const parts = task10.split(" ");
console.log(parts[0][0] + "." + parts[1][0] + ".");

setInterval(() => {
    const today = new Date();

    document.body.textContent = today.toLocaleString("en-US");
}, 1000);
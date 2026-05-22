
// =====================
// ЗАВДАННЯ 1
// Операції з масивами
// =====================

let styles = ["Jazz", "Blues"];
console.log("Початковий масив:", styles);

// 2. Додати в кінець
styles.push("Rock-n-Roll");
console.log("Після push:", styles);

// 3. Замінити середній елемент на Classics
styles[Math.floor(styles.length / 2)] = "Classics";
console.log("Після заміни середнього:", styles);

// 4. Видалити перший елемент і показати його
let first = styles.shift();
console.log("Видалений елемент:", first);
console.log("Після shift:", styles);

// 5. Додати Rap та Reggae на початок
styles.unshift("Rap", "Reggae");
console.log("Після unshift:", styles);


// =====================
// ЗАВДАННЯ 2
// sumInput()
// =====================

function sumInput() {
    let numbers = [];

    while (true) {
        let value = prompt("Введіть число:");

        if (value === "" || value === null || isNaN(value)) {
            break;
        }

        numbers.push(+value);
    }

    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
}

// В браузері розкоментуй:
// console.log(sumInput());


// =====================
// ЗАВДАННЯ 3
// Максимальний підмасив (Kadane algorithm)
// =====================

function getMaxSubSum(arr) {
    let maxSum = 0;
    let currentSum = 0;

    for (let num of arr) {
        currentSum += num;

        if (currentSum < 0) {
            currentSum = 0;
        }

        if (currentSum > maxSum) {
            maxSum = currentSum;
        }
    }

    return maxSum;
}

console.log("\nЗавдання 3:");
console.log(getMaxSubSum([1, -2, 3, 4, -9, 6])); // 7
console.log(getMaxSubSum([-1, -2, -3])); // 0
const numbers = [];

for (let i = 0; i < 20; i++) {
  numbers.push(Math.floor(Math.random() * 100));
}

alert("Mảng dữ liệu ban đầu: " + numbers.join(", "));

let sumOdd = 0;
let sumEven = 0;

for (var i = 0; i < numbers.length; i++) {
  var currentNumber = numbers[i];
  if (currentNumber % 2 === 0) {
    sumEven = sumEven + currentNumber;
  } else {
    sumOdd = sumOdd + currentNumber;
  }
}

alert("1. Tổng các số lẻ là: " + sumOdd);
alert("2. Tổng các số chẵn là: " + sumEven);

const numbers = [];

for (let i = 0; i < 20; i++) {
  numbers.push(Math.floor(Math.random() * 100));
}

alert("Mảng dữ liệu ban đầu: " + numbers.join(", "));

let search = Number(prompt("Nhập vào số cần tìm: "));
let hasNumber = false;

for (let k = 0; k < numbers.length; k++) {
  if (numbers[k] === search) {
    hasNumber = true;
    break;
  }
}

if (hasNumber) {
  alert("Bingo! Số " + search + " có xuất hiện trong mảng.");
} else {
  alert("Chúc bạn may mắn lần sau. Số " + search + " không có trong mảng.");
}

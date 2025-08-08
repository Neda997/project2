const price1 = 10;
const price2 = 15;
const price3 = 18;
const balance = 60;

const totalPrice = price1 + price2 + price3 * 2;
console.log(totalPrice);

const average = totalPrice / 4;

console.log(average);

const finalPrice = totalPrice * 0.95;

console.log(finalPrice);

const canBuy = balance >= finalPrice;

console.log("Can buy :", canBuy);

const message = canBuy ? "great you can buy it" : "sorry you can not buy";
console.log(message);




// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends ; 
const share = (bill - leftover)/ friends;
console.log(share);

const isEven = friends % 2 === 0;
console.log(isEven);

const canPay = wallet >= share && bill > 0;
console.log(canPay);

const needsMoney = wallet < share || friends > 1 ;
console.log(needsMoney);

console.log(Number("ten"));
// NaN-ს დაბეჭდავს, რადგან ten არ არის რიცხვი,ამიტომ Number-ი რიცხვად ვერ აქცევს. რომ ეწეროს "10", მაშინ ამას აქცევდა რიცხვად.
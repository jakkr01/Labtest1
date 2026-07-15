let cupSize: string = "M";
let ownCup: boolean = true;
let price: number = 0;

if (cupSize === "S") {
    price = 60;
} else if (cupSize === "M") {
    price = 80;
} else if (cupSize === "L") {
    price = 100;
}

let discount = 0;

if (ownCup) {
    discount = price * 0.05;
}

let finalPrice = price - discount;

console.log(`ขนาดแก้ว ${cupSize}`);
console.log(`ส่วนลด ${discount} บาท`);
console.log(`ราคาสุทธิ ${finalPrice} บาท`);
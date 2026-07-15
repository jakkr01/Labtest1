type Product = [string, number, boolean];

let products: Product[] = [
    ["Laptop", 15, true],
    ["Desk", 50, false],
    ["Glass Vase", 5, true],
    ["Monitor", 10, true],
    ["Chair", 100, false]
];

for (let item of products) {
    let status = item[2] ? "มีสินค้า" : "ไม่มีสินค้า";

    console.log(
        `${item[0]} จำนวน ${item[1]} ชิ้น ${status}`
    );
}
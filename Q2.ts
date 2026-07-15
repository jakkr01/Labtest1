let totalBonus = 0;

for (let year = 1; year <= 20; year++) {
    let bonus = year * 5000;
    totalBonus += bonus;

    console.log(
        `ปีที่ ${year} ได้โบนัส ${bonus} บาท`
    );
}

console.log(
    `ครบ 20 ปี ได้รับโบนัสทั้งหมด ${totalBonus} บาท`
);
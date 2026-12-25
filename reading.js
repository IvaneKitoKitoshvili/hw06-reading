// HW06 - Reading: კითხვის ერთი კვირა

let totalPages = 0;
let daysOver13 = 0;
let readingDays = 0;

// ერთი კვირის კითხვა
for (let day = 1; day <= 7; day++) {
    // მეოთხე დღე დასვენებაა
    if (day === 4) {
        console.log(`დღე ${day}: დასვენება`);
        continue;
    }

    let pages = 11 + (day - 1);

    totalPages += pages;
    readingDays++;

    if (pages > 13) {
        daysOver13++;
    }

    console.log(`დღე ${day}: ${pages} გვერდი, ჯამი: ${totalPages}`);
}

// საშუალო წაკითხულ დღეებზე
let averagePages = totalPages / readingDays;

console.log("\n--- კვირის შედეგები ---");
console.log(`სულ წაკითხული გვერდები: ${totalPages}`);
console.log(`13-ზე მეტი გვერდის დღეები: ${daysOver13}`);
console.log(`საშუალოდ დღეში: ${averagePages.toFixed(2)} გვერდი`);

// 200-გვერდიანი წიგნი
let bookPages = 200;
let pagesRead = 0;
let daysNeeded = 0;

while (pagesRead < bookPages) {
    pagesRead += 15;
    daysNeeded++;
}

console.log(`200-გვერდიანი წიგნი დასრულდება ${daysNeeded} დღეში.`);
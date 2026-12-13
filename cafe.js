// this program is for a corner cafe.
console.log("Corner Cafe is open");
const cafeName = "Corner Cafe";
const Costumer = "Nino";
const drink = "Latte";
let cupCount = 1;
let totalPrice = 6;
let isPaid = false;
console.log("Costumer: " + Costumer);
console.log("Order: " + cupCount + " x " + drink);
console.log("Total: " +totalPrice + " Gel");
console.log("Paid: " + isPaid);
console.log(typeof Costumer, typeof cupCount, typeof isPaid);
console.log(`Costumer: ${Costumer}`);
console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${totalPrice} Gel`);
console.log(`Paid: ${isPaid}`);
// Costumer ordered one more Latte and paid for both drinks.
cupCount = cupCount + 1;
totalPrice = totalPrice + 6;
isPaid = true;
console.log("--- after changes ---");
console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${totalPrice} Gel`);
console.log(`Paid: ${isPaid}`);
console.log(`
    =================================
               ${cafeName}
    =================================
    Costumer: ${Costumer}
    Order: ${cupCount} x ${drink}
    Total: ${totalPrice} Gel
    Paid: ${isPaid}
    ---------------------------------
            Thank you, ${Costumer}!
    =================================
    `);
const orderLine = `Order: ${cupCount} x ${drink}`;
console.log(orderLine);
// 1 ჭიქა დაიბეჭდა, რადგან orderLine-ს მნიშვნელობა იყო 1 და როცა cupCount-ის მნიშვნელობა შეიცვალა 2-ზე orderLine-ს მნიშვნელობა არ შეიცვალა.
const phone = "555-55-55-55";
let tableNumber = 5;
console.log(typeof phone, typeof tableNumber);
// ტელეფონის ნომერი არის სტრინგი, ხოლო მაგიდის ნომერი არის number ტიპის მონაცემი, რათა ტელეფონის ნომერი უცვლელად გადასულიყო terminal-ში და არ შესრულებულიყო მათემატიკური ოპერაცია.
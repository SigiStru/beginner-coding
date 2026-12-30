// Shopping cart | 2026-12-14

const electronics = [250, 150, 100];
const accessories = [20, 30, 50];

const allPrices = [...electronics, ...accessories];

const calculateCart = (discount = 0, ...prices) => {
    let totalPrice = 0;

    for (let i = 0; i < prices.length; i++) {
        totalPrice += prices[i];
    }

    const discountAmount = totalPrice * (discount / 100);
    return totalPrice - discountAmount;
};

console.log(calculateCart(10, ...allPrices));        // 540
console.log(calculateCart(20, ...allPrices));        // 480
console.log(calculateCart(undefined, ...allPrices)); // 600
console.log(calculateCart(0, ...electronics));       // 500
console.log(calculateCart(10, ...accessories));      // 90
console.log(calculateCart());                       // 0

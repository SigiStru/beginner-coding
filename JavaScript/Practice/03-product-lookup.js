// Product lookup | 2026-12-15

const products = [
    { id: 101, name: "Laptop", price: 1200, stock: 5 },
    { id: 102, name: "Monitor", price: 300, stock: 12 },
    { id: 103, name: "Keyboard", price: 80, stock: 0 },
    { id: 104, name: "Mouse", price: 40, stock: 20 },
    { id: 105, name: "Headphones", price: 150, stock: 8 }
];

const getProductInfo = (products, id, prop) => {
    for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            if (!products[i].hasOwnProperty(prop)) {
                return "Property not found";
            }
            if (prop === "price" && products[i].stock === 0) {
                return "Out of stock";
            }
            return products[i][prop];
        }
    }
    return "Product not found";
};

console.log(getProductInfo(products, 101, "name"));
console.log(getProductInfo(products, 102, "price")); // 300
console.log(getProductInfo(products, 103, "price"));
console.log(getProductInfo(products, 103, "name"));
console.log(getProductInfo(products, 103, "stock")); // 0
console.log(getProductInfo(products, 104, "color"));
console.log(getProductInfo(products, 999, "name"));
console.log(getProductInfo([], 101, "name"));

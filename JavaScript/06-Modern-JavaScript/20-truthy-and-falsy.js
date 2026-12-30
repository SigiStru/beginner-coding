// Truthy and falsy | 2026-12-29

const product = {
    name: "Laptop",
    price: 1500,
    stock: 0,
    discount: undefined
};

for (const key of ["stock", "discount", "color"]) {
    console.log(key, product[key], Boolean(product[key]), product.hasOwnProperty(key));
}

import config from './data-minifed.json' with { type: 'json' };

const products = document.querySelector("#products");

for (let p of config.products.slice(0, 20)) {
    const productContainer = document.createElement("div");
    productContainer.classList.add("product-container");
    const productName = document.createElement("h3");
    const productPrice = document.createElement("p");
    const productImage = document.createElement("img");
    const cartButton = document.createElement("button");
    productPrice.textContent = `$${p.price.toFixed(2)}`;
    


    productName.textContent = p.title;
    productImage.src = p.thumbnail;
    cartButton.textContent = "+";

    cartButton.addEventListener("click", () => {
        alert(`${p.title} with an id of ${p.id}has been added to cart!`);
    })
    productImage.addEventListener("click", () => {
        alert(`${p.id} is the product id of ${p.title}`);
    })

    productContainer.appendChild(productImage);
    productContainer.appendChild(productName);
    productContainer.appendChild(productPrice);
    productContainer.appendChild(cartButton);
    products.appendChild(productContainer);

}

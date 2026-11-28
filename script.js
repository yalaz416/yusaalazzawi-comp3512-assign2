document.addEventListener("DOMContentLoaded", () => {

    // ALL VARIABLES 

    const products = document.querySelector("#products");
    const home = document.querySelector("#home");
    const browse = document.querySelector("#browse");
    const about = document.querySelector("#aboutpopup");

    const cart = document.querySelector("#cart");
    const toasterMsg = document.querySelector("#toaster-message");


    const browsebtn = document.querySelector("#browsebtn");
    const homebtn = document.querySelector("#homebtn");
    const aboutbtn = document.querySelector("#aboutbtn");

    const cartbtn = document.querySelector("#cartbtn");
    const checkoutbtn = document.querySelector("#checkoutbtn");

    const specsbtn = document.querySelector("#specsbtn");
    const reviewsbtn = document.querySelector("#reviewsbtn");

    const product = document.querySelector("#product-view");
    const quantity = document.querySelector("#quantity");

    const addToCartButton = document.querySelector("#add-to-cart");
    let cartItems = [];
    const addedCategories = [];
    const cartItemsView = document.querySelector("#cart-items");

    const shippingType = document.querySelector("#shipping-type");
    const shippingDestination = document.querySelector("#destination");

    const specifications = document.querySelector("#specifications");
    const reviews = document.querySelector("#reviews")
    const ratingFilter = document.querySelectorAll(".stars-rating");
    const priceAmntOver = document.querySelector("#price-amount-over");
    const priceAmntBelow = document.querySelector("#price-amount-below");

    const search = document.querySelector("#search");
    const categories = document.querySelector("#categories");

    const sortProducts = document.querySelector("#sort-products");
    const clearFilters = document.querySelector("#clear-filters");

    const noresults = document.querySelector("#no-results");

    const shopNowbtn = document.querySelector("#shop-now");
    const featuredStuff = document.querySelector("#feat-products-grid");

    const closeAboutbtn = document.querySelector("#closeabout");

    const cartnum = document.querySelector("#cartnum")
    const logo = document.querySelector("#logo");

    let selectedProduct;

    // function to make it easy to switch views

    const showDiffView = (v) => {
        browse.style.display = "none";
        home.style.display = "none";
        cart.style.display = "none";
        product.style.display = "none";
        if (v === product) {
            v.style.display = "grid";
        } else {
            v.style.display = "block";
        }
    }

    showDiffView(home);

    // event listeners

    browsebtn.addEventListener("click", () => {
        showDiffView(browse);
    })

    homebtn.addEventListener("click", () => {
        showDiffView(home);
    })

    aboutbtn.addEventListener("click", () => {
        about.showModal();
    })

    cartbtn.addEventListener("click", () => {
        showDiffView(cart);
        createCartView();
    })

    logo.addEventListener("click",()=> {
        showDiffView();
    })

    checkoutbtn.addEventListener("click", () => {

        // toaster msg for checking out 
        toasterMsg.textContent = "You checked out!";
        toasterMsg.classList.add("show");
        setTimeout(() => {
            toasterMsg.classList.remove("show");
        }, 2000);

        // removing items from cart after checkout
        cartItems.splice(0, cartItems.length);
        saveCart();
        createCartView();
        showDiffView(home);
    })

    specsbtn.addEventListener("click", () => {
        specifications.style.display = "block";
        reviews.style.display = "none";
    })

    shopNowbtn.addEventListener("click", () => {
        showDiffView(browse);
    })

    reviewsbtn.addEventListener("click", () => {
        specifications.style.display = "none";
        reviews.style.display = "block";
    })

    // adding to cart button

    // if a product already exists in cart and you add it to cart, it increases quantity

    // if not, you just push it into cartItems (whichever quantity user selected)

    addToCartButton.addEventListener("click", () => {
        let found = false;
        for (let c of cartItems) {
            if (c.product.id === selectedProduct.id) {
                c.quantity += Number(quantity.value);
                found = true;
            }
        }
        if (!found) {
            cartItems.push({
                product: selectedProduct,
                quantity: Number(quantity.value)
            })
        }

        saveCart();

        // toaster msg for adding item to cart
        toasterMsg.textContent = "Item added to cart!";
        toasterMsg.classList.add("show");

        setTimeout(() => {
            toasterMsg.classList.remove("show");
        }, 2000);
    })

    shippingDestination.addEventListener("change", () => {
        createCartView();
    })
    shippingType.addEventListener("change", () => {
        createCartView();
    })



    if (localStorage.getItem("cartItems") != null) {
        cartItems = JSON.parse(localStorage.getItem("cartItems"));
    }

    // main function for products

    const showProducts = (data) => {

        for (let p of data.products) {
            if (!addedCategories.includes(p.category)) {
                const checkbox = document.createElement("input");;
                checkbox.type = "checkbox";
                checkbox.value = p.category;

                const label = document.createElement("label");
                label.textContent = p.category;

                categories.appendChild(label);
                categories.appendChild(checkbox);
                addedCategories.push(p.category);

                checkbox.addEventListener("change", () => {
                    checkboxFilter();
                })
            }


            const productContainer = document.createElement("div");
            productContainer.classList.add("product-container");
            productContainer.dataset.category = p.category;
            productContainer.dataset.rating = p.rating;
            productContainer.dataset.price = p.price;

            const productName = document.createElement("h3");
            const productPrice = document.createElement("p");
            const productImage = document.createElement("img");
            const cartButton = document.createElement("button");

            productPrice.textContent = `$${p.price.toFixed(2)}`;

            productName.textContent = p.title;
            productImage.src = p.images[0];
            cartButton.textContent = "+";

            cartButton.addEventListener("click", () => {
                let found = false;

                for (let c of cartItems) {
                    if (c.product.id == p.id) {
                        c.quantity += 1;
                        found = true;
                    }
                }

                if (!found) {
                    cartItems.push({
                        product: p,
                        quantity: 1
                    })
                }

                saveCart();

                toasterMsg.textContent = "Item added to cart!";
                toasterMsg.classList.add("show");

                setTimeout(() => {
                    toasterMsg.classList.remove("show");
                }, 2000);
            })

            productImage.addEventListener("click", () => {
                showProductDetails(p);
            })

            productName.addEventListener("click", () => {
                showProductDetails(p);
            })



            // when a product is clicked, display this:

            const showProductDetails = (p) => {
                document.querySelector("#product-title").textContent = p.title;
                document.querySelector("#product-price").textContent = `$${p.price.toFixed(2)}`;
                document.querySelector("#product-image").src = p.images[0];
                document.querySelector("#product-desc").textContent = p.description;
                document.querySelector("#product-sku-ratings").textContent = `Product SKU: ${p.sku}, ${"★".repeat(Math.round(p.rating))}${"☆".repeat(5 - Math.round(p.rating))}`
                document.querySelector("#stock").textContent = `Stock: ${p.stock}`;
                document.querySelector("#availabilityStatus").textContent = `Avaliability: ${p.availabilityStatus}`;

                // these breadcrumb links dont actually work
                document.querySelector("#breadcrumb-type").textContent = p.category;
                document.querySelector("#breadcrumb-product").textContent = p.title;

                const tags = document.querySelector("#tags");
                tags.innerHTML = "";

                for (let t of p.tags) {
                    const tag = document.createElement("p");
                    tag.textContent = t;
                    tags.appendChild(tag);
                }

                document.querySelector("#product-weight").textContent = `Weight: ${p.weight}kg`;
                document.querySelector("#product-dimensions").textContent = `Dimensions: ${p.dimensions.width} cm x ${p.dimensions.height} cm x ${p.dimensions.depth} cm`;
                document.querySelector("#product-warranty").textContent = `Warranty: ${p.warrantyInformation}`;
                document.querySelector("#product-shipping").textContent = `Shipping: ${p.shippingInformation}`;
                document.querySelector("#product-returns").textContent = `Return Policy: ${p.returnPolicy}`;

                const customerReviews = document.querySelector("#customer-reviews");
                customerReviews.innerHTML = "";
                for (let r of p.reviews) {
                    const review = document.createElement("div");
                    review.innerHTML = `<h4>${r.reviewerName}</h4>
                        <p>Rating: ${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</p>
                        <p>${r.comment}</p>
                        <p>Date commented: ${r.date.slice(0, 10)}</p>`

                    customerReviews.appendChild(review);
                }
                selectedProduct = p;
                showDiffView(product);
            }

            // featured products chosen at random

            if (p.id == 1 || p.id == 45 || p.id == 23 || p.id == 19 || p.id == 32) {
                const featCard = document.createElement("div");
                featCard.classList.add("featured");

                const featImg = document.createElement("img");
                const featText = document.createElement("h4");
                const featPrice = document.createElement("p");

                featImg.src = p.thumbnail;
                featText.textContent = `${p.title}!`;
                featPrice.textContent = `$${p.price}`;

                featImg.addEventListener("click", () => {
                    showProductDetails(p);
                });

                featCard.appendChild(featImg);
                featCard.appendChild(featText);
                featCard.appendChild(featPrice);

                featuredStuff.appendChild(featCard);
            }

            productContainer.appendChild(productImage);
            productContainer.appendChild(productName);
            productContainer.appendChild(productPrice);
            productContainer.appendChild(cartButton);
            products.appendChild(productContainer);

        }
        sorting();
        homepageCategories(data);
    }

    document.querySelector("#breadcrumb-home").addEventListener("click", (e) => {
        e.preventDefault();
        showDiffView(home);
    })

    // event listeners to keep filtered products filtered 

    search.addEventListener("input", () => {
        checkboxFilter();
    })

    for (let r of ratingFilter) {
        r.addEventListener("change", () => {
            checkboxFilter();
        })
    }

    priceAmntOver.addEventListener("input", () => {
        checkboxFilter();
    })

    priceAmntBelow.addEventListener("input", () => {
        checkboxFilter();
    })

    sortProducts.addEventListener("change", () => {
        sorting();
    })

    closeAboutbtn.addEventListener("click", () => {
        about.close();
    })

    const saveCart = () => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
        updateCartnum();
    }

    // this is more so for the homepage

    // you can click buttons on the front to immediately select a category and search for it

    // use product data to create the homepage categories, uses same logic as browse categories

    // reset 
    const homepageCategories = (data) => {
        const homepageCat = document.querySelector("#shopbycategory");
        const categoriesAdded = [];

        for (let p of data.products) {
            if (!categoriesAdded.includes(p.category)) {
                categoriesAdded.push(p.category);

                const categoryButton = document.createElement("button");
                categoryButton.textContent = p.category;

                categoryButton.addEventListener("click", () => {
                    for (let c of categories.querySelectorAll("input")) {
                        if (c.value == p.category) {
                            c.checked = true;
                        } else {
                            c.checked = false;
                        }
                    }

                    // if you select on browse, go back to homepage and then go back to browse, they will still be selected so we need to clear

                    search.value = ""; // clears search
                    for (let r of ratingFilter) { // clears ratings
                        r.checked = false;
                    }
                    priceAmntOver.value = ""; // clears prices, b
                    priceAmntBelow.value = "";

                    checkboxFilter();
                    showDiffView(browse);
                })

                homepageCat.appendChild(categoryButton);
            }
        }
    }

    // filter function

    // creates a selected array for categories

    // counts foundproducts so it can display no products found if it equals zero


    const checkboxFilter = () => {
        const selected = [];
        let foundProducts = 0;
        const searchWord = search.value.toLowerCase();

        const selectedRatings = [];

        for (let r of ratingFilter) {
            if (r.checked) {
                selectedRatings.push(Number(r.value));
            }
        }

        const selectedPriceOver = Number(priceAmntOver.value);
        const selectedPriceBelow = Number(priceAmntBelow.value);

        for (let c of categories.querySelectorAll("input")) {
            if (c.checked) {
                selected.push(c.value);
            }
        }

        for (let p of products.querySelectorAll(".product-container")) {
            const pTitle = p.querySelector("h3").textContent.toLowerCase();

            // actual filtering, so

            /// check if a product matches all the filters

            // if the selected array is empty (no categories selected) show all products
            // but if its not, show the selected categorey

            // check if the title of a product contains search word

            // if there are no ratings selected show all products
            // if not, check if a products rating matches a selected rating (rounded for simplicity)

            // check if a products price is within the bounds of product prices inputted ( if they were inputted)
            if (
                (selected.length == 0 || selected.includes(p.dataset.category)) &&
                pTitle.includes(searchWord) &&
                (selectedRatings.length === 0 ||
                    selectedRatings.includes(Math.round(Number(p.dataset.rating)))) &&
                (priceAmntOver.value === "" || Number(p.dataset.price) > selectedPriceOver) &&
                (priceAmntBelow.value === "" || Number(p.dataset.price) < selectedPriceBelow)
            ) {
                p.style.display = "block";
                foundProducts++;
            }
            else {
                p.style.display = "none";
            }
        }

        if (foundProducts == 0) {
            noresults.style.display = "block";
        }
        else {
            noresults.style.display = "none";
        }
    }

    // reset everything

    clearFilters.addEventListener("click", () => {
        search.value = "";
        ratingFilter.value = "0";
        priceAmntOver.value = "";
        priceAmntBelow.value = "";

        for (let r of ratingFilter) {
            r.checked = false;
        }

        for (let c of categories.querySelectorAll("input")) {
            c.checked = false;
        }

        checkboxFilter();
    })

    const updateCartnum = () => {
        let total = 0;

        for (let c of cartItems) {
            total += c.quantity;
        }

        cartnum.textContent = total;
    }

    // based on assignment instructions

    const calculateShippingCost = (total) => {
        let shippingCost = 0;
        if (total > 500) {
            return 0;
        }
        if (shippingType.value == "standard") {
            if (shippingDestination.value == "canada") {
                shippingCost = 10;
            }
            else if (shippingDestination.value == "united-states") {
                shippingCost = 15;
            }
            else if (shippingDestination.value == "international") {
                shippingCost = 20;
            }
        }
        else if (shippingType.value == "express") {
            if (shippingDestination.value == "canada" || shippingDestination.value == "united-states") {
                shippingCost = 25;
            }
            else if (shippingDestination.value == "international") {
                shippingCost = 30;
            }

        }
        else if (shippingType.value == "priority") {
            if (shippingDestination.value == "canada") {
                shippingCost = 35;
            }
            else if (shippingDestination.value == "united-states" || shippingDestination.value == "international") {
                shippingCost = 50;
            }
        }
        return shippingCost;
    }

    const calculateTax = (total) => {
        let tax = 0
        if (shippingDestination.value == "canada") {
            tax = total * 0.05;
        }
        return tax;
    }

    // get all the product cards, store them in array
    // make two DOM selections for name, price, and category to do sorting logic BASED on what the user selected, ascending or descending

    // then move all the cards into the sorted way

    const sorting = () => {
        const productCards = [];

        for (let p of products.querySelectorAll(".product-container")) {
            productCards.push(p);
        }

        productCards.sort((a, b) => {
            const name1 = a.querySelector("h3").textContent.toLowerCase();
            const name2 = b.querySelector("h3").textContent.toLowerCase();

            const price1 = Number(a.dataset.price);
            const price2 = Number(b.dataset.price);

            const category1 = a.dataset.category.toLowerCase();
            const category2 = b.dataset.category.toLowerCase();

            if (sortProducts.value == "name-asc") {
                if (name1 < name2) {
                    return -1;
                }
                else if (name1 > name2) {
                    return 1;
                }
                else {
                    return 0;
                }
            }
            else if (sortProducts.value == "name-desc") {
                if (name1 > name2) {
                    return -1;
                }
                else if (name1 < name2) {
                    return 1;
                }
                else {
                    return 0;
                }
            }
            else if (sortProducts.value == "price") {
                return price1 - price2;
            }
            else if (sortProducts.value == "category") {
                if (category1 < category2) {
                    return -1;
                }
                else if (category1 > category2) {
                    return 1;
                }
                else {
                    return 0;
                }
            }

            return 0;
        })

        for (let p of productCards) {
            products.appendChild(p);
        }
    }

    // function creating the cart view  and calculate the checkout total

    const createCartView = () => {
        let total = 0;
        let shippingCost = 0;
        let tax = 0;
        let finalCheckoutTotal = 0;
        cartItemsView.innerHTML = "";
        if (cartItems.length === 0) {
            cartItemsView.textContent = "Your cart is empty!";
            shippingType.disabled = true;
            shippingDestination.disabled = true;
            checkoutbtn.disabled = true;
        }
        else {
            shippingType.disabled = false;
            shippingDestination.disabled = false;
            checkoutbtn.disabled = false;
            for (let c of cartItems) {
                const cartItemsDiv = document.createElement("div");
                const cartItemsHeader = document.createElement("h3");
                const cartItemsPrice = document.createElement("p");
                const cartItemsQuantity = document.createElement("p");
                const cartItemsSubtotal = document.createElement("p");
                const removebtn = document.createElement("button");
                removebtn.textContent = "Remove item";
                cartItemsPrice.textContent = (`Price: $${c.product.price}`);
                cartItemsQuantity.textContent = (`Quantity: ${c.quantity}`)
                cartItemsHeader.textContent = c.product.title;
                cartItemsSubtotal.textContent = (`Item total: $${(c.product.price * c.quantity).toFixed(2)}`);
                total += c.product.price * c.quantity;
                removebtn.addEventListener("click", () => {
                    let itemIndex = cartItems.indexOf(c);
                    cartItems.splice(itemIndex, 1);
                    saveCart();
                    createCartView();
                })
                const itemImageCart = document.createElement("img");
                itemImageCart.src = c.product.thumbnail;

                cartItemsDiv.appendChild(itemImageCart);
                cartItemsDiv.appendChild(cartItemsHeader);
                cartItemsDiv.appendChild(cartItemsPrice);
                cartItemsDiv.appendChild(cartItemsQuantity);
                cartItemsDiv.appendChild(cartItemsSubtotal);
                cartItemsDiv.appendChild(removebtn);
                cartItemsView.appendChild(cartItemsDiv);
            }
            shippingCost = calculateShippingCost(total);
            tax = calculateTax(total);
            finalCheckoutTotal = total + shippingCost + tax;

            const plusShipping = document.createElement("p");
            const plusTax = document.createElement("p");
            const cartTotalH3 = document.createElement("h3");
            const plusFinalCheckoutTotal = document.createElement("p");

            plusShipping.textContent = `Shipping: $${shippingCost.toFixed(2)}`
            plusTax.textContent = (`Tax: $${tax.toFixed(2)}`);
            plusFinalCheckoutTotal.textContent = (`Final total: $${finalCheckoutTotal.toFixed(2)}`);
            cartTotalH3.textContent = (`Subtotal: $${total.toFixed(2)}`)
            cartItemsView.appendChild(cartTotalH3);
            cartItemsView.appendChild(plusTax);
            cartItemsView.appendChild(plusShipping);
            cartItemsView.appendChild(plusFinalCheckoutTotal);
        }
    }

    const savedProducts = localStorage.getItem("products");


    // check if the products are saved (so, already in localstroage)
    if (savedProducts != null) {
        showProducts(JSON.parse(savedProducts));
    }
    else {
        // else, get the products if theyre not saved and put them in localstorage
        fetch("https://dummyjson.com/products?limit=100")
            .then(response => response.json())
            .then(data => {
                localStorage.setItem("products", JSON.stringify(data));
                showProducts(data);
            });
    }

    updateCartnum();
})

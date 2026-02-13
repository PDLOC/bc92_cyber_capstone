import Api from "./../src/api.js";

const api = new Api();

let carts = [];


const getListProduct = () => {
    const promise = api.fetchProducts();
    promise.then((result) => {
        renderUI(result.data);
    }).catch(error => {
        console.log(error);
    })
}

getListProduct();

const renderUI = (data) => {
    let content = "";
    data.forEach(product => {
        content += /*html*/`
                <div class="col-12 col-md-6 col-lg-4">
                    <div class="card cardPhone">
                        <img src="${product.img}" class="card-img-top" alt="...">
                        <div class="card-body">
                            <div class="d-flex justify-content-between">
                                <div>
                                    <h3 class="cardPhone__title">${product.name}</h3>
                                    <p class="cardPhone__text">Accessories</p>
                                </div>
                                <div>
                                    <h3 class="cardPhone__title">${product.price}</h3>
                                </div>
                            </div>
                            <div class="d-flex justify-content-between">
                                <div class="cardPhone__rating">
                                    <i class="fa fa-star"></i>
                                    <i class="fa fa-star"></i>
                                    <i class="fa fa-star"></i>
                                    <i class="fa fa-star"></i>
                                    <i class="fa fa-star"></i>
                                </div>
                                <div>
                                    <button class="btnPhone-shadow" onclick="addToCart('${product.id}','${product.name}','${product.price}','${product.img}')"><i class="fa fa-shopping-cart"></i> Buy Now</button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
        `
    });
    document.getElementById("products").innerHTML = content;
}

const addToCart = (id, name, price, img) => {
    const productAddToCart = {
        id: id,
        name: name,
        price: price,
        img: img,
        quantity: 1,
    };
    const index = carts.findIndex(item => item.id === id)

    if (index !== -1) {
        carts[index].quantity += 1;

    } else {
        carts.push(productAddToCart);
    }

    localStorage.setItem("carts", JSON.stringify(carts));

    getListCarts();
}

window.addToCart = addToCart;

const getListCarts = () => {
    const data = localStorage.getItem("carts");
    let qty = 0;
    if (data) {
        carts = JSON.parse(data);
        carts.forEach(product => {
            qty += product.quantity;
        })
    }
    document.getElementById("listCart").innerText = qty + `+`;
};
getListCarts();


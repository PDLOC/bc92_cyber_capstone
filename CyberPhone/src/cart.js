
let carts = [];
const getCarts = () => {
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

getCarts();


const renderCart = () => {
    let content = "";

    carts.forEach(product => {
        content += /*html*/`
                        <div class="cart-left">
                            <img src="${product.img}" width="20%" alt="">
                            <p class="title">${product.name}</p>
                            <div class="qty-group">
                                <button type="button" onclick="handleQty('${product.id}', false)"><i class="fas fa-minus-circle minus"></i></button>
                                <span class="qty" id="qty">${product.quantity}</span>
                                <button type="button" onclick="handleQty('${product.id}', true)"><i class="fas fa-plus-circle plus"></i></button>
                            </div>
                            <div class="cart-price">${product.price}</div>
                        </div>
        `
    })
    document.getElementById("listCarts").innerHTML = content;
}

renderCart();

const handleQty = (id, status) => {
    const updateCarts = [...carts];
    const index = updateCarts.findIndex(item => item.id === id);
    if (index !== -1) {
        if (status === true) {
            updateCarts[index].quantity += 1;
        } else {
            if (updateCarts[index].quantity > 1) {
                updateCarts[index].quantity -= 1;
            } else {
                updateCarts.splice(index, 1);
            }
        }
        carts = updateCarts;
    }

    localStorageCarts();
    renderCart();
    getCarts();
    getTotal();

}
window.handleQty = handleQty;


const localStorageCarts = () => {
    localStorage.setItem("carts", JSON.stringify(carts));
    renderCart();
}

const getTotal = () => {
    let total = 0;
    carts.forEach(product => {
        total += product.price * product.quantity;
    })
    document.getElementById("total").innerText = total.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
}
getTotal();


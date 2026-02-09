import Api from "./../services/api.js";
import Product from "./../models/product.js";
import ProductManager from "../models/productManager.js";
import Validation from "../models/validation.js";
const api = new Api();

const productManager = new ProductManager();
const validation = new Validation();

const renderUI = (data) => {
    let content = "";
    data.forEach((product, index) => {
        content += /*html*/`
            <tr>
                <td>${index + 1}</td>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td>${product.screen}</td>
                <td>${product.backCamera}</td>
                <td>${product.frontCamera}</td>
                <td><img src="${product.img}" alt=""></td>
                <td>${product.desc}</td>
                <td>${product.type}</td>
                <td>
                    <button class="btn btn-info" data-toggle="modal" data-target="#myModal" onclick="handleEditProduct(${product.id})">Edit</button>
                    <button class="btn btn-danger" onclick="handleDeleteProduct(${product.id});">Delete</button>
                </td>
            </tr>
        `
    });
    document.getElementById("tblDanhSachSP").innerHTML = content;
}


const getListProducts = () => {

    const promise = api.fetchProductsApi();
    promise
        .then((result) => {
            renderUI(result.data);
            setLocalStorage(result.data);
        })
        .catch((error) => {
            console.log(error);
        });
}
getListProducts();


const handleDeleteProduct = (id) => {
    const promise = api.deleteProductByIdApi(id);
    promise
        .then((rs) => {
            Swal.fire({
                title: "Xóa thành công",
                icon: "success"
            });
            setLocalStorage(rs.data);
            getListProducts();
        })
        .catch((error) => {
            console.log(error);

        });

}

window.handleDeleteProduct = handleDeleteProduct;


document.getElementById("btnThemSP").onclick = () => {
    resetForm();
    const title = "Thêm sản phẩm";
    document.getElementsByClassName("modal-title")[0].innerHTML = title;

    const footer = /*html*/`
        <button class="btn btn-success" onclick="handleAddProduct();">Add Product</button>
    
    `;
    document.getElementsByClassName("modal-footer")[0].innerHTML = footer;
}


const handleAddProduct = () => {

    const name = document.getElementById("TenSP").value;
    const price = document.getElementById("GiaSP").value;
    const screen = document.getElementById("manHinh").value;
    const backCamera = document.getElementById("cameraSau").value;
    const frontCamera = document.getElementById("cameraTruoc").value;
    const type = () => {
        const samsung = document.getElementById("samSung");
        const iphone = document.getElementById("iPhone");
        if (samsung.checked) {
            return true;
        }
        else if (iphone.checked) {
            return false;
        }
    }

    const img = document.getElementById("HinhSP").value;
    const desc = document.getElementById("moTa").value;

    let isValid = true;

    isValid &= validation.checkEmpty(name, "tbTenSP", "*Vui lòng nhập tên sản phẩm");
    isValid &= validation.checkEmpty(price, "tbGiaSP", "*Vui lòng nhập giá sản phẩm");
    isValid &= validation.checkEmpty(screen, "tbScreen", "*Vui lòng nhập màn hình");
    isValid &= validation.checkEmpty(backCamera, "tbBackCamera", "*Vui lòng nhập camera sau");
    isValid &= validation.checkEmpty(frontCamera, "tbFrontCamera", "*Vui lòng nhập camera trước");
    isValid &= validation.checkEmpty(img, "tbHinhSP", "*Vui lòng không để trống ảnh");
    isValid &= validation.checkEmpty(desc, "tbMoTa", "*Vui lòng nhập mô tả sản phẩm");

    if (!isValid) return;

    const product = new Product("", name, price, screen, backCamera, frontCamera, img, desc, type() ? "SamSung" : "Iphone");

    const promise = api.addProductApi(product);
    promise
        .then((result) => {
            Swal.fire({
                title: "Thêm mới thành công",
                icon: "success"
            });
            setLocalStorage(result.data);
            getListProducts();
            document.getElementsByClassName("close")[0].click();
        })
        .catch((error) => {
            console.log(error);
        });


}
window.handleAddProduct = handleAddProduct;

const handleEditProduct = (id) => {
    const title = "Cập nhật sản phẩm";
    document.getElementsByClassName("modal-title")[0].innerHTML = title;

    const footer = /*html*/`
        <button class="btn btn-success" onclick="handleUpdateProduct(${id});">Update Product</button>
    `;
    document.getElementsByClassName("modal-footer")[0].innerHTML = footer;

    const promise = api.editProductByIdApi(id);
    promise
        .then((result) => {
            document.getElementById("TenSP").value = result.data.name;
            document.getElementById("GiaSP").value = result.data.price;
            document.getElementById("manHinh").value = result.data.screen;
            document.getElementById("cameraSau").value = result.data.backCamera;
            document.getElementById("cameraTruoc").value = result.data.frontCamera;
            document.getElementById("HinhSP").value = result.data.img;
            document.getElementById("moTa").value = result.data.desc;
            if (result.data.type.toLowerCase().includes("samsung")) {
                document.getElementById("samSung").checked = true;
            } else {
                document.getElementById("iPhone").checked = true;
            }
        })
        .catch((error) => {
            console.log(error);
        })

}
window.handleEditProduct = handleEditProduct;

const handleUpdateProduct = (id) => {
    const name = document.getElementById("TenSP").value;
    const price = document.getElementById("GiaSP").value;
    const screen = document.getElementById("manHinh").value;
    const backCamera = document.getElementById("cameraSau").value;
    const frontCamera = document.getElementById("cameraTruoc").value;
    const img = document.getElementById("HinhSP").value;
    const desc = document.getElementById("moTa").value;
    const type = () => {
        const samsung = document.getElementById("samSung");
        const iphone = document.getElementById("iPhone");
        if (samsung.checked) {
            return true;
        }
        else if (iphone.checked) {
            return false;
        }
    }

    let isValid = true;

    isValid &= validation.checkEmpty(name, "tbTenSP", "*Vui lòng nhập tên sản phẩm");
    isValid &= validation.checkEmpty(price, "tbGiaSP", "*Vui lòng nhập giá sản phẩm");
    isValid &= validation.checkEmpty(screen, "tbScreen", "*Vui lòng nhập màn hình");
    isValid &= validation.checkEmpty(backCamera, "tbBackCamera", "*Vui lòng nhập camera sau");
    isValid &= validation.checkEmpty(frontCamera, "tbFrontCamera", "*Vui lòng nhập camera trước");
    isValid &= validation.checkEmpty(img, "tbHinhSP", "*Vui lòng không để trống ảnh");
    isValid &= validation.checkEmpty(desc, "tbMoTa", "*Vui lòng nhập mô tả sản phẩm");

    if (!isValid) return;

    const product = new Product(id, name, price, screen, backCamera, frontCamera, img, desc, type() ? "SamSung" : "Iphone");

    const promise = api.updateProductById(product);
    promise
        .then((result) => {
            Swal.fire({
                title: "Cập nhật thành công",
                icon: "success"
            });
            setLocalStorage(result.data);
            getListProducts();
            document.getElementsByClassName("close")[0].click();

        })
        .catch((error) => {
            console.log(error);
        });



}
window.handleUpdateProduct = handleUpdateProduct;

const resetForm = () => {
    document.getElementById("TenSP").value = "";
    document.getElementById("GiaSP").value = "";
    document.getElementById("manHinh").value = "";
    document.getElementById("cameraSau").value = "";
    document.getElementById("cameraTruoc").value = "";
    document.getElementById("HinhSP").value = "";
    document.getElementById("moTa").value = "";
    document.getElementById("samSung").checked = true;
    document.getElementById("iPhone").checked = false;
    document.getElementsByClassName("sp-thongbao")[0].innerHTML = "";
    document.getElementsByClassName("sp-thongbao")[1].innerHTML = "";
    document.getElementsByClassName("sp-thongbao")[2].innerHTML = "";
    document.getElementsByClassName("sp-thongbao")[3].innerHTML = "";
    document.getElementsByClassName("sp-thongbao")[4].innerHTML = "";
    document.getElementsByClassName("sp-thongbao")[5].innerHTML = "";
    document.getElementsByClassName("sp-thongbao")[6].innerHTML = "";

}

const setLocalStorage = (data) => {
    const stringify = JSON.stringify(data);
    localStorage.setItem("products", stringify);
}

const getLocalStorage = () => {
    const data = localStorage.getItem("products");
    if (data) {
        const dataParse = JSON.parse(data);
        productManager.products = dataParse;
        renderUI(productManager.products);
    }
}
getLocalStorage();

document.getElementById("filterSP").onchange = () => {
    const value = document.getElementById("filterSP").value;
    const search = productManager.findByType(value);
    renderUI(search);

}

document.addEventListener("DOMContentLoaded", function () {
    setTimeout(showPage, 1000);
})

function showPage() {
    document.getElementById("loader").style.display = "none";
    document.getElementById("tblDanhSachSP").style.display = "table-row-group";
}


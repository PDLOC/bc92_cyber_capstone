export default class Api {
    fetchProductsApi() {
        const promise = axios({
            url: "https://6963662e2d146d9f58d35e0b.mockapi.io/Product",
            method: "GET",
        });
        return promise;
    }

    deleteProductByIdApi(id) {
        const promise = axios({
            url: `https://6963662e2d146d9f58d35e0b.mockapi.io/Product/${id}`,
            method: "DELETE"
        });
        return promise;
    }

    addProductApi(product) {
        const promise = axios({
            url: "https://6963662e2d146d9f58d35e0b.mockapi.io/Product",
            method: "POST",
            data: product,
        });
        return promise;
    }

    editProductByIdApi(id) {
        const promise = axios({
            url: `https://6963662e2d146d9f58d35e0b.mockapi.io/Product/${id}`,
            method: "GET"
        });
        return promise;
    }

    updateProductById(product) {
        const promise = axios({
            url: `https://6963662e2d146d9f58d35e0b.mockapi.io/Product/${product.id}`,
            method: "PUT",
            data: product
        });
        return promise;
    }



}


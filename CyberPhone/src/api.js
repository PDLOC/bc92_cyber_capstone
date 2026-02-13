export default class Api {
    fetchProducts() {
        const promise = axios({
            url: 'https://6963662e2d146d9f58d35e0b.mockapi.io/Product',
            method: 'GET',
        });
        return promise;
    }
}
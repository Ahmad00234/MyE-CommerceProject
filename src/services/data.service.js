import basePath from '../helpers/global';

export const dataService = {
    login,
    register,
    getAllCategory,
    getAllBrands,
    getAllProductList,
    doPayment
};

// LOGIN
async function login(username, password) {
    const requestOption = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    };

    const response = await fetch(basePath.BASE_API_PATH + 'UserMaster/Login/', requestOption);
    const res = await handleResponse(response);
    return res;
}

// REGISTER
async function register(model) {
    const requestOption = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(model)
    };

    const response = await fetch(basePath.BASE_API_PATH + 'UserMaster/Save/', requestOption);
    const res = await handleResponse(response);
    return res;
}

// GET ALL CATEGORY
async function getAllCategory() {
    const requestOption = {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    };

    const response = await fetch(basePath.BASE_API_PATH + 'Category/GetAll/', requestOption);
    const res = await handleResponse(response);
    return res;
}

// GET ALL BRANDS
async function getAllBrands() {
    const requestOption = {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    };

    const response = await fetch(basePath.BASE_API_PATH + 'BrandLogo/GetAll/', requestOption);
    const res = await handleResponse(response);
    return res;
}

// GET ALL PRODUCTS
async function getAllProductList() {
    const requestOption = {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    };

    const response = await fetch(basePath.BASE_API_PATH + 'ProductMaster/GetProductList/', requestOption);
    const res = await handleResponse(response);
    return res;
}

// DO PAYMENT (FIXED: converts numbers to strings)
async function doPayment(model) {
    // Convert all numeric fields to string
    const modelFixed = {
        ...model,
        amount: String(model.amount),
        shippingAmount: String(model.shippingAmount),
        items: model.items.map(item => ({
            ...item,
            Quantity: String(item.Quantity),
            Price: String(item.Price),
            Discount: String(item.Discount)
        }))
    };

    const requestOption = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(modelFixed)
    };

    const response = await fetch(basePath.BASE_API_PATH + 'PaymentMaster/Save/', requestOption);
    const res = await handleResponse(response);
    return res;
}

// HANDLE RESPONSE
function handleResponse(response) {
    return response.text().then(txt => {
        const data = JSON.parse(txt);
        if (!response.ok) {
            if (response.status === 401) {
                console.log(response);
            }

            const error = (data && data.message) || response.statusText;
            return Promise.reject(error);
        }
        return data;
    });
}

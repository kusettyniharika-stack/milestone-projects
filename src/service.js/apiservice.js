
import axios from "axios";

const API_URL = "http://localhost:5000/";

export const checkStatus = async () => {
    const result = await axios.get(API_URL);
    return result;
};

export const addProductToDB = (newProduct) => {
    return axios.post(API_URL + "products", newProduct);
};

export const getProducts = () => {
    return axios.get(API_URL + "products");
};


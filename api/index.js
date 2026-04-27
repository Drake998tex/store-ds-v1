import axios from "axios"

const get = (url) => new Promise((resolve, reject) => {
    setTimeout(() => {
        axios.get(url)
            .then(response => {
                console.log("data", response.data);
                resolve(response.data)
            })
            .catch(error => {
                reject(error)
            })

    }, 100 + Math.random() * 300);

})
const post = (url, userObject) => new Promise((resolve, reject) => {

    setTimeout(() => {
        axios.post(url, userObject, { withCredentials: true }) // nagłówek obsługiwany na serwerze
            .then(response => {
                console.log("data", response.data);
                resolve(response.data)
            })
            .catch(error => {
                reject(error)
            })

    }, 1000);

})

const getPromotions = () => get("http://localhost:3000/promotions")
const getPromotion = (id) => get(`http://localhost:3000/promotion/${id}`)

const getProduct = (id) => get(`http://localhost:3000/product/${id}`)

const registerUser = (userObject) => post(`http://localhost:3000/createUser`, userObject);
const loginUser = (userObject) => post(`http://localhost:3000/loginUser`, userObject);
const logoutUser = () => post(`http://localhost:3000/logoutUser`);

const getCurrentUser = () => get(`http://localhost:3000/getCurrentUser`);
const getProducts = () => get(`http://localhost:3000/products`)


export {

    getPromotions,
    //tu będą pozostałe metody
    getPromotion,
    getProduct,
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser,
    getProducts
   
   }
function createProduct(){

}
function deleteProduct(){

}
function addToCart(){

}
function buyProduct(){

}
function sendEmail(){

}
function connectDb(){

}

// user.js -->
// product.js --> createProduct, updateProduct function
// email.js --> sendEmail
// payment.js --> buyProduct
// By writing all the same type functions in separate files increase the readibillity

// how to import product.js modules...
// first export from product.js
// Methods : 
// 1. CommonJS Module
//          Load -> require(--path--)
//          Export -> module.exports = {all the functions...}
//              or, directly exports.functionName = ()=>{}
//          Call --> Product = require(...)
//                  Product.method()
//           for single thing to export we can directly do..for multiple obviousl have to give methods

// 2. ES Module
const Product = require("./product")
// why only product..it should be product.js?
Product
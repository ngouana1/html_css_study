// const brand = "Nike"
// let name = "some-name"
// console.log("name")
// console.log("output in console from app.js file")
// let totalPrice= 19;
// if (totalprice>20) {shippingCost = 0
// } else {shippingCost =5}

// if(totalprice<=20) {shippingCost=5} else{ shippingCost= 0}


// if (totalPrice<= 10) {
//     shippingCost= 5
// } else if (totalPrice<= 20) {
//     shippingCost =3
// }else{
//     shippingCost = 0
// }
// console.log(shippingCost)
// console.log("shipping cost for you is " + shippingCost)
// console.log('shipping cost for yu is ${shippingCost}')

// function calculateShippingCost(){
//     let totalPrice= 19;
//     let shippingCost;
// if (totalPrice<= 10) {
//     shippingCost= 5
// } else if (totalPrice<= 20) {
//     shippingCost =3
// }else{
//     shippingCost = 0
// }
// console.log(`shipping cost for yu is ${shippingCost}`)

// }

// calculateShippingCost()

// Other way to write a function

// let totalPrice;
// function calculateShippingCost(totalPrice){
   
//     let shippingCost;
// if (totalPrice<= 10) {
//     shippingCost= 5
// } else if (totalPrice<= 20) {
//     shippingCost =3
// }else{
//     shippingCost = 0
// }
// console.log(`shipping cost for yu is ${shippingCost}`)
// console.log(`for totlal price of ${totalPrice}`)
// }
// totalPrice = 10
// calculateShippingCost(totalPrice)



// funtion if the shippingCost change with time 

const standarShippingCost = 6;
const discountShippingCost = 4;
let totalPrice;
function calculateShippingCost(totalPrice){
   
    let shippingCost;
if (totalPrice<= 10) {
    shippingCost= standarShippingCost
} else if (totalPrice<= 20) {
    shippingCost = discountShippingCost
}else{
    shippingCost = 0
}
console.log(`shipping cost for you is ${shippingCost}`)
console.log(`for totlal price of ${totalPrice}`)
console.log(`---------------- `)
}
// user starts shopping cart
totalPrice = 10
calculateShippingCost(totalPrice)
// ready to order 
totalPrice = 19 
calculateShippingCost(totalPrice)
// add another thing to cart
totalPrice = 24
calculateShippingCost(totalPrice)










import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import '../data/cart-class.js';
// import '../data/backend-practice.js';

//we can only use await inside an async function
//async returns a promise
async function loadPage() {
  try {
    await loadProductsFetch();

    await new Promise((resolve) => {
      loadCart(() => {
        resolve();
      }); 
    });
  } catch(error) {
    console.log('Unexpected Error. Please try again later.');
  }
  
  renderOrderSummary();
  renderPaymentSummary();
}
loadPage();


//this uses promises.all to work with both promises simultaneously
/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    }); 
  })
]).then((values) => {
  console.log(values)
  renderOrderSummary();
  renderPaymentSummary();
});
*/


//this uses promises
/*
new Promise((resolve) => {
  loadProducts(() => {
    resolve('value1');
  });

}).then((value) => {
  console.log(value);

  return new Promise((resolve) => {
    loadCart(() => {
      resolve();
    }); 
  }); 

}).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
});
*/
 
//this uses callback
/*
loadProducts(() => {
  renderOrderSummary();
  renderPaymentSummary();
});
*/

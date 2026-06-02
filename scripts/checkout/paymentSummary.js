import { cart } from "../../data/cart.js";
import { products, getProduct } from "../../data/products.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import { formatCurrency } from "../utils/money.js";

export function renderPaymentSummary(){
    let productPriceCents = 0;
    let shippingPriceCents = 0;
     let totalItemsInCart = 0; // To correctly display "Items (X):"

    cart.forEach((cartItem) => {
        const product =getProduct(cartItem.productId);
        if (product) {
            productPriceCents += product.priceCents * cartItem.quantity;
            totalItemsInCart += cartItem.quantity; // Update total items
        } else {
            console.warn(`Product with ID ${cartItem.productId} not found in payment summary. Skipping.`);
            return; // Skip this item in the calculation
        }

        const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
        shippingPriceCents += deliveryOption.priceCents;

    });

    const totalBeforeTaxCents = productPriceCents+shippingPriceCents;
    const taxCents = (totalBeforeTaxCents/10);
    const totalCents = totalBeforeTaxCents + taxCents;

    const paymentSummaryHTML = `
    <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div class="js-quantity-items">Items (${totalItemsInCart}):</div>
            <div class="payment-summary-money">$${formatCurrency(productPriceCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${formatCurrency(shippingPriceCents)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalBeforeTaxCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatCurrency(totalCents)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>`

    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;

    // let cartQuantity= 0;

    // cart.forEach((cartItem) => {
    //   cartQuantity += cartItem.quantity;
    //   document.querySelector('.js-quantity-items').innerHTML=   `Items (${cartQuantity})`;
    // });
}
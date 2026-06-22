import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {

  showPopup = false;

  paymentMethod = '';
  popupPaymentMethod = '';

  upiId = '';

  cardNumber = '';
  cardName = '';
  expiry = '';
  cvv = '';

  cashbackMessage = '';

  goTop() {
    window.scrollTo(0, 0);
  }

  getLocation() {

    navigator.geolocation.getCurrentPosition(position => {

      console.log(
        position.coords.latitude,
        position.coords.longitude
      );

      alert('Location captured successfully!');

    });

  }

  placeOrder(form: NgForm) {

    if (!form.valid) {
      return;
    }

    if (this.paymentMethod === '') {

      alert('Please select a payment method');

      return;
    }

    if (this.paymentMethod === 'cod') {

      this.cashbackMessage =
        '💵 Cash On Delivery Selected\n🚴 Your coffee will arrive within 20 Minutes';

    } else {

      const rewards = [

        '😔 Better Luck Next Time',

        '🎉 ₹10 Cashback Won',

        '🎉 ₹20 Cashback Won',

        '🔥 ₹50 Cashback Won',

        '☕ Free Coffee Coupon Won'

      ];

      this.cashbackMessage =

        rewards[
          Math.floor(
            Math.random() * rewards.length
          )
        ];

    }

    this.popupPaymentMethod = this.paymentMethod;
    this.showPopup = true;

    form.resetForm();

    this.paymentMethod = '';

    setTimeout(() => {

      this.showPopup = false;

    }, 5000);

  }

}
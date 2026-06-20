import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [FormsModule,RouterModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {

  selectedCategory = 'All';
  searchText = '';

  // CART
  cart: any[] = [];
  cartCount = 0;
  showCart = false;

  menuItems = [
    {
      name: 'Espresso',
      price: 120,
      rating: 4.3,
      category: 'Coffee',
      image: 'expresso.jpg',
      description: 'Strong and rich coffee shot'
    },
    {
      name: 'Cappuccino',
      price: 180,
      rating: 4.0,
      category: 'Coffee',
      image: 'cappuccino.jpg',
      description: 'Creamy & frothy delight'
    },
    {
      name: 'Latte',
      price: 170,
      rating: 3.5,
      category: 'Coffee',
      image: 'latte.jpg',
      description: 'Smooth milk coffee'
    },
    {
      name: 'Mocha',
      price: 200,
      rating: 4.0,
      category: 'Coffee',
      image: 'mocha.jpg',
      description: 'Chocolate flavored coffee'
    },
    {
      name: 'Americano',
      price: 150,
      rating: 4.2,
      category: 'Coffee',
      image: 'americano.jpg',
      description: 'Classic black coffee'
    },
    {
      name: 'Cold Brew',
      price: 220,
      rating: 3.7,
      category: 'Cold Drinks',
      image: 'coldbrew.jpg',
      description: 'Refreshing cold coffee'
    },
    {
      name: 'Chocolate Shake',
      price: 250,
      rating: 4.5,
      category: 'Milkshakes',
      image: 'chocolate.jpg',
      description: 'Rich chocolate shake'
    },
    {
      name: 'Vanilla Shake',
      price: 230,
      rating: 4.5,
      category: 'Milkshakes',
      image: 'caramel.jpg',
      description: 'Creamy vanilla shake'
    },
    {
      name: 'Strawberry Shake',
      price: 240,
      rating: 3.3,
      category: 'Milkshakes',
      image: 'strawberry.jpg',
      description: 'Fresh strawberry delight'
    },
    {
      name: 'Mango Shake',
      price: 220,
      rating: 4.2,
      category: 'Milkshakes',
      image: 'mangoshake.jpg',
      description: 'Sweet mango shake'
    },
    {
      name: 'Brownie',
      price: 180,
      rating: 4.0,
      category: 'Desserts',
      image: 'brownie.jpg',
      description: 'Chocolate brownie'
    },
    {
      name: 'Cheesecake',
      price: 280,
      rating: 4.7,
      category: 'Desserts',
      image: 'cheescake.jpg',
      description: 'Creamy cheesecake'
    },
    {
      name: 'Lemon Soda',
      price: 90,
      rating: 4.0,
      category: 'Cold Drinks',
      image: 'lemonsoda.jpg',
      description: 'Refreshing soda'
    },
    {
      name: 'Iced Tea',
      price: 120,
      rating: 4.1,
      category: 'Cold Drinks',
      image: 'icedtea.jpg',
      description: 'Chilled tea'
    },
    {
      name: 'Blue Lagoon',
      price: 160,
      rating: 4.1,
      category: 'Cold Drinks',
      image: 'bluelagoon.jpg',
      description: 'Cool mocktail'
    },
    {
      name: 'Tiramisu',
      price: 480,
      rating: 4.9,
      category: 'Desserts',
      image: 'tiramisu.jpg',
      description: 'Creamy Tiramisu'
    }
  ];

  get filteredItems() {
    return this.menuItems.filter(item => {

      const categoryMatch =
        this.selectedCategory === 'All' ||
        item.category === this.selectedCategory;

      const search = this.searchText.toLowerCase();

      const searchMatch =
        item.name.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search);

      return categoryMatch && searchMatch;
    });
  }


  filterCategory(category: string) {
    this.selectedCategory = category;
  }

  // ADD TO CART
  addToCart(item: any) {

    const existingItem = this.cart.find(
      i => i.name === item.name
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cart.push({
        ...item,
        quantity: 1
      });
    }

    this.updateCartUI();

    const cartBtn = document.querySelector('.cart-float-btn');

if(cartBtn){

  cartBtn.classList.remove('animate');

  setTimeout(() => {
    cartBtn.classList.add('animate');
  }, 10);

}
  }

  // REMOVE FROM CART
  removeFromCart(item: any) {

    const existingItem = this.cart.find(
      i => i.name === item.name
    );

    if (existingItem) {

      if (existingItem.quantity > 1) {
        existingItem.quantity--;
      } else {

        this.cart = this.cart.filter(
          i => i.name !== item.name
        );
      }
    }

    this.updateCartUI();
  }

  // UPDATE CART COUNT
  updateCartUI() {

    this.cartCount = this.cart.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  // GET ITEM QUANTITY
  getQuantity(name: string): number {

    const item = this.cart.find(
      i => i.name === name
    );

    return item ? item.quantity : 0;
  }

  // TOTAL PRICE
  getTotal(): number {

    return this.cart.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );
  }


  toggleCart() {
    this.showCart = !this.showCart;
  }


  couponCode = '';
discount = 0;

applyCoupon() {

  const code =
    this.couponCode.trim().toUpperCase();

  if (code === 'COFFEE10') {

    this.discount = 10;

  }

  else if (code === 'SIP20') {

    this.discount = 20;

  }

  else if (code === 'WELCOME50') {

    this.discount = 50;

  }

  else {

    alert('Invalid Coupon Code');

    this.discount = 0;

  }

}

}
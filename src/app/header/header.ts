import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink,FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  goTop() {
  window.scrollTo(0, 0);
}


 constructor(private router: Router){}

  searchText = '';

  suggestions = [

  // Coffee
  { name: 'Espresso', route: '/menu' },
  { name: 'Cappuccino', route: '/menu' },
  { name: 'Latte', route: '/menu' },
  { name: 'Mocha', route: '/menu' },
  { name: 'Americano', route: '/menu' },

  // Milkshakes
  { name: 'Chocolate Shake', route: '/menu' },
  { name: 'Vanilla Shake', route: '/menu' },
  { name: 'Strawberry Shake', route: '/menu' },
  { name: 'Mango Shake', route: '/menu' },

  // Cold Drinks
  { name: 'Cold Brew', route: '/menu' },
  { name: 'Lemon Soda', route: '/menu' },
  { name: 'Iced Tea', route: '/menu' },
  { name: 'Blue Lagoon', route: '/menu' },

  // Desserts
  { name: 'Brownie', route: '/menu' },
  { name: 'Cheesecake', route: '/menu' },
  { name: 'Tiramisu', route: '/menu' },

  // Pages
  { name: 'Home', route: '/' },
  { name: 'Menu', route: '/menu' },
  { name: 'About Us', route: '/' },
  { name: 'Services', route: '/' },
  { name: 'Our Team', route: '/' },
  { name: 'Customer Reviews', route: '/'},
  { name: 'Blog', route: '/blog' },
  { name: 'Media Gallery', route: '/media' },
  { name: 'Contact Us', route: '/contact' },

  // Blog Topics
  { name: 'Perfect Espresso Guide', route: '/blog' },
  { name: 'Coffee Brewing Tips', route: '/blog' },
  { name: 'Benefits of Coffee', route: '/blog' },
  { name: 'Summer Coffee Recipes', route: '/blog' },

  // Categories
  { name: 'Coffee', route: '/menu' },
  { name: 'Milkshakes', route: '/menu' },
  { name: 'Cold Drinks', route: '/menu' },
  { name: 'Desserts', route: '/menu' }

];

  filteredSuggestions: any[] = [];

  onSearch(){

    if(this.searchText.trim() === ''){
      this.filteredSuggestions = [];
      return;
    }

    this.filteredSuggestions =
      this.suggestions.filter(item =>
        item.name.toLowerCase()
        .includes(this.searchText.toLowerCase())
      );
  }

  selectSuggestion(item: any){

    this.searchText = '';
    this.filteredSuggestions = [];

   if(item.fragment){

    this.router.navigate(
      [item.route],
      {
        fragment: item.fragment
      }
    );

  } else {

    this.router.navigate([item.route]);

  }}

}

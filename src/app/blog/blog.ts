import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class Blog {

  showCreatePopup = false;
  showSuccessPopup = false;

  blogs = [
    {
      title: 'Perfect Espresso Guide',
      author: 'Sip & Chill',
      image: 'coffee3.jpg',
      content: 'Learn how to make the perfect espresso with rich aroma and bold flavor.'
    },
    {
      title: 'Top 5 Summer Cold Coffees',
      author: 'Coffee Expert',
      image: 'gallery5.jpg',
      content: 'Refreshing cold coffee recipes that are perfect for hot summer days.'
    },
    {
      title: 'Benefits of Drinking Coffee',
      author: 'Coffee Lover',
      image: 'latte.jpg',
      content: 'Coffee boosts energy, improves focus and contains healthy antioxidants.'
    }
  ];

  openCreatePopup(){
    this.showCreatePopup = true;
  }

  closeCreatePopup(){
    this.showCreatePopup = false;
  }

  createPost(form: NgForm){

    if(form.valid){

      this.blogs.unshift({
        title: form.value.title,
        author: form.value.author,
        image: form.value.image,
        content: form.value.content
      });

      this.showCreatePopup = false;
      this.showSuccessPopup = true;

      form.reset();
    }
  }

  closeSuccessPopup(){
    this.showSuccessPopup = false;
  }
}
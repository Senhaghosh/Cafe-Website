import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  showSuccessPopup = false;

  sendMessage(form: NgForm){

    if(form.valid){

      console.log(form.value);

      this.showSuccessPopup = true;

      form.reset();
    }
  }

  closePopup(){
    this.showSuccessPopup = false;
  }
}
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth } from '../services/auth';
import { AfterViewInit, ElementRef, ViewChild } from '@angular/core';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit,AfterViewInit {

  showSuccessPopup = false;

  showLoginPopup = false;

  constructor(
  private auth: Auth,
  private cdr: ChangeDetectorRef
) {}

ngOnInit() {

  if (!this.auth.isLoggedIn) {

    setTimeout(() => {

      this.showLoginPopup = true;

      this.cdr.detectChanges();

    }, 5000);

  }

}
  
  submitReview(form: NgForm) {

    if (form.valid) {

      console.log(form.value);

      this.showSuccessPopup = true;

      form.reset();
    }
  }

  closePopup() {
    this.showSuccessPopup = false;
  }

  goTop() {
    window.scrollTo(0, 0);
  }


  @ViewChild('videoPlayer')
  video!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit(): void {
    const video = this.video.nativeElement;
    video.muted = true;

    video.play().catch(err => {
      console.log('Autoplay blocked:', err);
    });

}}

// export class Home implements AfterViewInit {

//   @ViewChild('videoPlayer')
//   video!: ElementRef<HTMLVideoElement>;

//   ngAfterViewInit(): void {
//     const video = this.video.nativeElement;
//     video.muted = true;

//     video.play().catch(err => {
//       console.log('Autoplay blocked:', err);
//     });
//   }
// }

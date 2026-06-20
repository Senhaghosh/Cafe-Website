import { Routes } from '@angular/router';
import { Menu } from './menu/menu';
import { Home } from './home/home';
import { Checkout } from './checkout/checkout';
import { Media } from './media/media';
import { Contact } from './contact/contact';
import { Blog } from './blog/blog';
import { Errorpage } from './errorpage/errorpage';
import { Login } from './login/login';
import { Register } from './register/register';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'menu', component: Menu, canActivate:[authGuard] },
    { path: 'checkout', component: Checkout, canActivate:[authGuard] },
    { path: 'media', component: Media, canActivate:[authGuard]},
    { path: 'contact', component: Contact, canActivate:[authGuard] },
    { path:'blog', component: Blog, canActivate:[authGuard]},
    { path:'login', component: Login},
    { path:'register',component: Register},
    {
  path: '**',
  loadComponent: () =>
    import('./errorpage/errorpage')
      .then(m => m.Errorpage)
}
];

import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { CourseList } from './features/courses/course-list/course-list';
import { CourseDetails } from './features/courses/course-details/course-details';
import { About } from './features/about/about';
import { Contact } from './features/contact/contact';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Wishlist } from './features/wishlist/wishlist';
import { Cart } from './features/cart/cart';
import { Checkout } from './features/checkout/checkout';
import { Dashboard } from './features/dashboard/dashboard';
import { Categories } from './features/categories/categories';
import { Instructors } from './features/instructors/instructors';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'courses', component: CourseList },

  { path: 'course/:id', component: CourseDetails },

  { path: 'categories', component: Categories },

  { path: 'wishlist', component: Wishlist },

  { path: 'cart', component: Cart },

  { path: 'checkout', component: Checkout },

  { path: 'dashboard', component: Dashboard },

  { path: 'about', component: About },

  { path: 'contact', component: Contact },

  { path: 'login', component: Login },

  { path: 'register', component: Register },

  {
  path: 'instructors',component: Instructors},

  // Always keep this at the end
  { path: '**', redirectTo: '' }

];
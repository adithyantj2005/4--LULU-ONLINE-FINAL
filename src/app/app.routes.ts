import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { Products } from './products/products';
import { P1 } from './p1/p1';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'products', component: Products },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'spec/:id', component: P1 }
];

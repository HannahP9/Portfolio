import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact'; 

export const routes: Routes = [
    { path: '', component: Home }, // Home component for the root URL
    { path: 'home', component: Home }, // Add this route for the /home path
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
];

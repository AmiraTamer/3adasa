import { BlogDetails } from './blog-details/blog-details';
import { About } from './about/about';
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Blog } from './blog/blog';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
    { path: "", redirectTo: 'home', pathMatch: 'full' },
    { path: "home", component: Home, pathMatch: 'full' },
    { path: "blog", component: Blog, pathMatch: 'full' },
    { path: "about", component: About, pathMatch: 'full' },
    { path: "blog/:id", component: BlogDetails, pathMatch: 'full' },

     {path:"**", component:NotFound, title:"Not Found Page "}
];

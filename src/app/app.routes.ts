import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Aboutus } from './aboutus/aboutus';
import { Contactus } from './contactus/contactus';
import { Product } from './product/product';

export const routes: Routes = [
    {
        path:'',component:Home
    },
    {
        path:'about',component:Aboutus
    },
    {
        path:'contact',component:Contactus
    },
    {
        path:'product',component:Product
    }
     

];

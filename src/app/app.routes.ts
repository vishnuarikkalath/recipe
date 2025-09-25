import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Register } from './register/register';
import { Pnf } from './pnf/pnf';
import { Recipies } from './recipies/recipies';
import { Profile } from './profile/profile';
import { SavedRecipies } from './saved-recipies/saved-recipies';
import { ViewRecipies } from './view-recipies/view-recipies';
import { authGuard } from './guards/auth-guard';


export const routes: Routes = [
    {path:'admin',canActivate:[authGuard],loadChildren:()=>import('./admin/admin-module').then(m=>m.AdminModule)},
    {path:"",component:Home ,title:"Home"},
    {path:"about",component:About ,title:"About"},
    {path:"contact",component:Contact ,title:"Contact"},
    {path:"login",component:Login ,title:"Login"},
    {path:"register",component:Register ,title:"Register"},
    {path:"recipies",canActivate:[authGuard],component:Recipies,title:"Recipies"},
    {path:"profile",canActivate:[authGuard],component:Profile,title:"Profile"},
    {path:"savedrecipies",canActivate:[authGuard],component:SavedRecipies,title:"recipie-collection"},
    {path:"view/recipe/:id",component:ViewRecipies,title:"recipie-details"},

    

    
    {path:"**",component:Pnf,title:"Page-not-found"} 
     

];

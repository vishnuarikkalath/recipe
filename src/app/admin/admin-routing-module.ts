import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { DownloadList } from './download-list/download-list';
import { RecipeList } from './recipe-list/recipe-list';
import { UserList } from './user-list/user-list';
import { FeedbackList } from './feedback-list/feedback-list';
import { EditRecipe } from './edit-recipe/edit-recipe';

const routes: Routes = [

  {
    path:"",component:Dashboard,title:"Admin Dashboard"
  },
    {
    path:"download-list",component:DownloadList,title:"DownloadList"
  },
   {
    path:"recipe-list",component:RecipeList,title:"RecipeList"
  },
   {
    path:"user-list",component:UserList,title:"UserList"
  },
   {
    path:"feedback-list",component:FeedbackList,title:"FeedbackList"
  },
   {
    path:"add-recipe/:id",component:EditRecipe,title:"Add Recipe"
  },
   {
    path:"edit-recipe/:id",component:EditRecipe,title:"Update Recipe"
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }

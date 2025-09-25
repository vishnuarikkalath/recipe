import { NgModule, } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { DownloadList } from './download-list/download-list';
import { UserList } from './user-list/user-list';
import { FeedbackList } from './feedback-list/feedback-list';
import { RecipeList } from './recipe-list/recipe-list';
import { EditRecipe } from './edit-recipe/edit-recipe';
import { Sidebar } from './sidebar/sidebar';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from '../pipes/search-pipe';
import {MatCardModule} from '@angular/material/card';
import {MatNativeDateModule} from '@angular/material/core';
import { MatDatepicker, MatCalendar } from '@angular/material/datepicker';

@NgModule({
  declarations: [
    Dashboard,
    DownloadList,
    UserList,
    FeedbackList,
    RecipeList,
    EditRecipe,
    Sidebar
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    FormsModule,
    SearchPipe,
    MatCardModule,
    MatDatepicker,
    MatNativeDateModule,
    MatCalendar,
   

],


})
export class AdminModule { }

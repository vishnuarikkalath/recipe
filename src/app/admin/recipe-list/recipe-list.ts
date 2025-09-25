import { Component, Input } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-recipe-list',
  standalone: false,
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css'
})
export class RecipeList {
  
  recipeList:any=[]
  searchRecipe:string=""


  constructor(private api:Api){}

  ngOnInit(){
    this.getAllRecipe()
  }

  getAllRecipe(){

    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.recipeList=res
      console.log(this.recipeList);
      
    })
  }

  deleteRecipe(recipeId:string){

    this.api.deleteRecipeAPI(recipeId).subscribe((res:any)=>{
      this.getAllRecipe()
    })

  }

}

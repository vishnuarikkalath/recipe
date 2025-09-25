import { Component } from '@angular/core';
import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import { Api } from '../services/api';
import { SearchPipe } from '../pipes/search-pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipies',
  imports: [Header, Footer,SearchPipe,FormsModule,NgxPaginationModule],
  templateUrl: './recipies.html',
  styleUrl: './recipies.css'
})
export class Recipies {

  allRecipes:any=[]
  cusineArray:any=[]
  mealArray:any=[]
  dummyAllRecipes:any=[]
  searchKey:string=""
  p:number=1


  constructor(private api:Api , private router:Router){}
  ngOnInit(){
    this.getRecipies()
  }

  getRecipies(){

    this.api.getAllRecipeAPI().subscribe((res:any)=>{

      console.log(res);

      this.allRecipes=res
      this.dummyAllRecipes=res

      this.allRecipes.forEach((recipe:any)=>{
        

        !this.cusineArray.includes(recipe.cuisine) &&this.cusineArray.push(recipe.cuisine)
      })
      console.log(this.cusineArray);

      this.allRecipes.map((recipe:any)=>recipe.mealType).flat(Infinity).forEach((meal:any)=>!this.mealArray.includes(meal)&&
      this.mealArray.push(meal))

    console.log(this.mealArray);
    
      
     
    })
  }

  viewRecipie(recipeId:string){
    if(sessionStorage.getItem('token')){

      this.router.navigateByUrl(`view/recipe/${recipeId}`)

    }
  }

  filterRecipe(key:string,value:string){
    this.allRecipes=this.dummyAllRecipes.filter((res:any)=>res[key].includes(value))
  }

}

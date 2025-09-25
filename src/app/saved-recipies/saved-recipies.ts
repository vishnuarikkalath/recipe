import { Component } from '@angular/core';
import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import { Api } from '../services/api';
import { RouterLink } from '@angular/router';
RouterLink

@Component({
  selector: 'app-saved-recipies',
  imports: [Header, Footer, RouterLink],
  templateUrl: './saved-recipies.html',
  styleUrl: './saved-recipies.css'
})
export class SavedRecipies {

  savedRecipe:any=[]

  constructor(private api:Api){}
  ngOnInit(){
    this.saveRecipe()
  }

  saveRecipe(){

    this.api.getSaveRecipeAPI().subscribe((res:any)=>{
      console.log(res);
      this.savedRecipe=res 
      
    })
  }

  removeRecipe(id:string){

    this.api.removeRecipeAPI(id).subscribe((res:any)=>{
      this.saveRecipe()
    })
  }

}

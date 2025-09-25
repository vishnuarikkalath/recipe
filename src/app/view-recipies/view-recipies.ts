import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Action } from 'rxjs/internal/scheduler/Action';
import { Api } from '../services/api';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; 

@Component({
  selector: 'app-view-recipies',
  imports: [Header,Footer,RouterLink],
  templateUrl: './view-recipies.html',
  styleUrl: './view-recipies.css'
})
export class ViewRecipies {
  recipeId:string=""
  recipe:any={}
  relatedRecipe:any=[]

  constructor(private route:ActivatedRoute ,private api:Api){}

  ngOnInit(){
    this.route.params.subscribe((res:any)=>{
      console.log(res);
      this.recipeId=res.id
      this.getRecipeDetails(this.recipeId)
      
    })
   
  }
  getRecipeDetails(recipeId:string){
    this.api.getRecipeAPI(recipeId).subscribe((res:any)=>{
      console.log(res);
      this.recipe=res
      this.getRelatedRecipe(res.cuisine)
      
    })
  }
  getRelatedRecipe(cuisine:string){
    this.api.getRelatedRecipeAPI(cuisine).subscribe((res:any)=>{

      if(res.length>1){
      this.relatedRecipe=res.filter((rec:any)=>rec.name!=this.recipe.name)
      }
      else{
        this.relatedRecipe=[]
      }
      console.log(this.relatedRecipe);
      
    })
  }
  
  saveRecipe(){

    this.api.saveRecipeAPI(this.recipeId,this.recipe).subscribe({
      next:(res:any)=>{
        alert("recipe add to your collection")
      },
      error:(reasn:any)=>{
        alert(reasn.error)
      }
    })
  }

  downloadRecipe(){
    this.api.downloadRecipeAPI(this.recipeId,this.recipe).subscribe((res:any)=>{
      this.generatePDF()
      this.api.getChartData()
    })
  }

  generatePDF(){
    const pdf = new jsPDF()
    pdf.setFontSize(16)
    pdf.setTextColor("red")
    pdf.text(this.recipe.name,10,10)
    pdf.setFontSize(12)
    pdf.setTextColor("black")
    pdf.text(`cuisine:${this.recipe.cuisine}`,10,20)
    pdf.text(`servings:${this.recipe.servings}`,10,25)
    pdf.text(`Mode of Cooking:${this.recipe.difficulty}`,10,30)
    pdf.text(`Total Prepartion Time:${this.recipe.prepTimeMinutes}`,10,35)
    pdf.text(`Total Cooking Time:${this.recipe.cookTimeMinutes}`,10,40)
    pdf.text(`Total Calories Per Serving:${this.recipe.caloriesPerServing}`,10,45)

    let head=[['Ingreadients Needed','Cooking Instructions']]
    let body=[]
    body.push([this.recipe.ingredients,this.recipe.instructions])
    autoTable(pdf,{head,body,startY:50})
    pdf.output('dataurlnewwindow')
    pdf.save("download-recipe.pdf")


  }

}

import { Component, Input } from '@angular/core';
import { Api } from '../../services/api';
import { RecipeModel } from '../model/recipeModel';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-recipe',
  standalone: false,
  templateUrl: './edit-recipe.html',
  styleUrl: './edit-recipe.css'
})
export class EditRecipe {
  @Input() id!:string
  recipeDetails:RecipeModel={}
  cusineArray:any=[]
  mealArray:any=[]
  ingredients:any=[]
  instruction:any=[]
  mealTypeArray:any=[]
  constructor(private api:Api,private router:Router){}

  ngOnInit(){
    this.getRecipies()
  }

  getRecipies(){

    this.api.getAllRecipeAPI().subscribe((res:any)=>{

      console.log(res);
      if(this.id){

        this.recipeDetails=res.find((item:any)=>item._id==this.id)
        this.ingredients=this.recipeDetails.ingredients
        this.instruction=this.recipeDetails.instructions
        this.mealTypeArray=this.recipeDetails.mealType
      }

      

      res.forEach((recipe:any)=>{
        

        !this.cusineArray.includes(recipe.cuisine) &&this.cusineArray.push(recipe.cuisine)
      })
      console.log(this.cusineArray);

      res.map((recipe:any)=>recipe.mealType).flat(Infinity).forEach((meal:any)=>!this.mealArray.includes(meal)&&
      this.mealArray.push(meal))

    console.log(this.mealArray);
    
      
     
    })
  }

  addIngredientd(ingredientInput:any){
    if(ingredientInput.value){
      this.ingredients.push(ingredientInput.value)
      ingredientInput.value=""
      console.log(this.ingredients);
      
    }

  }

  removeIngredient(value:string){
 this.ingredients=this.ingredients.filter((ingr:string)=>ingr!=value)
  }

  addInstruction(instructionInput:any){
    if(instructionInput.value){
      this.instruction.push(instructionInput.value)
      instructionInput.value=""
      console.log(this.instruction);
      
    }

  }

  removeInstruction(value:string){
 this.instruction=this.instruction.filter((inst:string)=>inst!=value)
  }

  selectMealType(event:any){
    if(event.target.checked){
      !this.mealTypeArray.includes(event.target.name) && this.mealTypeArray.push(event.target.name)
    }
    else{
      this.mealTypeArray=this.mealTypeArray.filter
      ((meal:string)=>meal!=event.target.name)
    }
    console.log(this.mealTypeArray);
    
  }

  removeMealType(meal:string){
    this.mealTypeArray=this.mealTypeArray.filter((item:string)=>item!=meal)

  }

  addRecipe(){
     console.log(this.recipeDetails);
     this.recipeDetails.ingredients=this.ingredients
     this.recipeDetails.instructions=this.instruction
     this.recipeDetails.mealType=this.mealTypeArray

     const{name,ingredients,instructions,prepTimeMinutes,
      cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,
      image,mealType}=this.recipeDetails

     if(name && ingredients!.length>0 && instructions!.length>0 &&
      prepTimeMinutes , cookTimeMinutes , servings ,difficulty , cuisine ,caloriesPerServing ,
      image , mealType!.length>0
     ){
       //console.log(this.recipeDetails);
       this.api.addRecipeAPI(this.recipeDetails).subscribe({
        next:(res:any)=>{
          alert('Recipe successfully added to your collection')
          this.recipeDetails={}
          this.ingredients=[]
          this.instruction=[]
          this.mealTypeArray=[]
          this.router.navigateByUrl('/admin/recipe-list')
        },
        error:(reason:any)=>{
          alert(reason.error)
          this.recipeDetails.name=""
        }
       })
       
     }

     else{
      alert('fill the field completly')
     }
     
  }

    editRecipe(){
     console.log(this.recipeDetails);
     this.recipeDetails.ingredients=this.ingredients
     this.recipeDetails.instructions=this.instruction
     this.recipeDetails.mealType=this.mealTypeArray

     const{name,ingredients,instructions,prepTimeMinutes,
      cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,
      image,mealType}=this.recipeDetails

     if(name && ingredients!.length>0 && instructions!.length>0 &&
      prepTimeMinutes , cookTimeMinutes , servings ,difficulty , cuisine ,caloriesPerServing ,
      image , mealType!.length>0
     )
     {
       this.api.editRecipeAPI(this.id,this.recipeDetails).subscribe((res:any)=>{
        
          alert('Recipe successfully Updated')
          this.recipeDetails={}
          this.ingredients=[]
          this.instruction=[]
          this.mealTypeArray=[]
          this.router.navigateByUrl('/admin/recipe-list')
            }
          )
        }
        
    
       
       
          
     

     else{
      alert('fill the field completely')
     }
     
  }

  
}

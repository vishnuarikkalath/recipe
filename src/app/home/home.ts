import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';
import { Api } from '../services/api';


@Component({
  selector: 'app-home',
  imports: [Header,Footer,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
   
  allRecipes:any=[]
  feedback:any=[]

  constructor(private api:Api){}

  ngOnInit(){
    this.getRecipies()
    this.getApprovedfeedback()
  }

  getRecipies(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{

        console.log(res);
        this.allRecipes=res.slice(0,6)
        
    })
  }

  getApprovedfeedback(){
    this.api.getaApprovedFeedbackAPI().subscribe((res:any)=>{
      this.feedback=res
      console.log(this.feedback);
      
    })
  }

}

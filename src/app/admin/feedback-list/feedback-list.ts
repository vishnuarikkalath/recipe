import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { log } from 'console';


@Component({
  selector: 'app-feedback-list',
  standalone: false,
  templateUrl: './feedback-list.html',
  styleUrl: './feedback-list.css'
})
export class FeedbackList {

  allFeedback:any=[]

  constructor(private api:Api){}
 ngOnInit(){
this.getAllFeedback()
 }

  getAllFeedback(){

    this.api.getFeedbackAPI().subscribe((res:any)=>{

      console.log(res);
      
      this.allFeedback=res
      console.log(this.allFeedback);
      
    })
  }

  updateFeedback(id:string,status:string){

    this.api.updateFeedbackStatusAPI(id,status).subscribe((res:any)=>{
      this.getAllFeedback()
    })
  }

}

import { Component } from '@angular/core';
import { Header } from "../header/header";
import { FormBuilder, FormGroup, ReactiveFormsModule,Validators } from '@angular/forms';
import { Api } from '../services/api';

@Component({
  selector: 'app-contact',
  imports: [Header,ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  testimonyForm : FormGroup

  constructor(private fb:FormBuilder, private api:Api){

    this.testimonyForm=this.fb.group({
      name:['',[Validators.required,Validators.pattern("[a-zA-Z ]*")]],
      email:['',[Validators.required,Validators.email]],
      message:['',[Validators.required,Validators.pattern("[a-zA-Z0-9 ]*")]]
    })

  }

  addTestimony(){
    if(this.testimonyForm.valid){

      //api call

      const name=this.testimonyForm.value.name
      const email=this.testimonyForm.value.email
      const message=this.testimonyForm.value.message

      console.log(name,email,message);
      

      this.api.addFeedbackAPI({name,email,message}).subscribe((res:any)=>{
        alert('Thank you for your valuable thought')

        this.testimonyForm.reset()
      })
    }
    else{
      alert("invalid form")
    }
  }

}

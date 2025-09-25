import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup,  Validators } from '@angular/forms';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  
  loginForm:FormGroup

  constructor(private fb:FormBuilder,private api:Api,private router:Router){
    
      this.loginForm=this.fb.group({
       
        email:['',[Validators.required,Validators.email]],
        password:['',[Validators.required,Validators.pattern("[a-zA-Z0-9]*")]]
      })
    }

    login(){
      if(this.loginForm.valid){

        const email=this.loginForm.value.email
        const password=this.loginForm.value.password
      
        // api call

         this.api.loginAPI({email,password}).subscribe({
          next:(res:any)=>{
            console.log(res);

            sessionStorage.setItem("user",JSON.stringify(res.user))
            sessionStorage.setItem("token",res.token)
            this.api.getChartData()
            if(res.user.role=='User'){
            this.router.navigateByUrl('/')

             }
             else{
             
              this.router.navigateByUrl('/admin')
             }
            
            
          },
          error:(reason:any)=>{
            alert(reason.error)
            // this.loginForm.reset()
            
          }
        })
      }
      else{
        alert("invalid form")
      }
    }




}

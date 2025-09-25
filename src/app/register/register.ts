import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../services/api';
import { Router } from '@angular/router';



@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  registerForm:FormGroup

  constructor(private fb:FormBuilder,private api:Api,private router:Router){
    
      this.registerForm=this.fb.group({
        name: ['',[Validators.required,Validators.pattern("[a-zA-Z]*")]],
        email:['',[Validators.required,Validators.email]],
        password:['',[Validators.required,Validators.pattern("[a-zA-Z0-9]*")]]
      })
    
  }

  register(){

    // const name=this.registerForm.value.name
    //   const email=this.registerForm.value.email
    //   const password=this.registerForm.value.password

    //   console.log(name,email,password);
      


    if(this.registerForm.valid){

      const name=this.registerForm.value.name
      const email=this.registerForm.value.email
      const password=this.registerForm.value.password

      
        
        //api call

        this.api.registerAPI({name,email,password}).subscribe({
          next:((res:any)=>{
            console.log(res);
            alert(`welcome${res.name}... please login to explore our website`)
            this.router.navigateByUrl('/login')
            this.registerForm.reset()
            
          }),
          error:((reason:any)=>{
            console.log(reason);
            alert(reason.error)
            this.registerForm.reset()
            
          })
        })


    }
    else{
      alert("invalid form")
    }
  }

}

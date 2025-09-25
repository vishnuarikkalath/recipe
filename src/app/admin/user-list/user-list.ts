import { Component } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {

  users:any=[]
   
   constructor(private api:Api){}

   ngOnInit(){
    this.GetAllUsers()
   }

   GetAllUsers(){
      this.api.allUserAPI().subscribe((res:any)=>{
        
        this.users=res
        console.log(this.users);
        
      })
    }

}

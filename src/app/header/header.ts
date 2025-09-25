import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  isLoggedIn=false
  userName=""

  constructor(private router:Router){}

  ngOnInit(){
    if(sessionStorage.getItem("token") && sessionStorage.getItem("user")){
      this.isLoggedIn=true
      this.userName=JSON.parse(sessionStorage.getItem('user')|| '').name
    }
    else{
      this.isLoggedIn=false
      this.userName=""
    }
  }

  logOut(){

    sessionStorage.clear()
    this.isLoggedIn=false
    this.userName=""
    this.router.navigateByUrl('/')
  }

}

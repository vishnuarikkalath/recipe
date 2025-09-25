import { Component } from '@angular/core';
import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import { Api } from '../services/api';

@Component({
  selector: 'app-profile',
  imports: [Header, Footer],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

  profileImage="https://cdn-icons-png.flaticon.com/512/847/847969.png"
  userDownloads:any=[]

  constructor(private api:Api){}

  ngOnInit(){

    this.getUserDownloads()
    const user=JSON.parse(sessionStorage.getItem("user")||"")
    this.profileImage=user.profileImage
  }

  getUserDownloads(){

    this.api.getUserDownloadRecipeAPI().subscribe((res:any)=>{
      this.userDownloads=res
      console.log(this.userDownloads);
      
    })
  }

  getFile(e:any){
    let uploadFile=e.target.files[0]
    const fs=new FileReader()
    fs.readAsDataURL(uploadFile)
    fs.onload=((e:any)=>{
      console.log(e.target.result);
      this.profileImage=e.target.result
      
    })
  }

  updateProfile(){
    this.api.editProfileAPI({profileImage:this.profileImage}).subscribe((res:any)=>{
      sessionStorage.setItem("user",JSON.stringify(res))
      this.profileImage=res.profileImage
      alert("profile updated successfully")

    })
  }

}

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Api {

  server_url="http://localhost:3000"

  constructor(private http:HttpClient){

   
  }
   getAllRecipeAPI(){

    return this.http.get(`${this.server_url}/all-recipes`)
      
    }
    // add-feedback

    addFeedbackAPI(reqBody:any){

       return this.http.post(`${this.server_url}/add-feedback`,reqBody)

    }
    // register

    registerAPI(reqBody:any){

      return this.http.post(`${this.server_url}/register`,reqBody)

    }

    // login

    loginAPI(reqBody:any){

      return this.http.post(`${this.server_url}/login`,reqBody)

    }

    appendToken(){
      let headers=new HttpHeaders()
      const token=sessionStorage.getItem("token")
      if(token){
        headers=headers.append("Authorization",`Bearer ${token}`)
      }
      return{headers}
    }

    // get single item details

    getRecipeAPI(recipId:string){

       return this.http.get(`${this.server_url}/recipe/view/${recipId}`,this.appendToken())


    }

    getRelatedRecipeAPI(cuisine:string){
     
       return this.http.get(`${this.server_url}/related-recipies?cuisine=${cuisine}`,this.appendToken())

    }

    saveRecipeAPI(recipId:string,reqBody:string){

       return this.http.post(`${this.server_url}/saveRecipies/${recipId}`,reqBody,this.appendToken())


    }

    getSaveRecipeAPI(){

       return this.http.get(`${this.server_url}/saved-recipies`,this.appendToken())


    }

    removeRecipeAPI(id:string){

       return this.http.delete(`${this.server_url}/remove/saved-recipies/${id}`,this.appendToken())

    }
    // download api

     downloadRecipeAPI(recipId:string,reqBody:string){

       return this.http.post(`${this.server_url}/download/recipies/${recipId}`,reqBody,this.appendToken())


   
     }

     // user-download

     getUserDownloadRecipeAPI(){

       return this.http.get(`${this.server_url}/user-download`,this.appendToken())


     }

     //edit profile

     editProfileAPI(reqBody:any){

      return this.http.put(`${this.server_url}/edit-profile`,reqBody,this.appendToken())
     }
     

     
     allUserAPI(){

      return this.http.get(`${this.server_url}/all-users`,this.appendToken())
     }


       allDownloadListAPI(){

      return this.http.get(`${this.server_url}/download-list`,this.appendToken())
     }

     //get all feedback

      getFeedbackAPI(){

      return this.http.get(`${this.server_url}/all-feedbacks`,this.appendToken())
     }

     // update feedback status

     updateFeedbackStatusAPI(feedbackId:string,status:string){

      return this.http.get(`${this.server_url}/update/feedback/${feedbackId}?status=${status}`,this.appendToken())

     }

     // all approved feedback 

      getaApprovedFeedbackAPI(){

      return this.http.get(`${this.server_url}/all-approved-feedback`)

      }


      // add recipe

      
     addRecipeAPI(reqBody:any){

      return this.http.post(`${this.server_url}/add/recipe`,reqBody,this.appendToken())

      }

       
     editRecipeAPI(recipeId:string,reqBody:any){

      return this.http.put(`${this.server_url}/edit/recipe/${recipeId}`,reqBody,this.appendToken())

      }

      deleteRecipeAPI(recipeId:string){

      return this.http.delete(`${this.server_url}/delete/recipe/${recipeId}`,this.appendToken())

      }

      getChartData(){
        this.allDownloadListAPI().subscribe((res:any)=>{
            let output:any={}
      let DownloadArrayList:any=[]
      res.forEach((item:any)=>{

        let cuisine=item.recipeCuisine
        let currentCount=item.count
        if(output.hasOwnProperty(cuisine)){
          output[cuisine]+=currentCount
        }
        else{
          output[cuisine]=currentCount
        }
      })
      console.log(output);
      for(let item in output){
        DownloadArrayList.push({name:item,y:output[item]})


      }

      console.log(DownloadArrayList);
      localStorage.setItem("chart",JSON.stringify(DownloadArrayList))
        })
      }






 


  
}

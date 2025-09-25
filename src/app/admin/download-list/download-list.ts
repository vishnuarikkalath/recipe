import { Component } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-download-list',
  standalone: false,
  templateUrl: './download-list.html',
  styleUrl: './download-list.css'
})
export class DownloadList {

  downloads:any=[]

    constructor(private api:Api){

    }

    ngOnInit(){
      this.GetDownloadedRecipies()
    }

    GetDownloadedRecipies(){
        this.api.allDownloadListAPI().subscribe((res:any)=>{
        this.downloads=res
        console.log(this.downloads);
        
        
        // console.log(this.recipies);
        
      })
    }

}

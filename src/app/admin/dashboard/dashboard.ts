import { Component, ElementRef } from '@angular/core';
import { Api } from '../../services/api';
import { Router } from '@angular/router';
import * as Highcharts from 'highcharts'


@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

   Highcharts: typeof Highcharts = Highcharts;
  chartOptions:any= {}

  isSidebaropen:boolean=true
  colWidth:string="col-lg-9"
  userCount:number=0
  recipeCount:number=0
  downloadCount:number=0
  requestCount:number=0
  selected=new Date()
 

  constructor(private api:Api , private router:Router, private el:ElementRef){

    if(localStorage.getItem("chart")){
      let chartData=JSON.parse(localStorage.getItem("chart")|| "")
    

    this.chartOptions={
      chart:{
        type:'bar', renderTo:null
      },
      title:{
        text:'Analysis of Download Recipe Based on Cuisine',align:'left'
      },
      xAxis: {type:'category'},
      yAxis: {
        title: {
          text:'Total Download Recipe Count'
        }
      },

      legend: {
        enabled:false
      },
      credits:{
        enabled:false
      },
      series:[{
        name:'cuisine',
        colorByPoint:true,

        data:chartData
      }
       
      ]
    
      
      
    }
  }
  }
  ngOnInit(){
    this.getUserCount()
    this.getRecipeCount()
    this.getDownloadCount()
    this.getFeedbackcount()
  }

  ngAfterViewInit(){

    const chartContainer=this.el.nativeElement.querySelector('#chartContainer');
    if(chartContainer){

      this.chartOptions.chart.renderTo=chartContainer;
      Highcharts.chart(this.chartOptions)
    }

  }

  menuBtnClick(){
    this.isSidebaropen=!this.isSidebaropen
    this.colWidth="col"
  }

  getUserCount(){
    this.api.allUserAPI().subscribe((res:any)=>{
    this.userCount=res.length
  }) 
  }

  getRecipeCount(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.recipeCount=res.length
    })
  }

  getDownloadCount(){
    this.api.allDownloadListAPI().subscribe((res:any)=>{
      this.downloadCount=res.map((rec:any)=>rec.count).reduce((a:any,b:any)=>a+b)

    
      
      
    })

  }

  getFeedbackcount(){
    this.api.getFeedbackAPI().subscribe((res:any)=>{
      this.requestCount=res.filter((feed:any)=>feed.status=='pending').length
    })
  }

  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/')



}
}
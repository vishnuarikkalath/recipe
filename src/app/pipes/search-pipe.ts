import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(allRecipes:any,searchKey:string): any[] {
    let output:any=[]
    if(!allRecipes || searchKey==""){
    return allRecipes

    }

   output= allRecipes.filter((res:any)=>res.name.toLowerCase().includes(searchKey.toLowerCase()))
   return output

  }
  

}

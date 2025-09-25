import { inject,  } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {

  const router=inject(Router)
  if(typeof window !== 'undefined' && sessionStorage.getItem("token")){
    //authorised user
    return true;
  }
    else{
      // unauthorised

      // alert("unauthorised access .... please login")

      //redirest to login

      router.navigateByUrl('/login')
      return false;
    }
};

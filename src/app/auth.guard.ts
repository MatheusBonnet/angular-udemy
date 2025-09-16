import { CanActivateFn, Router } from '@angular/router';
import { inject } from "@angular/core";
import { AuthgoogleService } from './authgoogle.service';

export const authGuard: CanActivateFn = (route, state) => {
  const service: AuthgoogleService = inject(AuthgoogleService)
  const router: Router = inject(Router)

  const loggedProfile = service.getLoggedProfile()

  if(loggedProfile){
    return true;
  }

  router.navigate([''])
  return false;
};

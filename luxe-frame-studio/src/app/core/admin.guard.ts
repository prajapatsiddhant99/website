import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { StudioServiceStore } from './studio.service';

export const adminGuard: CanActivateFn = () => {
  const store = inject(StudioServiceStore);
  const router = inject(Router);
  return store.isLoggedIn() ? true : router.createUrlTree(['/admin/login']);
};

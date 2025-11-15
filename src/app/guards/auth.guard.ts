import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router); // Injection du Router pour la redirection

  if (!sessionStorage.getItem('token')) {
    // Redirige l'utilisateur vers la page de login
    router.navigate(['/login']);
    return false;
  }
  return true;
};
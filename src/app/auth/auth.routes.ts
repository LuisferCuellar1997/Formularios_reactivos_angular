import { Routes } from '@angular/router';
import { RegisterPageComponent } from './pages/register-page/register-page';

export const authRouts: Routes = [
  {
    path: '',
    children: [
      {
        path: 'sign-up',
        component: RegisterPageComponent,
      },
      {
        path:'**',
        redirectTo:'sign-up',
      }
    ],
  },
];

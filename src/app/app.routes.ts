import { Routes } from '@angular/router';
import { cv_routes } from './features/cv/cv.route';

export const routes: Routes = [
    {
        path:"",
        redirectTo:"cv",
        pathMatch:'full'
    },
    {
        path:"cv",
        loadChildren: ()=> import('./features/cv/cv.route').then(cv=> cv.cv_routes)

    }

];

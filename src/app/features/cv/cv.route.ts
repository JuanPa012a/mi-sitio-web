import { Routes } from '@angular/router';
export const cv_routes: Routes =[
    {
        path: "",
        loadComponent: ()=> import('./components/profile/profile').then(cv => cv.Profile)
    },
    {
        path: "profile",
        loadComponent: ()=> import('./components/profile-form/profile-form').then(pf => pf.ProfileForm)
    }
]
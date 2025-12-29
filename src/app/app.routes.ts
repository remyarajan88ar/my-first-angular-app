import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { UserComponent } from './user-component/user-component';

export const routes: Routes = [
    {
        path: "",
        component: HomeComponent,
        "title": "Home Page"
    },
    {
        path: "user",
        component: UserComponent,
        "title": "User"
    }
];

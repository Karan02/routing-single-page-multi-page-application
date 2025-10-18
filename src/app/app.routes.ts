import { Routes } from "@angular/router";
import { NoTaskComponent } from "./tasks/no-task/no-task.component";
import { UserTasksComponent } from "./users/user-tasks/user-tasks.component";
import { routes as userRoutes } from "./users/users.routes";
import { NotFoundComponent } from "./not-found/not-found.component";

export const routes: Routes = [
    {
        path: '', // <your-domain>/
        component: NoTaskComponent,
        // redirectTo: '/users/u1',
        // pathMatch: 'full' // checks entire path entered matches to this path
    },
    {
        path: 'users/:userId', // <your-domain>/users/<id>
        component: UserTasksComponent,
        children: userRoutes
    },{
        path:"**", // no other path matches,
        component: NotFoundComponent
    }
];


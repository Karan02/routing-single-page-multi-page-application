import { CanMatchFn, RedirectCommand, Router, Routes } from "@angular/router";
import { NoTaskComponent } from "./tasks/no-task/no-task.component";
import { resolveTitle, resolveUserName, UserTasksComponent } from "./users/user-tasks/user-tasks.component";
import { routes as userRoutes } from "./users/users.routes";
import { NotFoundComponent } from "./not-found/not-found.component";
import { inject } from "@angular/core";

// match-guards
const dummyCanMatch: CanMatchFn = (route,segments) => {
    const router = inject(Router);
    const shouldGetAccess = Math.random();
    if(shouldGetAccess < 1 ){
        return true
    }
    return new RedirectCommand(router.parseUrl('/unauthorized'));
}// can return observable also

export const routes: Routes = [
    {
        path: '', // <your-domain>/
        component: NoTaskComponent,
        // redirectTo: '/users/u1',
        // pathMatch: 'full' // checks entire path entered matches to this path
        title: 'No task selected'
    },
    {
        path: 'users/:userId', // <your-domain>/users/<id>
        component: UserTasksComponent,
        children: userRoutes,

        //route-guards (p.s. also check class based guards)
        canMatch:[dummyCanMatch], // tells if some path entered should match this path
        // canActivate: // runs after this path is executed
        
        data:{
            message: "Hello"
        },
        resolve: {
           userName: resolveUserName // reference, angular will execute 
        },
        title: resolveTitle
    },
    {
        path:"**", // no other path matches,
        component: NotFoundComponent
    }
];


import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PostDashboardComponent } from "../component/post-dashboard/post-dashboard.component";
import { UserDashboardComponent } from "../component/user-dashboard/user-dashboard.component";
import { ProductDashboardComponent } from "../component/product-dashboard/product-dashboard.component";

const routes: Routes = [
    {
        path:'',
        component:PostDashboardComponent
    },
    {
        path: 'post',
        component: PostDashboardComponent
    },
    {
        path: 'user',
        component: UserDashboardComponent
    },
    {
        path: 'product',
        component: ProductDashboardComponent
    }
]

@NgModule({
    imports: [RouterModule.forRoot(routes)]
})

export class AppRoutingModule {

}
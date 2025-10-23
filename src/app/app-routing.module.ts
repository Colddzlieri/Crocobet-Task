import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { PostsComponent } from './posts/posts.component';
import { AllPostsComponent } from './all-posts/all-posts.component';
import { AllUsersComponent } from './all-users/all-users.component';
import { PromotionsComponent } from './promotions/promotions.component';

const routes: Routes = [
  {path:'', component:HomeComponent},
  {path:'posts', component:AllPostsComponent},
  {path:'users', component:AllUsersComponent},
  {path:'posts/:userId', component: PostsComponent },
  {path:'promotions', component:PromotionsComponent},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

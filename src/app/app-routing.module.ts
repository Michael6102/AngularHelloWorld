import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ImageWorkspaceComponent } from './image-workspace/image-workspace.component';

const routes: Routes = [
  { path: '', component: ImageWorkspaceComponent },
  { path: 'images', component: ImageWorkspaceComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

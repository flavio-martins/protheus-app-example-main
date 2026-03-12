import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TarefasCrudComponent } from './tarefas/tarefas-crud.component';

const routes: Routes = [
  { path: 'tarefas', component: TarefasCrudComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

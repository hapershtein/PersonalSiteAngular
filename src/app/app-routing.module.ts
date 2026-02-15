import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./features/home/home.module')
      .then(m => m.HomeModule),
    title: 'Home - Personal Website'
  },
  {
    path: 'experience',
    loadChildren: () => import('./features/experience/experience.module')
      .then(m => m.ExperienceModule),
    title: 'Experience - Personal Website'
  },
  {
    path: 'skills',
    loadChildren: () => import('./features/skills/skills.module')
      .then(m => m.SkillsModule),
    title: 'Skills - Personal Website'
  },
  {
    path: 'projects',
    loadChildren: () => import('./features/projects/projects.module')
      .then(m => m.ProjectsModule),
    title: 'Projects - Personal Website'
  },
  {
    path: 'contact',
    loadChildren: () => import('./features/contact/contact.module')
      .then(m => m.ContactModule),
    title: 'Contact - Personal Website'
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

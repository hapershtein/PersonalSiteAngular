import { NgModule } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

import { ProjectsRoutingModule } from './projects-routing.module';
import { ProjectsComponent } from './projects.component';
import { ProjectDialogComponent } from './project-dialog.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [
    ProjectsComponent,
    ProjectDialogComponent
  ],
  imports: [
    SharedModule,
    ProjectsRoutingModule,
    MatChipsModule,
    MatDialogModule,
    MatButtonToggleModule
  ]
})
export class ProjectsModule { }

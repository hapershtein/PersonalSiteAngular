import { NgModule } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

import { SkillsRoutingModule } from './skills-routing.module';
import { SkillsComponent } from './skills.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [
    SkillsComponent
  ],
  imports: [
    SharedModule,
    SkillsRoutingModule,
    MatChipsModule,
    MatProgressBarModule,
    MatButtonToggleModule
  ]
})
export class SkillsModule { }

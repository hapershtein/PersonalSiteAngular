import { NgModule } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';

import { ExperienceRoutingModule } from './experience-routing.module';
import { ExperienceComponent } from './experience.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [
    ExperienceComponent
  ],
  imports: [
    SharedModule,
    ExperienceRoutingModule,
    MatExpansionModule,
    MatDividerModule,
    MatChipsModule
  ]
})
export class ExperienceModule { }

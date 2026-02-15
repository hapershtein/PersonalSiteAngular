import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Experience as ExperienceModel } from '../../core/models/experience.model';

@Component({
  standalone: false,
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class ExperienceComponent implements OnInit {
  experiences: ExperienceModel[] = [];
  aviationExperiences: ExperienceModel[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadExperiences();
  }

  loadExperiences(): void {
    this.http.get<ExperienceModel[]>('assets/data/experience.json')
      .subscribe(data => {
        this.experiences = data;
        this.aviationExperiences = data.filter(exp => exp.isAviationRelated);
      });
  }
}

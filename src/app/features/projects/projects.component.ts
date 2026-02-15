import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { Project } from '../../core/models/project.model';
import { ProjectDialogComponent } from './project-dialog.component';

@Component({
  standalone: false,
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  selectedCategory: string = 'all';
  categories: string[] = [];

  constructor(
    private http: HttpClient,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.http.get<Project[]>('assets/data/projects.json')
      .subscribe(data => {
        this.projects = data;
        this.filteredProjects = data;
        this.categories = ['all', ...new Set(data.map(p => p.category))];
      });
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'all') {
      this.filteredProjects = this.projects;
    } else {
      this.filteredProjects = this.projects.filter(p => p.category === category);
    }
  }

  openProjectDialog(project: Project): void {
    this.dialog.open(ProjectDialogComponent, {
      width: '800px',
      maxWidth: '95vw',
      data: project
    });
  }
}

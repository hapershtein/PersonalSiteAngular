import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SkillGroup } from '../../core/models/skill.model';

@Component({
  standalone: false,
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class SkillsComponent implements OnInit {
  skillGroups: SkillGroup[] = [];
  filteredSkillGroups: SkillGroup[] = [];
  selectedCategory: string = 'all';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadSkills();
  }

  loadSkills(): void {
    this.http.get<SkillGroup[]>('assets/data/skills.json')
      .subscribe(data => {
        this.skillGroups = data;
        this.filteredSkillGroups = data;
      });
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'all') {
      this.filteredSkillGroups = this.skillGroups;
    } else {
      this.filteredSkillGroups = this.skillGroups.filter(
        group => group.category === category
      );
    }
  }

  getProficiencyColor(proficiency: number): string {
    if (proficiency >= 80) return 'primary';
    if (proficiency >= 60) return 'accent';
    return 'warn';
  }

  getProficiencyLabel(proficiency: number): string {
    if (proficiency >= 80) return 'Expert';
    if (proficiency >= 60) return 'Proficient';
    if (proficiency >= 40) return 'Intermediate';
    return 'Beginner';
  }
}

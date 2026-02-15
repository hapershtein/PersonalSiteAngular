import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Project } from '../../core/models/project.model';

@Component({
  standalone: false,
  selector: 'app-project-dialog',
  template: `
    <div class="project-dialog">
      <div class="dialog-header">
        <h2 mat-dialog-title>{{ data.title }}</h2>
        <button mat-icon-button mat-dialog-close>
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <mat-dialog-content>
        <div class="project-image" *ngIf="data.imageUrl">
          <img
            [src]="data.imageUrl"
            [alt]="data.title"
            onerror="this.src='https://via.placeholder.com/800x400?text=Project+Image'"
          />
        </div>

        <div class="project-meta">
          <mat-chip>{{ data.category }}</mat-chip>
          <mat-chip *ngIf="data.featured" color="accent">Featured</mat-chip>
        </div>

        <div class="project-details">
          <h3>Overview</h3>
          <p>{{ data.description }}</p>

          <div *ngIf="data.longDescription">
            <h3>Details</h3>
            <p>{{ data.longDescription }}</p>
          </div>

          <h3>Technologies</h3>
          <div class="tech-chips">
            <mat-chip *ngFor="let tech of data.technologies">{{ tech }}</mat-chip>
          </div>
        </div>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <a
          *ngIf="data.githubUrl"
          mat-raised-button
          [href]="data.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <mat-icon>code</mat-icon>
          View Code
        </a>
        <a
          *ngIf="data.demoUrl"
          mat-raised-button
          color="primary"
          [href]="data.demoUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <mat-icon>launch</mat-icon>
          Live Demo
        </a>
        <button mat-button mat-dialog-close>Close</button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .project-dialog {
      .dialog-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin: -24px -24px 0 -24px;
        padding: 16px 24px;
        border-bottom: 1px solid #ddd;

        h2 {
          margin: 0;
          flex: 1;
        }
      }

      mat-dialog-content {
        padding: 24px;
        max-height: 70vh;
      }

      .project-image {
        width: 100%;
        margin-bottom: 24px;
        border-radius: 8px;
        overflow: hidden;

        img {
          width: 100%;
          height: auto;
          display: block;
        }
      }

      .project-meta {
        display: flex;
        gap: 8px;
        margin-bottom: 24px;
      }

      .project-details {
        h3 {
          margin: 24px 0 12px 0;
          font-size: 1.25rem;
          color: #333;

          &:first-child {
            margin-top: 0;
          }
        }

        p {
          line-height: 1.7;
          color: #555;
          margin-bottom: 16px;
        }

        .tech-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
      }

      mat-dialog-actions {
        padding: 16px 24px;
        border-top: 1px solid #ddd;
        margin: 0 -24px -24px -24px;

        a, button {
          mat-icon {
            margin-right: 8px;
          }
        }
      }
    }
  `]
})
export class ProjectDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ProjectDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Project
  ) {}
}

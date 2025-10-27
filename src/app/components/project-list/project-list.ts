import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-list.html',   // fix: remove extra .ts extension
  styleUrls: ['./project-list.css']
})
export class ProjectListComponent {   // rename to Component

  // ✅ Add this array to fix "projects does not exist" error
  projects = [
    { name: 'Office Building', client: 'John Smith', status: 'Ongoing', start: '2025-10-01', end: '' },
    { name: 'Villa Renovation', client: 'Sara Brown', status: 'Completed', start: '2025-05-10', end: '2025-09-25' },
  ];

}

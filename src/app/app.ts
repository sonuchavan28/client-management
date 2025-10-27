// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { Navbar } from './components/navbar/navbar';
// import { CommonModule, NgFor } from '@angular/common';
// import { MeetingSchedulerComponent } from './components/meeting-scheduler/meeting-scheduler';
// import { ClientListComponent } from './components/client-list/client-list';
// import { ProjectListComponent } from './components/project-list/project-list';
// import { ClientPortfolioComponent } from './components/client-portfolio/client-portfolio';
// @Component({
//   selector: 'app-root',
//   imports: [Navbar, CommonModule, MeetingSchedulerComponent, ClientListComponent, ProjectListComponent, ClientPortfolioComponent],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('client-management');
// }
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './components/navbar/navbar';
import { ClientListComponent } from './components/client-list/client-list';
import { ProjectListComponent } from './components/project-list/project-list';
import { MeetingSchedulerComponent } from './components/meeting-scheduler/meeting-scheduler';
import { ClientPortfolioComponent } from './components/client-portfolio/client-portfolio';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    ClientListComponent,
    ProjectListComponent,
    MeetingSchedulerComponent,
    ClientPortfolioComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}

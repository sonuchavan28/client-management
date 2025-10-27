import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-meeting-scheduler',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meeting-scheduler.html',
  styleUrls: ['./meeting-scheduler.css']
})
export class MeetingSchedulerComponent {

  // ✅ Add this property (this fixes the error)
  meetings = [
    { client: 'John Smith', project: 'Office Building', date: '2025-10-30', time: '15:00', agenda: 'Design approval discussion' },
    { client: 'Sara Brown', project: 'Villa Renovation', date: '2025-11-02', time: '11:00', agenda: 'Project handover' },
  ];

}

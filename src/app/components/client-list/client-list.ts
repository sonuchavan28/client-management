import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-list.html',
  styleUrls: ['./client-list.css']
})
export class ClientListComponent {
  clients = [
    { name: 'John Smith', email: 'john@gmail.com', phone: '9876543210', company: 'Smith Designs' },
    { name: 'Sara Brown', email: 'sara@gmail.com', phone: '9898989898', company: 'Brown Architects' },
  ];
}

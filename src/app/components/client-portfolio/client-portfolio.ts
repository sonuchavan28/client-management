import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-client-portfolio',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './client-portfolio.html',
  styleUrls: ['./client-portfolio.css']
})
export class ClientPortfolioComponent implements OnInit {
  portfolios: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/portfolios')
      .subscribe(data => this.portfolios = data);
  }
}

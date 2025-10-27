import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClientPortfolioComponent } from './client-portfolio';

describe('ClientPortfolioComponent', () => {
  let component: ClientPortfolioComponent;
  let fixture: ComponentFixture<ClientPortfolioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientPortfolioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientPortfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

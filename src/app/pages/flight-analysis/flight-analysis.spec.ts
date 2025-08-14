import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightAnalysis } from './flight-analysis';

describe('FlightAnalysis', () => {
  let component: FlightAnalysis;
  let fixture: ComponentFixture<FlightAnalysis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightAnalysis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightAnalysis);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

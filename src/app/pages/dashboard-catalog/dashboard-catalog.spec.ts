import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardCatalog } from './dashboard-catalog';

describe('DashboardCatalog', () => {
  let component: DashboardCatalog;
  let fixture: ComponentFixture<DashboardCatalog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardCatalog],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardCatalog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

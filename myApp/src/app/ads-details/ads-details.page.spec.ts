import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdsDetailsPage } from './ads-details.page';

describe('AdsDetailsPage', () => {
  let component: AdsDetailsPage;
  let fixture: ComponentFixture<AdsDetailsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdsDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

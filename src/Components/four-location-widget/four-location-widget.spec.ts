import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FourLocationWidget } from './four-location-widget';

describe('FourLocationWidget', () => {
  let component: FourLocationWidget;
  let fixture: ComponentFixture<FourLocationWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FourLocationWidget]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FourLocationWidget);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

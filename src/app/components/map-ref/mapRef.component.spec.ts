import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapRef } from './mapRef.component';

describe('MapRef', () => {
  let component: MapRef;
  let fixture: ComponentFixture<MapRef>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MapRef ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MapRef);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

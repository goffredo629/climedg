import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneraleGridComponent } from './generale-grid.component';

describe('GeneraleGridComponent', () => {
  let component: GeneraleGridComponent;
  let fixture: ComponentFixture<GeneraleGridComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GeneraleGridComponent]
    });
    fixture = TestBed.createComponent(GeneraleGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

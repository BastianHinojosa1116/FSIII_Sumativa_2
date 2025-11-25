import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerAnalisisComponent } from './ver-analisis.component';

describe('VerAnalisisComponent', () => {
  let component: VerAnalisisComponent;
  let fixture: ComponentFixture<VerAnalisisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VerAnalisisComponent]
    });
    fixture = TestBed.createComponent(VerAnalisisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IngresarAnalisisComponent } from './ingresar-analisis.component';

describe('IngresarAnalisisComponent', () => {
  let component: IngresarAnalisisComponent;
  let fixture: ComponentFixture<IngresarAnalisisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [IngresarAnalisisComponent]
    });
    fixture = TestBed.createComponent(IngresarAnalisisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Encapsulated } from './encapsulated';

describe('Encapsulated', () => {
  let component: Encapsulated;
  let fixture: ComponentFixture<Encapsulated>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Encapsulated]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Encapsulated);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

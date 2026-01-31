import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Shadowdom } from './shadowdom';

describe('Shadowdom', () => {
  let component: Shadowdom;
  let fixture: ComponentFixture<Shadowdom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shadowdom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Shadowdom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

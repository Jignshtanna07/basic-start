import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Capsulatenone } from './capsulatenone';

describe('Capsulatenone', () => {
  let component: Capsulatenone;
  let fixture: ComponentFixture<Capsulatenone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Capsulatenone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Capsulatenone);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

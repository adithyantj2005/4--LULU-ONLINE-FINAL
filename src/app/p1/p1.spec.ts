import { ComponentFixture, TestBed } from '@angular/core/testing';

import { P1 } from './p1';

describe('P1', () => {
  let component: P1;
  let fixture: ComponentFixture<P1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [P1],
    }).compileComponents();

    fixture = TestBed.createComponent(P1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

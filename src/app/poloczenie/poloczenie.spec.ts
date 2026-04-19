import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Poloczenie } from './poloczenie';

describe('Poloczenie', () => {
  let component: Poloczenie;
  let fixture: ComponentFixture<Poloczenie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Poloczenie],
    }).compileComponents();

    fixture = TestBed.createComponent(Poloczenie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

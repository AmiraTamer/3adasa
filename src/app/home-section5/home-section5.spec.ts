import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeSection5 } from './home-section5';

describe('HomeSection5', () => {
  let component: HomeSection5;
  let fixture: ComponentFixture<HomeSection5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeSection5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeSection5);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

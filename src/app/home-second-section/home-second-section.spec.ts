import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeSecondSection } from './home-second-section';

describe('HomeSecondSection', () => {
  let component: HomeSecondSection;
  let fixture: ComponentFixture<HomeSecondSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeSecondSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeSecondSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

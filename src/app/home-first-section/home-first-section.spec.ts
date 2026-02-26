import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeFirstSection } from './home-first-section';

describe('HomeFirstSection', () => {
  let component: HomeFirstSection;
  let fixture: ComponentFixture<HomeFirstSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeFirstSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeFirstSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

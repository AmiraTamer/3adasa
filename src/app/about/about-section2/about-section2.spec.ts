import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutSection2 } from './about-section2';

describe('AboutSection2', () => {
  let component: AboutSection2;
  let fixture: ComponentFixture<AboutSection2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutSection2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutSection2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

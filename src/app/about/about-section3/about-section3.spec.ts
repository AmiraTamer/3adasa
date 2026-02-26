import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutSection3 } from './about-section3';

describe('AboutSection3', () => {
  let component: AboutSection3;
  let fixture: ComponentFixture<AboutSection3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutSection3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutSection3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

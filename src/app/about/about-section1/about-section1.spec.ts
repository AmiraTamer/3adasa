import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutSection1 } from './about-section1';

describe('AboutSection1', () => {
  let component: AboutSection1;
  let fixture: ComponentFixture<AboutSection1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutSection1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutSection1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

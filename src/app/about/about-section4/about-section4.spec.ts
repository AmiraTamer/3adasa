import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutSection4 } from './about-section4';

describe('AboutSection4', () => {
  let component: AboutSection4;
  let fixture: ComponentFixture<AboutSection4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutSection4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutSection4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

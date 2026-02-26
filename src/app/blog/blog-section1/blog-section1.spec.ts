import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogSection1 } from './blog-section1';

describe('BlogSection1', () => {
  let component: BlogSection1;
  let fixture: ComponentFixture<BlogSection1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogSection1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogSection1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

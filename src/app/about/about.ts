import { BlogDataService } from './../services/blog-data';
import { Component, OnInit } from '@angular/core';
import { AboutSection1 } from "./about-section1/about-section1";
import { AboutSection2 } from "./about-section2/about-section2";
import { blogData } from '../interfaces/blog-data';

@Component({
  selector: 'app-about',
  imports: [AboutSection1, AboutSection2],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  card !: blogData;
  cards : blogData[] =[];
  constructor (private blogDataService : BlogDataService){};

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    const allCards = this.blogDataService.getArticles();
    this.cards = allCards;
  }

}

import { BlogDataService } from './../services/blog-data';
import { Component } from '@angular/core';
import { Card } from "../card/card";
import { blogData } from '../interfaces/blog-data';

@Component({
  selector: 'app-home-section4',
  imports: [Card],
  templateUrl: './home-section4.html',
  styleUrl: './home-section4.css',
})
export class HomeSection4 {
    posts: blogData[] = [];
    constructor(private blogDataService: BlogDataService) {
  
    }
  
    ngOnInit(): void {
      //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
      //Add 'implements OnInit' to the class.
      const allPosts = this.blogDataService.getArticles();
      this.posts = allPosts.filter((p)=>p.id >= 4 && p.id < 7);
    }
}

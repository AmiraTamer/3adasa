import { BlogDataService } from './../services/blog-data';
import { Component } from '@angular/core';
import { blogData } from '../interfaces/blog-data';
// import { NgClass } from "../../../node_modules/@angular/common/common_module.d";
import { HomeArticle } from "./home-article/home-article";

@Component({
  selector: 'app-home-second-section',
  imports: [ HomeArticle],
  templateUrl: './home-second-section.html',
  styleUrl: './home-second-section.css',
})
export class HomeSecondSection {
  posts: blogData[] = [];
  constructor(private blogDataService: BlogDataService) {

  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.posts = this.blogDataService.getArticles();
  }
}

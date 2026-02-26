import { BlogDataService } from './../services/blog-data';
import { Component, OnInit } from '@angular/core';
import { blogData } from '../interfaces/blog-data';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-blog-details',
  imports: [],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css',
})
export class BlogDetails implements OnInit {

  post ?: blogData;
  posts : blogData[] = [];
  constructor(private blogDataService : BlogDataService , private route : ActivatedRoute){
  };

  ngOnInit(): void {
    // const slug = this.route.snapshot.paramMap.get('id');
    this.route.paramMap.subscribe((params)=>{
      const slug = params.get('id');
      const foundPost = this.blogDataService.getArticles().find((p)=> p.slug === slug);
    if (foundPost) {
      this.post = foundPost;
    }
    });
   
    this.posts = this.blogDataService.getArticles();
  }




}

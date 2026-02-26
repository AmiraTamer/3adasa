import { BlogDataService } from './../services/blog-data';
import { blogData, categories } from './../interfaces/blog-data';
import { Component, OnInit } from '@angular/core';
import { BlogSection1 } from "./blog-section1/blog-section1";
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Card } from "../card/card";
import {FormsModule} from '@angular/forms';
import { CommonModule  } from "@angular/common";
// import { BlogSection1 } from "./blog-section1/blog-section1";
// import { BlogSection2 } from "./blog-section2/blog-section2";

@Component({
  selector: 'app-blog',
  imports: [BlogSection1, Card, FormsModule, RouterLink, CommonModule ],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog implements OnInit{

  // 4 array
  posts: blogData[] = []; //all posts
  filteredPostsArray: blogData[] = []; //filtered posted by category
  paginatedPostsArray: blogData[] = []; 
  pageNumbers: number[] = []; 

  category = [
    { "name": "جميع المقالات" },
    { "name": "إضاءة" },
    { "name": "بورتريه" },
    { "name": "مناظر طبيعية" },
    { "name": "تقنيات" },
    { "name": "معدات" }
  ];

  selectedCategory ='جميع المقالات';
  currentPage = 1; // 3shan tb2a eldefault
  postsPerCard = 6; 
  totalPages = 0; 
  searchTerm = '';


  constructor(
    private blogDataService: BlogDataService,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.posts = this.blogDataService.getArticles();
    // console.log(this.posts);
    this.filterPost();
    // console.log(this.filterPost());
    this.activatedRoute.queryParams.subscribe((params) => {
      const category = params['category'];
      this.filterPost(category)
    })
  }


  filterPost(category?: string) {
    this.selectedCategory = category || this.selectedCategory;
    // this.filteredPosts = this.selectedCategory === 'جميع المقالات'  ? this.posts : this.posts.filter(p => p.category === this.selectedCategory);
   
    this.filteredPostsArray = this.posts.filter((p) => {
      const matchCategory =
        this.selectedCategory === 'جميع المقالات'  || p.category === this.selectedCategory;
      const matchSearch =
        p.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });

    // console.log(this.filteredPostsArray);
    this.totalPages = Math.ceil(this.filteredPostsArray.length / this.postsPerCard);
    // console.log(this.totalPages);
    this.pageNumbers = [...Array(this.totalPages).keys()].map((i) => i + 1);
    // console.log([...Array(this.totalPages).keys()].map((i) => i + 1));

    this.currentPage = 1;
    this.paginatedPost();
  }
  paginatedPost(page?: number) {
    if (page) this.currentPage = page;
    const start = (this.currentPage - 1) * this.postsPerCard; 
    const end = start + this.postsPerCard; 
    this.paginatedPostsArray = this.filteredPostsArray.slice(start, end); 
  }
  clearInput() {
    this.searchTerm = '';
    this.selectedCategory = 'جميع المقالات' ;
    this.filterPost();
  }

// el 2 buttons
viewMode: 'grid' | 'list' = 'grid';

setView(mode: 'grid' | 'list') {
  this.viewMode = mode;
  console.log(mode, 'clickedddd')
}

}

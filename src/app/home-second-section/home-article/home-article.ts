import { Component, Input } from '@angular/core';
import { blogData } from '../../interfaces/blog-data';

@Component({
  selector: 'app-home-article',
  imports: [],
  templateUrl: './home-article.html',
  styleUrl: './home-article.css',
})
export class HomeArticle {
  @Input() post!:blogData;

}

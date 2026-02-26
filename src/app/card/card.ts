import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { blogData } from '../interfaces/blog-data';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card',
  imports: [RouterLink, CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
    @Input() data !: blogData;
    @Input() viewMode ?:string;
}

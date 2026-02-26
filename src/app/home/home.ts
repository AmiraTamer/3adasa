import { Component } from '@angular/core';
import { HomeFirstSection } from "../home-first-section/home-first-section";
import { HomeSecondSection } from "../home-second-section/home-second-section";
import { HomeSection3 } from "../home-section3/home-section3";
import { HomeSection4 } from "../home-section4/home-section4";
import { HomeSection5 } from "../home-section5/home-section5";

@Component({
  selector: 'app-home',
  imports: [HomeFirstSection, HomeSecondSection, HomeSection3, HomeSection4, HomeSection5],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}

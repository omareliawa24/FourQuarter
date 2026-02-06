import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, HostListener, Input } from '@angular/core';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  @Input() appRouterLink: string = '';


  @HostListener('click')
  onClick() {
    this.router.navigate([this.appRouterLink]);
  }

    aboutContent: string = "";

  // partners: string[] = [
  //   "assets/partners/p1.png",
  //   "assets/partners/p2.png",
  //   "assets/partners/p3.png",
  //   "assets/partners/p4.png",
  //   "assets/partners/p5.png",
  //   "assets/partners/p6.png"
  // ];

  constructor(private http: HttpClient , private router: Router) {}

  ngOnInit(): void {
    this.loadAboutContent();
  }

  loadAboutContent() {
    this.http.get("https://thefourquarter.com/aboutus_ar/", { responseType: 'text' })
      .subscribe((html: string) => {

        // إزالة الهيدر والفوتر من HTML المجلوب
        const cleanedHtml = html
          .replace(/<header[\s\S]*?<\/header>/gi, '')
          .replace(/<footer[\s\S]*?<\/footer>/gi, '');

        this.aboutContent = cleanedHtml;
      });
  }

  /*  */

  // ✅ أضف هذا
  partners = [
    {
      name: 'أرامكو السعودية',
      logo: '/Images/aramco.png'
    },
    {
      name: 'المباني',
      logo: 'Images/almabani.jpg'
    },
  ];


}

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './gallery.scss',
})

export class Gallery {
  galleryArray = signal<any>([]);
  constructor(private apiService:Api, private sanitizer:DomSanitizer){};

  ngOnInit(){
    window.scrollTo(0,0);
    this.apiService.getGallery().subscribe({
      next:(response:any)=>{
        response.data.map((obj:any)=>{
          obj['images']=obj.imagesUrl.split(',');
        })
        this.galleryArray.set(response.data);
        // console.log(this.galleryArray());
      }
    })
  }

// DomSanitizer is a built-in Angular service that helps protect an application from Cross-Site 
// Scripting (XSS) attacks by sanitizing potentially unsafe values before they are rendered in the DOM.
// Sanitization means removing or blocking potentially harmful content.
  sanitizeUrl(url:string){
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

}

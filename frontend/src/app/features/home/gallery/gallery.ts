import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Api } from '../../../services/api';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule, RouterLink],
  templateUrl: './gallery.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './gallery.scss'
})
export class Gallery {

  ngOnInit(){
    this.getGallery();
  }

  apiService = inject(Api);
  galleryArray = signal<any>([]);

  getGallery(){

    this.apiService.getGallery().subscribe({
      next:(response:any)=>{
        
        if(response && response['status']=='Y'){
          this.galleryArray.set(response.data);
        }

        console.log(this.galleryArray());
      },
      error:(error)=>{
        console.error(error);
      }
    })
  }
}

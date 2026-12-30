import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule, formatDate } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-gallery-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gallery-dashboard.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './gallery-dashboard.scss'
})
export class GalleryDashboard {
  apiService = inject(Api);
  galleryArray = signal<any>([]);
  galleryForm:FormGroup;
  editGalleryFlag = signal<boolean>(false);
  editGalleryId = signal<any>('');

  constructor(private fb:FormBuilder){
    this.galleryForm = fb.group({
      title:['',[Validators.required]],
      imagesUrl:['', [Validators.required]],  
      date:['', [Validators.required]]
    })
  }

  ngOnInit(){
    this.getGalleries();
  }

  getGalleries(){

    this.apiService.getGallery().subscribe({
      next:(response:any)=>{

        if(response && response['status'] == 'Y'){
          response.data.map((obj:any)=>{
            obj['images'] = obj.imagesUrl.split(', ');
          })
          this.galleryArray.set(response.data);
        }
      },

      error:(error)=>{
        console.error(error);
      }
    })
  }

  submitForm(){
    if(this.editGalleryFlag()){
      this.submitUpdatedGallery();
    }
    else{
      this.AddGallery();
    }
  }

  AddGallery(){
    
    this.apiService.createGallery(this.galleryForm.value).subscribe({
      next:(response:any)=>{

        if(response && response['status']=='Y'){
          alert(response.message)
          this.getGalleries();
          this.galleryForm.reset();
        }
      },
      error:(error)=>{
        console.error(error);
      }
    })
  }

  editGallery(gallery:any){

    this.editGalleryId.set(gallery._id);
    this.editGalleryFlag.set(true);
    // this.galleryForm.get('title')?.setValue(gallery.title);
    // this.galleryForm.get('imagesUrl')?.setValue(gallery.imagesUrl);
    // this.galleryForm.get('date')?.setValue(formatDate(gallery.date, 'yyyy-MM-dd', 'en-US'));

    //optimised way.
    this.galleryForm.patchValue({
      title:gallery.title,
      imagesUrl:gallery.imagesUrl,
      date:formatDate(gallery.date, 'yyyy-MM-dd', 'en-US')
    });
  }

  submitUpdatedGallery(){
    this.apiService.editGallery(this.galleryForm.value).subscribe({
      next:(response:any)=>{

        if(response && response['status']=='Y'){
          alert(response.message)
          this.getGalleries();
          this.galleryForm.reset();
        }
      },
      error:(error)=>{
        console.error(error);
      }
    })
  }

  deleteGallery(gallery:any){
    this.apiService.deleteGallery(gallery._id).subscribe({
      next:(response:any)=>{

        if(response && response['status']=='Y'){
          alert(response.message);
          this.getGalleries();
        }
      },
      error:(error)=>{
        console.error(error);
      }
    })
  }
}

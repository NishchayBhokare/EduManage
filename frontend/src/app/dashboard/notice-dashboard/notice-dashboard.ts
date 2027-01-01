import { Component, ChangeDetectionStrategy, inject, signal, Signal } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-notice-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './notice-dashboard.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './notice-dashboard.scss'
})
export class NoticeDashboard {
  apiService = inject(Api);
  noticeArray = signal<any>([]);
  noticeForm:FormGroup;
  noticeId = signal<any>('');
  isEdit = signal<boolean>(false);

  constructor(private fb:FormBuilder){
    this.noticeForm = fb.group({
      title:['', [Validators.required]],
      date:['', [Validators.required]],
      category:['', [Validators.required]],
      description:['', [Validators.required]]
    })
  }

  ngOnInit(){
    this.loadNotices();
  }

  loadNotices(){
    this.apiService.getNotices().subscribe({
      next:(response:any)=>{
        this.noticeArray.set(response.data);
      },
      error:(error)=>{
        console.error(error);
      }
    })
  }

  submitForm(){

    if(this.isEdit()){

      this.apiService.updateNotice(this.noticeForm.value,this.noticeId()).subscribe({

        next:(response:any)=>{
          alert(response.message);
          this.loadNotices();
        },
        error:(error)=>{
          console.error(error);
        }
      })
    }
    else{
      this.noticeForm.get('date')?.setValue(new Date()); //setting date value, as we're not setting 
      // in form
      this.apiService.createNotice(this.noticeForm.value).subscribe({
        next:(response:any)=>{
          alert(response.message);
          this.loadNotices();
        },
        error:(error)=>{
          console.error(error);
        }
      })
    }
  }

  editForm(notice:any){

    this.noticeId.set(notice._id);
    console.log(this.noticeId);
    this.isEdit.set(true);

    this.noticeForm.patchValue({
      title:notice.title,
      description:notice.description,
      category:notice.category,
      date:notice.date
    })
  }

  deleteNotice(id:any){
    this.apiService.deleteNotice(id).subscribe({
      next:(response:any)=>{
        alert(response.message);
        this.loadNotices();
      },
      error:(error)=>{
        console.error(error);
      }
    })
    
  }

}

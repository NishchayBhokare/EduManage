import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule, formatDate } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-events-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './events-dashboard.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './events-dashboard.scss'
})
export class EventsDashboard {
  apiService = inject(Api);
  eventArray = signal<any>([]);
  isEdited = signal<boolean>(false);
  eventId = signal<any>('');

  ngOnInit(){
    this.loadEvents();
  }

  eventForm:FormGroup;
  constructor(private fb:FormBuilder){
    this.eventForm = fb.group({
      title:['', [Validators.required]],
      date:['', [Validators.required]],
      time:['', [Validators.required]],
      location:['', [Validators.required]], 
      shortDescription:['', [Validators.required]],
      description:['', [Validators.required]]
    })
  }


  loadEvents(){
    this.apiService.getEvents().subscribe({
      next:(response:any)=>{

        if(response && response['status']=='Y'){
          
          response.data.forEach((obj:any)=>{ //we can use for each also, it will update array in place.
            obj['time'] = formatDate(obj.date, 'HH:mm', 'en-US');
          });
          
          this.eventArray.set(response.data);
          
        }
      },
      error:(error)=>{
        console.error(error);
      }
    })
    
  }

  submitForm(){

    if(this.isEdited()){
      // console.log(this.eventId);

      this.apiService.editEvent({
        title:this.eventForm.value.title,
        description:this.eventForm.value.description,
        shortDescription:this.eventForm.value.shortDescription,
        location:this.eventForm.value.location,
        date:this.eventForm.value.date
      }, this.eventId()).subscribe({
        next:(response:any)=>{
          if(response && response['status']=='Y'){
            alert(response.message);
            this.loadEvents();
          }
        },
        error:(error)=>{
          console.error(error);
        }
      })
    }
    else{
      this.addEvent();
    }
  }

  addEvent(){
   
    this.apiService.createEvent(this.eventForm.value).subscribe({
      next:(response:any)=>{
        if(response && response['status']=='Y'){
          alert(response.message);
          this.loadEvents();
          this.eventForm.reset();
        }
      },
      error:(error)=>{
        this.eventForm.reset();
        console.error(error);
      }
    })
  }


  editEvent(event:any){
    this.eventId.set(event._id);
    this.isEdited.set(true);

    this.eventForm.patchValue({
      'title':event.title,
      'date':formatDate(event.date, 'yyyy-MM-dd', 'en-US'),
      'location':event.location,
      'time':event.time,
      'shortDescription':event.shortDescription,
      'description':event.description 
    })
  }

  deleteEvent(id:any){
    this.apiService.deleteEvent(id).subscribe({
      next:(response:any)=>{
        alert(response.message);
        this.loadEvents();
      },
      error:(error)=>{
        console.error(error);
      }
    })
  }
  
} 

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-events',
  imports: [CommonModule],
  templateUrl: './events.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './events.scss'
})
export class Events {
  eventArray = signal<any>([]);
  selectedEvent = signal<any>({
    title:'',
    description:'',
    shortDescription:'',
    date:'',
    location:''
  })
  constructor(private apiService:Api){}

  ngOnInit(){
    window.scrollTo(0,0);

    this.apiService.getEvents().subscribe({
      next:(response:any)=>{
        this.eventArray.set(response.data);
      },
      error:(error)=>{
        console.error(error);
      }
    });
  }

  onSelectEvent(event:any){
    this.selectedEvent.set(event);
  }

}

import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Api } from '../../../services/api';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-events',
  imports: [CommonModule, RouterLink],
  templateUrl: './events.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './events.scss'
})
export class Events {
  
  ngOnInit(){
    this.getEvents();
  }
  
  apiService = inject(Api)
  events = signal<any>([]);

  getEvents(){

    this.apiService.getEvents().subscribe({
      next:(response:any)=>{

        if(response && response['status']=='Y'){
          this.events.set(response.data);
        }
        // console.log(this.events());
      },
      error:(error:any)=>{
        console.error(error);
      }
    })
  }
}

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-teachers',
  imports: [],
  templateUrl: './teachers.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './teachers.scss'
})
export class Teachers {
  teacherArray = signal<any>([]);
  constructor(private apiService:Api){}
  ngOnInit(){
    this.apiService.getTeachers().subscribe({
      next:(response:any)=>{
        this.teacherArray.set(response.data);
      },
      error:(error)=>{
        console.error(error);
      }
    })
  }
}

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notices',
  imports: [CommonModule],
  templateUrl: './notices.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './notices.scss'
})
export class Notices {
  noticeArray = signal<any>([]);
  selectedNotice = {
    title:'',
    description:'',
    date:'',
    category:''
  }

  constructor(private apiService:Api){};

  ngOnInit(){

    this.apiService.getNotices().subscribe({
      next:(response:any)=>{
        this.noticeArray.set(response.data);
        // console.log(response.data);
      }
    })
  }

  onSelectedNotice(notice:any){
    this.selectedNotice = notice;
    console.log("slkdfdfl",this.selectedNotice.category)
  }
}

import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Api } from '../../../services/api';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-notice',
  imports: [RouterLink],
  templateUrl: './notice.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './notice.scss'
})
export class Notice {

  ngOnInit(){
    this.getNotices();
  }
  
  apiService = inject(Api);
  notices = signal<string>('');

  getNotices(){
    this.apiService.getNotices().subscribe({
      next:(response:any)=>{

        if(response && response['status']==='Y'){

          // let noticeArry = signal<any[]>([]);
          let noticeArray:any= [];

          response.data.map((obj:any)=>{

            // noticeArry.update((arr)=>{ //no need to use signal for noticeArray.
            //   return [...arr,obj.title];
            // });

            noticeArray.push(obj.title);
          });

          // this.notices.set(noticeArry().join(', ')); 
          this.notices.set(noticeArray.join(', '));

          console.error(this.notices());
        }
      },
      error:(error)=>{
        console.log(error);
      }
    })
  }
}

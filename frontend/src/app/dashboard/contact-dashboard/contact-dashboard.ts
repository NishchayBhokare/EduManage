import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-dashboard',
  imports: [CommonModule],
  templateUrl: './contact-dashboard.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './contact-dashboard.scss'
})
export class ContactDashboard {

  apiService = inject(Api);
  contactArray = signal<any>([]);
  selectedContact = {
    name:'',
    email:'',
    phone:null, 
    subject:'',
    message:''
  }

  ngOnInit(){
    this.getContact();
  }

  getContact(){
    this.apiService.getContacts().subscribe({
      next:(response:any)=>{
        
        if(response && response['status']=='Y'){
          this.contactArray.set(response.data);
        }
      },
      error:(error)=>{
        console.error(error);
      }
    })
  }

  onContactClick(contact:any){
    this.selectedContact = contact;
  }

  onDeleteContact(contact:any){
  
    this.apiService.deleteContact(contact._id).subscribe({
      next:(response:any)=>{
        if(response && response['status']=='Y'){
          alert(response.message);
          this.getContact();
        }
      },

      error:(error)=>{
        console.error(error);
      }
    })
  }
}

import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Api } from '../../services/api';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './contact-form.scss'
})
export class ContactForm {
  apiService = inject(Api); //in this way also we can import depencies.
  fb = inject(FormBuilder);

  contactForm:FormGroup;

  constructor(){
    this.contactForm = this.fb.group({
      name:['', Validators.required],
      email:['',[Validators.required, Validators.email]],
      phone:['', Validators.required],
      subject:['', Validators.required],
      message:['', Validators.required]
    })
  }

  submitForm(){
    this.createContact();
  }

  createContact(){
    console.log(this.contactForm.value);
    
    this.apiService.createContact(this.contactForm).subscribe({
      next:(response:any)=>{
        if(response && response.status == 'Y'){
          alert(response.message);
          this.contactForm.reset();
        }
      },
      error:(error)=>{
        alert('Some error occured, try again later');
        console.error(error);
      }
    })
  }



}

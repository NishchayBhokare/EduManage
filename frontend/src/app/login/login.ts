import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../services/api';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './login.scss'
})
export class Login {
  loginForm:FormGroup;

  constructor(private fb:FormBuilder, private authService:Auth, private router:Router){
    this.loginForm = fb.group({
      email:['',[Validators.required, Validators.email]],
      password:['',[Validators.required]]
    })
  }


  onLogin(){
    
    this.authService.login(this.loginForm.value?.email, this.loginForm.value?.password).subscribe({
      next:(response:any)=>{
        
        if(response && response['status']=='Y'){
          alert(response.message);
          const token = response?.token;
          const user =  response?.user;
          if(token){
            localStorage.setItem('token',token);
            localStorage.setItem('user',JSON.stringify(user)); //we're getting object, so convering it into string.
            this.router.navigate(['/dashboard']);
          }
        }
      }
    })
  }

}

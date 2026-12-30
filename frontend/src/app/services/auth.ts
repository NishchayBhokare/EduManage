import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';

@Service()
export class Auth { 
    
    http = inject(HttpClient);
    router = inject(Router);

    login(email:string,password:string){
        return this.http.post(`${environment.apiUrl}/auth/login`,{email,password});
    }

    logout(){
        localStorage.removeItem('token');
        this.router.navigate(['/']);
    }

    isLoggedIn():boolean{
        if(localStorage.getItem('token'))
            return true;
        return false;
    }

    getToken():string|null{
        return localStorage.getItem('token');
    }
}

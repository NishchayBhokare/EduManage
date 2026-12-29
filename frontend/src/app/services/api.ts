import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';

@Service()
export class Api {

    http = inject(HttpClient);
    
    
    getNotices(){
        return this.http.get(`${environment.apiUrl}/notices`);
    }

    getEvents(){
        return this.http.get(`${environment.apiUrl}/events`);
    }

    getGallery(){
        return this.http.get(`${environment.apiUrl}/gallery`);
    }

    getTeachers(){
        return this.http.get(`${environment.apiUrl}/teacher`);
    }
}

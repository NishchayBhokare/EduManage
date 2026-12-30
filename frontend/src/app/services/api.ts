import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { FormGroup } from '@angular/forms';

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

    createContact(contactForm:FormGroup){
        return this.http.post(`${environment.apiUrl}/contact`, contactForm.value);
    }

    getContacts(){
        return this.http.get(`${environment.apiUrl}/contact`);
    }

    deleteContact(id:any){
        return this.http.delete(`${environment.apiUrl}/contact/${id}`);
    }

    createGallery(gallery:any){
        return this.http.post(`${environment.apiUrl}/gallery`, gallery);
    }

    deleteGallery(id:any){
        return this.http.delete(`${environment.apiUrl}/gallery/${id}`);
    }

    editGallery(gallery:any){
        return this.http.put(`${environment.apiUrl}/gallery/${gallery._id}`,gallery)
    }
}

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

    createEvent(event:any){
        return this.http.post(`${environment.apiUrl}/events`, event);
    }

    createNotice(notice:any){
        return this.http.post(`${environment.apiUrl}/notices`, notice);
    }

    deleteGallery(id:any){
        return this.http.delete(`${environment.apiUrl}/gallery/${id}`);
    }

    deleteEvent(id:any){
        return this.http.delete(`${environment.apiUrl}/events/${id}`);
    }

    editGallery(gallery:any, id:any){
        return this.http.put(`${environment.apiUrl}/gallery/${id}`,gallery)
    }
    
    editEvent(event:any, id:any){
        return this.http.put(`${environment.apiUrl}/events/${id}`, event);
    }

    updateNotice(notice:any, id:any){
        return this.http.put(`${environment.apiUrl}/notices/${id}`, notice);
    }

    deleteNotice(id:any){
        return this.http.delete(`${environment.apiUrl}/notices/${id}`);
    }

    
}

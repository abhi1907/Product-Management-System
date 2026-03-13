import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  API = "http://localhost:5000/api/users"

  constructor(private http:HttpClient){}

  login(data:any){
    return this.http.post(`${this.API}/login`, data)
  }

  register(data:any){
    return this.http.post(`${this.API}/register`,data)
  }
}

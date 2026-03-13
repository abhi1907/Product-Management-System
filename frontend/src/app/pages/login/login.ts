import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {

  username = ""
  password = ""

  constructor(private api:ApiService, private router:Router){}

  ngOnInit(){

    const token = localStorage.getItem("token")

    if(token){
      this.router.navigate(['/dashboard'])
    }

  }

  login(){

    if(!this.username || !this.password){
      alert("Please enter username and password")
      return
    }

    this.api.login({
      username:this.username,
      password:this.password
    }).subscribe({

      next:(res:any)=>{

        if(res.token){
          localStorage.setItem("token",res.token)
          this.router.navigate(['/dashboard'])
        }

      },

      error:(err)=>{
        console.log(err)
        alert(err.error?.message || "Login failed")
      }

    })

  }

}
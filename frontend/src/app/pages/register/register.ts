import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { Router, RouterModule } from '@angular/router';

@Component({
 selector:'app-register',
 standalone:true,
 imports:[FormsModule,RouterModule],
 templateUrl:'./register.html',
 styleUrls: ['./register.css']
})
export class RegisterComponent{

 username=""
 password=""

 constructor(private api:ApiService, private router:Router){}

register(){

  if(!this.username || !this.password){
    alert("Please enter username and password")
    return
  }

  this.api.register({
    username: this.username,
    password: this.password
  }).subscribe({

    next:(res:any)=>{

      alert("Registration successful")

      // clear form
      this.username = ""
      this.password = ""

      // redirect to login
      this.router.navigate(['/'])

    },

    error:(err)=>{
      console.log(err)
      alert("Registration failed")
    }

  })

}
}
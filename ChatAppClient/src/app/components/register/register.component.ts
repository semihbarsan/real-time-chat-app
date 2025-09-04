import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { RegisterModel } from '../../models/register.model';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
registerModel :RegisterModel =new RegisterModel();

constructor(private http: HttpClient,
   private router: Router
){}
setImage(event:any){
  console.log(event);
  this.registerModel.file = event.target.files[0];
}
register(){
  const formData = new FormData();
  formData.append("name", this.registerModel.name);
  formData.append("file", this.registerModel.file, this.registerModel.file.name);

  this.http.post("http://localhost:5196/api/Auth/Register",formData).subscribe(res=>{
    localStorage.setItem("accesToken", JSON.stringify(res));
    this.router.navigateByUrl("/");
  });
}
}

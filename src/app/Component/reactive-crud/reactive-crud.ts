import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-reactive-crud',
  imports: [ReactiveFormsModule,AsyncPipe],
  templateUrl: './reactive-crud.html',
  styleUrl: './reactive-crud.css',
})
export class ReactiveCrud {

  formdata: FormGroup = new FormGroup({
    userId: new FormControl(0),
    emailId: new FormControl(""),
    password: new FormControl(""),
    fullName: new FormControl(""),
    mobileNo: new FormControl("")
  })

userlist$: Observable<any[]>;
constructor(){
this.userlist$=this.http.get<any[]>("https://api.freeprojectapi.com/api/GoalTracker/getAllUsers");
}

  http = inject(HttpClient);

  OnsaveData() {
    const Sdata = this.formdata.value;
    this.http.post("https://api.freeprojectapi.com/api/GoalTracker/register", Sdata).subscribe({
      next: (response: any) => {
        alert("Data created successfuly");
      },
      error: (error: any) => {
        alert(error);
      }
    })
  }

Onedit(item:any){
 this.formdata= new FormGroup({
    userId: new FormControl(item.userId),
    emailId: new FormControl(item.emailId),
    password: new FormControl(item.password),
    fullName: new FormControl(item.fullName),
    mobileNo: new FormControl(item.mobileNo)
})
}


}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {

  CourseName:string="Angular 20";
  Rollno:number=222;

constructor() {
    setTimeout(() => {
    this.Rollno=666;
  }, 1000);
  
}
ShowAlert(){
  alert("Welcome to angular 20");
}
}

import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crud',
  imports: [FormsModule],
  templateUrl: './crud.html',
  styleUrl: './crud.css',
})
export class Crud implements OnInit{

PhotoList:any[]=[];
  http=inject(HttpClient);


newhttp :any=
 {
    "albumId": 0,
    "id": 0,
    "title": "",
    "url": "",
    "thumbnailUrl": ""
  }


ngOnInit(): void {
  this.GetAllPhotos();
}

OnEdit(data:any){
this.newhttp=data;
}
  GetAllPhotos(){
   
    this.http.get("https://jsonplaceholder.typicode.com/photos").subscribe((result:any)=>{
this.PhotoList=result;
    })
  }

  OnSave(){
    this.http.post("https://jsonplaceholder.typicode.com/photos",this.newhttp).subscribe((Response:any)=>{
      alert("Api data saved successfully");
        this.GetAllPhotos();
    })
  }

Onupdate(){
  this.http.put("https://jsonplaceholder.typicode.com/photos/"+this.newhttp.id,this.newhttp).subscribe((Response=>{
    alert("Data update successfully");
      this.GetAllPhotos();
  }))
}
OnDelete(data:any){
   this.http.delete("https://jsonplaceholder.typicode.com/photos/"+data.id).subscribe((Response=>{
    alert("Data update successfully");
      this.GetAllPhotos();
  }))
}



}

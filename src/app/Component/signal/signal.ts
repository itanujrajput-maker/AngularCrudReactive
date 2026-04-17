import { Component, signal } from '@angular/core';
import { single, Subject } from 'rxjs';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class Signal {

  CourseName = signal("20");

  Courseduration = signal<string>("2 months");
  CityList = signal<string[]>(['Nagpur', 'mumbai'])
  sudentobj = signal<any>({
    Class: 'Anuj',
    Subject: 'ABC'
  })

  ChangeDuration() {
    this.Courseduration.set("40");
  }
  ChangeCity(city: string) {
    this.CityList.update((old: string[]) => [...old, city])
  }

  Changeobj() {
this.sudentobj.update((oldobj:any)=>({oldobj,Subject:'GGG'}))
  }
}

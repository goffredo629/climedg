import { Component, OnInit } from '@angular/core';
// http://localhost:4200/

// import Map from 'ol/Map';
// import View from 'ol/View';
// import TileLayer from 'ol/layer/Tile';
// import OSM from 'ol/source/OSM';
// import { transform } from 'ol/proj';

// import {
//   trigger,
//   state,
//   style,
//   animate,
//   transition,
//   // ...
// } from '@angular/animations';

import { ChildrenOutletContexts, RouterOutlet } from '@angular/router';
// import { slideInAnimation } from './animations';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  
  // animations: [
  //   slideInAnimation
  //   // animation triggers go here
  // ]
})
export class AppComponent implements OnInit {
  // title = 'climed_a16';

  constructor(private contexts: ChildrenOutletContexts) {}

  getRouteAnimationData() {
    return this.contexts.getContext('primary')?.route?.snapshot?.data?.['animation'];
  }

  ngOnInit(): void {}
  
}

import { Component, OnInit } from '@angular/core';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { transform } from 'ol/proj';


import { ChildrenOutletContexts, RouterOutlet } from '@angular/router';

@Component({
  selector: 'map-cmp',
  templateUrl: './mapCmp.component.html',
  styleUrls: ['./mapCmp.component.scss']
})

export class MappaComponent implements OnInit {

  map1 = new Map({});    //mappe
  map2 = new Map({});
  map3 = new Map({});

  myview = new View({
    center: transform([12, 42], 'EPSG:4326', 'EPSG:3857'),
    zoom: 6,
  });

  ngOnInit(): void {
    this.map1 = new Map({
      view: this.myview,
      layers: [new TileLayer({ source: new OSM(), }),],
      target: 'map1',
    });

    this.map2 = new Map({
      view: this.myview,
      layers: [new TileLayer({ source: new OSM(), }),],
      target: 'map2',
    });

    this.map3 = new Map({
      view: this.myview,
      layers: [new TileLayer({ source: new OSM(), }),],
      target: 'map3',
    });
  }
}


// export class MappaComponent implements OnInit {
//   public map!: Map

//   ngOnInit(): void {
//     this.map = new Map({
//       layers: [
//         new TileLayer({
//           source: new OSM(),
//         }),
//       ],
//       target: 'map',
//       view: new View({
//         center: [0, 0],
//         zoom: 2,
//         maxZoom: 18,
//       }),
//     });
//   }
// }
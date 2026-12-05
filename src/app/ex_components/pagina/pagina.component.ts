import { Component, OnInit } from '@angular/core';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { transform } from 'ol/proj';

@Component({
  selector: 'app-pagina',
  templateUrl: './pagina.component.html',
  styleUrls: ['./pagina.component.scss']
})
export class PaginaComponent {
  //mappe
  map1 = new Map({});
  map2 = new Map({});
  
  myview = new View({
    center: transform([12, 42], 'EPSG:4326', 'EPSG:3857'),
    zoom: 4,
  });
  
  ngOnInit(): void {
    this.map1 = new Map({
      view: this.myview,
      layers: [new TileLayer({ source: new OSM(), }),]
    });
  
    this.map2 = new Map({
      view: this.myview,
      layers: [new TileLayer({ source: new OSM(), }),]
    });
  }
  
}

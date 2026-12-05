import { Component, inject } from '@angular/core';
import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { map } from 'rxjs/operators';

import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { transform } from 'ol/proj';
// import { ObsMapsService } from '../services/obs-maps.service';


@Component({
  selector: 'app-my-dash',
  templateUrl: './my-dash.component_copy.html',
  styleUrls: ['./my-dash.component.scss']
})
export class MyDashComponent {
  private breakpointObserver = inject(BreakpointObserver);

  // constructor( private obsmapsservice: ObsMapsService) { }

  /** Based on the screen size, switch from standard to one column per row */
  cards = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    // map(({ matches }) => {
    //   if (matches) {
    //     return [
    //       { title: 'Card 1', cols: 1, rows: 1 },
    //       { title: 'Card 2', cols: 1, rows: 1 },
    //       { title: 'Card 3', cols: 1, rows: 1 },
    //       // { title: 'Card 4', cols: 1, rows: 1 }
    //     ];
    //   }

    //   return [
    //     { title: 'Card 1', cols: 1, rows: 1 },
    //     { title: 'Card 2', cols: 1, rows: 1 },
    //     { title: 'Card 3', cols: 2, rows: 1 },
    //     // { title: 'Card 4', cols: 1, rows: 1 }
    //   ];
    // })
  );

  //mappe
  map1 = new Map({});
  map2 = new Map({});
  map3 = new Map({});

  myview = new View({
    center: transform([12, 42], 'EPSG:4326', 'EPSG:3857'),
    zoom: 4,
  });

  ngOnInit(): void {
    // this.map1 = new Map({
    //   view: this.myview,
    //   layers: this.obsmapsservice.getMapObs(),      // layers: [new TileLayer({ source: new OSM(), }),],
    //   target: 'map1',
    // });

    // this.map2 = new Map({
    //   view: this.myview,
    //   layers: this.obsmapsservice.getMapMod(), //[new TileLayer({ source: new OSM(), }),],
    //   target: 'map2',
    // });

    // this.map3 = new Map({
    //   view: this.myview,
    //   layers: this.obsmapsservice.getMapFut(),  //[new TileLayer({ source: new OSM(), }),],
    //   target: 'map3',
    // });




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

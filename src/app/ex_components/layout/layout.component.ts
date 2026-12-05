import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { Component, OnInit } from '@angular/core';
import { ISelectData } from '../../interfacce';
import { ObsMapsService } from '../../services/obs-maps.service';

import olMap from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
// import ImageWMS from 'ol/source/ImageWMS';
// import ImageLayer from 'ol/layer/Image';
import OSM from 'ol/source/OSM';
import { transform } from 'ol/proj';

//NOTA: utilizza ObsMapsService ma NON funziona bene (le mappe sfarfallano)

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  cols = '3';

  displayMap = new Map([
    [Breakpoints.XSmall, '1'],
    [Breakpoints.Small, '1'],
    [Breakpoints.Medium, '3'],
    [Breakpoints.Large, '3'],
    [Breakpoints.XLarge, '3']
  ]);
  
  constructor( private breapointObserver: BreakpointObserver, 
               private obsmapsservice: ObsMapsService) {
                
    breapointObserver.observe([Breakpoints.XSmall, Breakpoints.Small, Breakpoints.Medium,
                               Breakpoints.Large, Breakpoints.XLarge]).subscribe(result => {
      for (const query of Object.keys(result.breakpoints)) {
        if (result.breakpoints[query]) {
          this.cols = this.displayMap.get(query) as string
        }
      }
    })
  }

  grandezza = 'GRANDEZZE.Mean temperature'
  sottotitoloObs = 'MAPPE.Observations'
  scenarioObs = 'MAPPE.Reference Scenario'
  sottotitoloMods = 'MAPPE.Climate models'
  scenarioMods = 'MAPPE.Reference Scenario'
  sottotitoloModFut = 'MAPPE.Climate models'
  scenarioModFut = 'MAPPE.Future forecast'
  
  longText = `Temperature elevate rappresentano un fattore di 
  rischio per il management quotidiano dell’energia 
  poiché causano una diminuzione dell’efficienza nel 
  processo di raffreddamento delle centrali, 
  riducono il trasporto della rete di trasmissione 
  e distribuzione`;

  ArchiviObs: ISelectData[] = [            //archivi osservazioni
    { value: '1', viewValue: 'E-OBS', fieldValue: '' },
    { value: '2', viewValue: 'MESAN', fieldValue: '' }];
  indArchivioObs: string= '1'
  curArchivioObs: string = this.ArchiviObs[Number(this.indArchivioObs) - 1].viewValue

  PeriodiObs: ISelectData[] = [           //periodi x archivi osservazioni (ref)
    { value: '1', viewValue: '1961-1990', fieldValue: '' },
    { value: '2', viewValue: '1971-2000', fieldValue: '' }];
  indPeriObs: string= '2'
  curPeriObs: string=  this.PeriodiObs[Number(this.indPeriObs) - 1].viewValue

  Stagioni: ISelectData[] = [             //stagione rappresentata
    { value: '1', viewValue: 'Year', fieldValue: '' },
    { value: '2', viewValue: 'Winter', fieldValue: '' },
    { value: '3', viewValue: 'Springtime', fieldValue: '' },
    { value: '4', viewValue: 'Summer', fieldValue: '' },
    { value: '5', viewValue: 'Autumn', fieldValue: '' }];
  indStagione: string= '1'
  curStag: string= this.Stagioni[Number(this.indStagione) - 1].viewValue

  ArchiviMods: ISelectData[] = [     //archivi modelli
    { value: '1', viewValue: 'Euro-CORDEX', fieldValue: '' },
    { value: '2', viewValue: 'Med-CORDEX', fieldValue: '' },
    { value: '3', viewValue: 'ENSEMBLES', fieldValue: '' }];
  indArchivioMods: string = '1'
  curArchivioMods: string = this.ArchiviMods[(Number(this.indArchivioMods) - 1)].viewValue

  ScenEmis: ISelectData[] = [       // Scenario emissivo
    { value: '1', viewValue: 'RCP 8.5', fieldValue: '' },
    { value: '2', viewValue: 'RCP 4.5', fieldValue: '' },
    { value: '3', viewValue: 'RCP 2.6', fieldValue: '' }];
  indScenEmis: string= '1'
  curScenEmis: string= this.ScenEmis[Number(this.indScenEmis) - 1].viewValue

  TipoRepsMods: ISelectData[] = [       //tipo di rappresentazione Value/Bias
    { value: '1', viewValue: 'Value', fieldValue: '' }, // x Modelli - periodo ref
    { value: '2', viewValue: 'Bias', fieldValue: '' }
  ];
  indTipoRepsMods: string= '1'
  curTipoRepsMods: string= this.TipoRepsMods[Number(this.indTipoRepsMods) - 1].viewValue

  PeriodiFut: ISelectData[] = [             //periodi futuro
    { value: '1', viewValue: '2021-2050', fieldValue: '' },
    { value: '2', viewValue: '2041-2070', fieldValue: '' },
    { value: '2', viewValue: '2071-2100', fieldValue: '' }
  ];
  indPeriFut: string= '1'
  curPeriFut: string=  this.PeriodiFut[Number(this.indPeriFut) - 1].viewValue

  TipoRepsModFut: ISelectData[] = [       //tipo di rappresentazione Value/Anomalia
    { value: '1', viewValue: 'Value', fieldValue: '' },   // x Modelli - futuro
    { value: '2', viewValue: 'Anomalia', fieldValue: '' }
  ];
  indTipoRepsModFut: string= '1'
  curTipoRepsModFut: string= this.TipoRepsModFut[Number(this.indTipoRepsModFut) - 1].viewValue 

  onSelezArchvioObs(indice: string) {    
    this.indArchivioObs = indice
    this.curArchivioObs = this.ArchiviObs[(Number(this.indArchivioObs) - 1)].viewValue
  }

  onSelezPeriodo(indice: string) {    
    this.indPeriObs = indice
    this.curPeriObs = this.PeriodiObs[(Number(this.indPeriObs) - 1)].viewValue
  }

  onSelezStagione(indice: string) {    
    this.indStagione = indice
    this.curStag = this.Stagioni[(Number(this.indStagione) - 1)].viewValue
  }
  
  onSelezArchvioMod(indice: string) {    // window.alert(`You just selected ${this.indArchivioMods}! ${this.curArchivioMods} `); 
    this.indArchivioMods = indice
    this.curArchivioMods = this.ArchiviMods[(Number(this.indArchivioMods) - 1)].viewValue
  }

  onSelezScenEmis(indice: string) {    
    this.indScenEmis = indice
    this.curScenEmis = this.ScenEmis[(Number(this.indScenEmis) - 1)].viewValue
  }

  onSelezTipoRepsMods(indice: string) {    
    this.indTipoRepsMods = indice
    this.curTipoRepsMods = this.TipoRepsMods[(Number(this.indTipoRepsMods) - 1)].viewValue
  }

  onSelezPeriodoFut(indice: string) {    
    this.indPeriFut = indice
    this.curPeriFut = this.PeriodiFut[(Number(this.indPeriFut) - 1)].viewValue
  }

  onSelezTipoRepsModFut(indice: string) {    
    this.indTipoRepsModFut = indice
    this.curTipoRepsModFut= this.TipoRepsModFut[Number(this.indTipoRepsModFut) - 1].viewValue 
  }

  //mappe
  mapobs = new olMap({});
  mapmod = new olMap({});
  mapfut = new olMap({});

  myview = new View({
    center: transform([12, 42], 'EPSG:4326', 'EPSG:3857'),
    zoom: 5,
  });

  ngOnInit(): void {
    // var mapObs = new ol.Map({target: $scope.mappaObs, layers: layersObs, view: view});
    this.mapobs = new olMap({
      view: this.myview,
      layers: this.obsmapsservice.getMapObs(),      // layers: [new TileLayer({ source: new OSM(), }),],
      // target: 'map1',
    });

    this.mapmod = new olMap({
      view: this.myview,
      layers: this.obsmapsservice.getMapMod(), //[new TileLayer({ source: new OSM(), }),],
      // target: 'map2',
    });

    this.mapfut = new olMap({
      view: this.myview,
      layers: this.obsmapsservice.getMapFut(),  //[new TileLayer({ source: new OSM(), }),],
      // target: 'map3',
    });
  }


}

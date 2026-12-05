import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { Component, OnInit } from '@angular/core';
// import { ObsMapsService } from '../../services/obs-maps.service';
import { GlobalsServiceOld } from '../../services/globals.serviceold';
import { MatDialog } from '@angular/material/dialog';
import { IDialogData } from '../../interfacce'

import olMap from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import ImageWMS from 'ol/source/ImageWMS';
import ImageLayer from 'ol/layer/Image';
import OSM from 'ol/source/OSM';
import { transform, transformExtent } from 'ol/proj';
import {toStringHDMS} from 'ol/coordinate';
import {buffer} from 'ol/extent';


import {DialogGrafici} from '../../components/dialog-grafici/dialog-grafici'
@Component({
  selector: 'app-layout-tas',
  templateUrl: './layoutTas.component.html',
  styleUrls: ['./layoutTas.component.scss']
})
export class LayoutComponentTas implements OnInit {

  cols = '3';
  displayMap = new Map([[Breakpoints.XSmall, '1'], [Breakpoints.Small, '1'], [Breakpoints.Medium, '3'], [Breakpoints.Large, '3'], [Breakpoints.XLarge, '3']]);

  //mappe
  mapObs = new olMap({});
  mapMod = new olMap({});
  mapFut = new olMap({});
  extentGeosrv = [445262.4201875782, 4031037.179025634, 2223497.2780530876, 6446251.6874698335];  //extent servizio (da console geoserver)
  // extentItalia = transformExtent([11, 36, 12, 45], 'EPSG:4326', 'EPSG:3857');
  extentbuf = buffer(this.extentGeosrv, 100000);  //+buffer 100km

  // myview = new View({ center: transform([12, 42], 'EPSG:4326', 'EPSG:3857'), zoom: 5, extent: this.extentItalia});
  myview = new View({ center: transform([12, 42.5], 'EPSG:4326', 'EPSG:3857'), 
                      zoom: 5,
                      extent: this.extentbuf});

  grandezza = 'GRANDEZZE.Mean temperature'
  variabile = 'tas'
  qry_variabile = 't_med'  //nome variabile nel DB
  unita_di_misura = '°C'   //appare nel grafico del dialog

  workspace = this.globale.workspace
  urlGeoserver = this.globale.urlGeoserver
  
  sottotitoloObs = this.globale.sottotitoloObs
  scenarioObs = this.globale.scenarioObs
  sottotitoloMods = this.globale.sottotitoloMods
  scenarioMods = this.globale.scenarioMods
  sottotitoloModFut = this.globale.sottotitoloModFut
  scenarioModFut = this.globale.scenarioModFut
  
  longText = `Temperature elevate rappresentano un fattore di 
  rischio per il management quotidiano dell’energia 
  poiché causano una diminuzione dell’efficienza nel 
  processo di raffreddamento delle centrali, 
  riducono il trasporto della rete di trasmissione 
  e distribuzione`;

  ArchiviObs = this.globale.getArchiviObs()
  PeriodiObs = this.globale.getPeriodiObs()
  Stagioni = this.globale.getStagioni()
  ArchiviMods = this.globale.getArchiviMods()
  ScenEmis = this.globale.getScenEmis()
  TipoRepsMods = this.globale.getTipoRepsMods()
  PeriodiFut = this.globale.getPeriodiFut()
  TipoRepsModFut = this.globale.getTipoRepsModFut()

  getnomeLayerObs= this.globale.getnomeLayerObsStag
  getnomeLayerMod= this.globale.getnomeLayerMod
  getnomeLayerMod_std = this.globale.getnomeLayerMod_std
  getnomeLayerFut= this.globale.getnomeLayerFut
  getnomeLayerFut_std= this.globale.getnomeLayerFut_std

  indArchivioObs: string= '1'
  curArchivioObs: string = this.ArchiviObs[Number(this.indArchivioObs) - 1].viewValue

  indPeriObs: string= '2'
  curPeriObs: string=  this.PeriodiObs[Number(this.indPeriObs) - 1].viewValue

  indStagione: string= '1'
  curStag: string= this.Stagioni[Number(this.indStagione) - 1].viewValue

  indArchivioMods: string = '1'
  curArchivioMods: string = this.ArchiviMods[(Number(this.indArchivioMods) - 1)].viewValue

  indScenEmis: string= '1'
  curScenEmis: string= this.ScenEmis[Number(this.indScenEmis) - 1].viewValue

  indTipoRepsMods: string= '1'
  curTipoRepsMods: string= this.TipoRepsMods[Number(this.indTipoRepsMods) - 1].viewValue

  indPeriFut: string= '1'
  curPeriFut: string=  this.PeriodiFut[Number(this.indPeriFut) - 1].viewValue

  indTipoRepsModFut: string= '1'
  curTipoRepsModFut: string= this.TipoRepsModFut[Number(this.indTipoRepsModFut) - 1].viewValue
  

  constructor( private breapointObserver: BreakpointObserver, 
               private globale: GlobalsServiceOld,
               private dialog: MatDialog) { 
              //  private obsmapsservice: ObsMapsService) {

    breapointObserver.observe([Breakpoints.XSmall, Breakpoints.Small, Breakpoints.Medium,
                               Breakpoints.Large, Breakpoints.XLarge]).subscribe(result => {
      for (const query of Object.keys(result.breakpoints)) {
        if (result.breakpoints[query]) {
          this.cols = this.displayMap.get(query) as string
        }
      }
    })
  }


  ngOnInit(): void {

    // var mapObs = new ol.Map({target: $scope.mappaObs, layers: layersObs, view: view});
    this.mapObs = new olMap({ view: this.myview, layers: this.layersObs,      // layers: [new TileLayer({ source: new OSM(), }),],
      // target: 'map1',
    });
    this.mapMod = new olMap({ view: this.myview, layers: this.layersMod,
      // target: 'map2',
    });
    this.mapFut = new olMap({ view: this.myview, layers: this.layersFut,
      // target: 'map3',
    });
    // this.mapObs.setExtent(extents[event.target.id])

    this.mapFut.on('singleclick', (evt) => {
      const viewResolution = this.myview.getResolution();
      const Projection = this.myview.getProjection();
      const url = this.source_wmsRegioni_fut.getFeatureInfoUrl(
        evt.coordinate,
        viewResolution!,
        Projection, //'EPSG:3857',
        {INFO_FORMAT: 'text/plain', 'propertyName': 'Nome'}
      );
      const tipoReps_xdialog= this.TipoRepsModFut[Number(this.indTipoRepsModFut) - 1].fieldValue
      if (url) {        // console.log(url)
        fetch(url)
          .then((response) => response.text())
          .then((data) => {
            let pos= data.indexOf("Nome");
            let nomeregione = data.substr(pos + 7);                  // console.log('nomeregione',nomeregione)
            pos= nomeregione.indexOf("------");
            let regione = nomeregione.substr(0, pos-2);              // window.alert(`hai cliccato su ${regione}`)
            let datiRegione = {
              grandezza: this.qry_variabile,       
              regione: regione, 
              nomestagione: this.Stagioni[Number(this.indStagione) - 1].fieldValue,
              scenario: this.curScenEmis,
              periodo: this.curPeriFut,
              tiporep: tipoReps_xdialog,  // Absolute/Anomaly
              myunimis: this.unita_di_misura,
              nomeArchivioObs: this.curArchivioObs,
            }
            // console.log(datiRegione)
            this.openDialogGrafici(datiRegione)

          });
      }
    });
  }

  // openDialogGrafici(data: IDialogData): void {
  //   console.log('openDialogGrafici data',data)
  //   // const wiW = window.innerWidth
  //   // // const heightDialog =(wiW < 700) ? '1000px' : '800px'
  //   console.log('window.innerWidth',window.innerWidth)
  //   const data2= {...data, graphWidth: window.innerWidth*0.7, graphHeight: 300}
  //   console.log('openDialogGrafici data2',data2)
  //   const dialog = this.dialog.open(DialogGrafici, { width: '1000px', height: '800px', data: data });
  //   dialog.afterClosed().subscribe(result => { console.log('The dialog was closed'); });
  // }
  openDialogGrafici(data: IDialogData): void {
    console.log('openDialogGrafici data',data)
    // console.log('window.innerWidth',window.innerWidth)
    const dlgWith = window.innerWidth * 0.7           //dimensioni dialogo
    const dlgHeight = (dlgWith < 750) ? 1000 : 800  
    const grWidth = dlgWith -100                      //dimensioni grafico
    const grHeight = 300
    const legendHeight =  (dlgWith < 750) ? 400 : 200
 
  //   translate.get('demo.greeting', {name: 'John'}).subscribe((res: string) => {
  //     console.log(res);
  // });
    
    const data2= {...data, graphWidth: grWidth, graphHeight: grHeight, legendHeight: legendHeight}
    // console.log('openDialogGrafici data2',data2)
    const dialog = this.dialog.open(DialogGrafici, { width: `${dlgWith}px`, height: `${dlgHeight}px`, data: data2 });
    dialog.afterClosed().subscribe(result => { console.log('The dialog was closed'); });
  }
  
  onSelezArchvioObs(indice: string) {    
    this.indArchivioObs = indice
    this.curArchivioObs = this.ArchiviObs[(Number(this.indArchivioObs) - 1)].viewValue
    let nomeLayer = this.getnomeLayerObs(this.variabile, this.indArchivioObs,this.indStagione,this.indPeriObs)
    this.wmsObs.getSource()?.updateParams({'LAYERS': nomeLayer});
  }

  onSelezPeriodo(indice: string) {    
    this.indPeriObs = indice
    this.curPeriObs = this.PeriodiObs[(Number(this.indPeriObs) - 1)].viewValue
    // console.log()
    let nomeLayer = this.getnomeLayerObs(this.variabile, this.indArchivioObs,this.indStagione,this.indPeriObs)
    console.log('PeriodiObs',this.PeriodiObs)
    // console.log('nomeLayer',nomeLayer)
    this.wmsObs.getSource()?.updateParams({'LAYERS': nomeLayer});
  }

  onSelezStagione(indice: string) {    
    this.indStagione = indice
    // this.curStag = this.Stagioni[(Number(this.indStagione) - 1)].viewValue
    const stag = this.Stagioni.filter(s => s.value === indice);
    this.curStag = stag[0]! && stag[0].viewValue
    const stagione = stag[0]! && stag[0].fieldValue
    let nomeLayer = this.getnomeLayerObs(this.variabile, this.indArchivioObs,stagione,this.indPeriObs)
    this.wmsObs.getSource()?.updateParams({'LAYERS': nomeLayer});
    //aggiorno anche le mappe pannello modelli
    let nomeLayermod = this.getnomeLayerMod(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriObs, this.indTipoRepsMods, this.indArchivioObs)
    this.wmsMod.getSource()?.updateParams({'LAYERS': nomeLayermod});
    let nomeLayermod_std = this.getnomeLayerMod_std(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriObs)
    this.wmsMod_std.getSource()?.updateParams({ 'LAYERS': nomeLayermod_std });
    //aggiorno anche le mappe pannello periodo futuro
    let nomeLayerfut = this.getnomeLayerFut(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriFut, this.indTipoRepsModFut)
    this.wmsFut.getSource()?.updateParams({'LAYERS': nomeLayerfut});
    let nomeLayerfut_std = this.getnomeLayerFut_std(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriFut)
    this.wmsFut_std.getSource()?.updateParams({'LAYERS': nomeLayerfut_std});
  }
  
  onSelezArchvioMod(indice: string) { 
    this.indArchivioMods = indice
    this.curArchivioMods = this.ArchiviMods[(Number(this.indArchivioMods) - 1)].viewValue
    let nomeLayermod = this.getnomeLayerMod(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriObs, this.indTipoRepsMods, this.indArchivioObs)
    this.wmsMod.getSource()?.updateParams({ 'LAYERS': nomeLayermod });

    let nomeLayermod_std = this.getnomeLayerMod_std(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriObs)
    this.wmsMod_std.getSource()?.updateParams({ 'LAYERS': nomeLayermod_std });
  }

  onSelezScenEmis(indice: string) {    
    this.indScenEmis = indice
    this.curScenEmis = this.ScenEmis[(Number(this.indScenEmis) - 1)].viewValue
    let nomeLayermod = this.getnomeLayerMod(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriObs, this.indTipoRepsMods, this.indArchivioObs)
    this.wmsMod.getSource()?.updateParams({'LAYERS': nomeLayermod});
    let nomeLayermod_std = this.getnomeLayerMod_std(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriObs)
    this.wmsMod_std.getSource()?.updateParams({'LAYERS': nomeLayermod_std});
    //aggiorno anche le mappe pannello periodo futuro
    let nomeLayerfut = this.getnomeLayerFut(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriFut, this.indTipoRepsModFut)
    this.wmsFut.getSource()?.updateParams({ 'LAYERS': nomeLayerfut });
    let nomeLayerfut_std = this.getnomeLayerFut_std(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriFut)
    this.wmsFut_std.getSource()?.updateParams({ 'LAYERS': nomeLayerfut_std });
  }

  onSelezTipoRepsMods(indice: string) {    //Valore/Bias
    this.indTipoRepsMods = indice
    this.curTipoRepsMods = this.TipoRepsMods[(Number(this.indTipoRepsMods) - 1)].viewValue
    let nomeLayermod = this.getnomeLayerMod(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriObs, this.indTipoRepsMods, this.indArchivioObs)
    this.wmsMod.getSource()?.updateParams({'LAYERS': nomeLayermod});

    this.wmsMod_std.setVisible(this.curTipoRepsMods == 'Value')
  }

  onSelezPeriodoFut(indice: string) {   
    this.indPeriFut = indice
    this.curPeriFut = this.PeriodiFut[(Number(this.indPeriFut) - 1)].viewValue
    let nomeLayerfut = this.getnomeLayerFut(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriFut, this.indTipoRepsModFut)
    this.wmsFut.getSource()?.updateParams({'LAYERS': nomeLayerfut});
    let nomeLayerfut_std = this.getnomeLayerFut_std(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriFut)
    this.wmsFut_std.getSource()?.updateParams({'LAYERS': nomeLayerfut_std});
  }

  onSelezTipoRepsModFut(indice: string) {     //Valore/Anomalia
    this.indTipoRepsModFut = indice
    this.curTipoRepsModFut= this.TipoRepsModFut[Number(this.indTipoRepsModFut) - 1].viewValue 
    let nomeLayerfut = this.getnomeLayerFut(this.variabile, this.indScenEmis, this.indArchivioMods, this.indStagione, this.indPeriFut, this.indTipoRepsModFut)
    this.wmsFut.getSource()?.updateParams({'LAYERS': nomeLayerfut});

    this.wmsFut_std.setVisible(this.curTipoRepsModFut == 'Value')
  }

  layer_osm_obs = new TileLayer({ source: new OSM() });
  layer_osm_mod = new TileLayer({ source: new OSM() });
  layer_osm_fut = new TileLayer({ source: new OSM() });
    
  wmsRegioni_obs = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni }})});
  wmsRegioni_mod = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni }})});
  source_wmsRegioni_fut = new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni }});
  wmsRegioni_fut = new ImageLayer({ opacity: 0.7, source: this.source_wmsRegioni_fut });
  
  wmsItalia_obs = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: {'LAYERS': this.layerStato} })});
  wmsItalia_mod = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: {'LAYERS': this.layerStato} })});
  wmsItalia_fut = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: {'LAYERS': this.layerStato} })});

  wmsObs = new ImageLayer({ opacity: 0.8, source: new ImageWMS({ url: this.urlGeoserver,
    params: { 'LAYERS': `${this.workspace}:${this.variabile}_obs_eobs_YEA_1971_2000_vabs` }
  })});
    
  wmsMod = new ImageLayer({ opacity: 0.8, source: new ImageWMS({ url: this.urlGeoserver,
    params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_YEA_1971_2000_vabs` }
  })});
  
  wmsMod_std = new ImageLayer({ opacity: 0.9, source: new ImageWMS({ url: this.urlGeoserver, 
    params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_yea_1971_2000_std` }
  })});

  wmsFut = new ImageLayer({ opacity: 0.8, source: new ImageWMS({ url: this.urlGeoserver,
    params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_YEA_2021_2050_vabs` }
  })});
  
  wmsFut_std = new ImageLayer({ opacity: 0.9, source: new ImageWMS({ url: this.urlGeoserver, 
    params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_yea_2021_2050_std` }
  })});

  layersObs = [this.layer_osm_obs, this.wmsRegioni_obs, this.wmsObs, this.wmsItalia_obs];
  layersMod = [this.layer_osm_mod, this.wmsRegioni_mod, this.wmsMod, this.wmsItalia_mod, this.wmsMod_std];
  layersFut = [this.layer_osm_fut, this.wmsRegioni_fut, this.wmsFut, this.wmsItalia_fut, this.wmsFut_std];
}

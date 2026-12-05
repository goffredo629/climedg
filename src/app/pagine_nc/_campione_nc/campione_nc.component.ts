import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { Component, OnInit } from '@angular/core';

import olMap from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import ImageWMS from 'ol/source/ImageWMS';
import ImageLayer from 'ol/layer/Image';
import OSM from 'ol/source/OSM';

import { GlobalsService } from '../../services/globals.service';
import { MatDialog } from '@angular/material/dialog';
import { IDialogData } from '../../interfacce'
import { DialogGrafici } from '../../components/dialog-grafici/dialog-grafici'
import { GlobalsNetcdfService } from 'src/app/services/globals_netcdf.service';

@Component({
  selector: 'gl-campione-nc',
  templateUrl: './campione_nc.component.html',  
  styleUrls: ['./campione_nc.component.scss']
})

// versione che utilizza servizio wms da store Netcdf con dimensione temporale (time per il periodo) (5 periodi: 2001_2020 2021_2040 2041_2060 2061_2080 2081_2100) 
// e stagione nel nome della variabile
// utilizza nuovo servizio globale per ottenere i nomi dei layer wms da store Netcdf
export class CampioneNcComponent implements OnInit {

  displayMap = new Map([[Breakpoints.XSmall, '1'], [Breakpoints.Small, '1'], [Breakpoints.Medium, '3'], [Breakpoints.Large, '3'], [Breakpoints.XLarge, '3']]);

  //mappe
  mapRianalisi = new olMap({});  //merida (usa variabileObs)                               //Alto Sinistra
  mapModRef23 = new olMap({});   //Ens sce (Ref2_1986-2005 o Ref3_2006-2019 3rcp)          //Alto Destra
  mapModRef1 = new olMap({});    //Ens Ref1_1971-2000 solo rcp8.5                          //Basso Sinistra
  mapModFut = new olMap({});     //Ens Fut1_2021-2050 Fut2_2041-2070 Fut3_2071-2100  3rcp  //Basso Destra

  myview = new View({
    center: this.globale.centroMappa,
    zoom: this.globale.init_zoom,
    extent: this.globale.extentbuf
  });

  grandezza = 'GRANDEZZE.Forest Fire Weather Index'
  variabile = 'FWI'
  lblvariabile = 'FWI'    //'Fwi'
  variabileObs = this.variabile
  qry_variabile = 'fwi'  //nome variabile nel DB
  unita_di_misura = ''   //appare nel grafico del dialog

  workspace = this.globale.workspace        //'CLIMED2'
  urlGeoserver = this.globale.urlGeoserver
  layerRegioni = this.globale.layerRegioni
  layerStato = this.globale.layerStato

  sottotitoloObs = this.globale.sottotitoloObs
  scenarioObs = this.globale.scenarioObs
  sottotitoloMods = this.globale.sottotitoloMods
  scenarioMods = this.globale.scenarioMods
  sottotitoloModFut = this.globale.sottotitoloModFut
  scenarioModFut = this.globale.scenarioModFut

  titoloDescrizione = 'TITOLO_DESCRIZIONE.fwi'
  descrizione = 'DESCRIZIONE.fwi';

  PeriodiOsservazioni = this.globaleNc.getPeriodiPassato_FWI()  //<!-- per FWI -->
  Stagioni = this.globale.getStagioni()
  ScenEmis = this.globale.getScenEmis_FWI()  //<!-- per FWI -->
  // TipoRepsMods = this.globale.getTipoRepsMods()
  PeriodiFuturo = this.globaleNc.getPeriodiFut_FWI()  //<!-- per FWI -->
  TipoRepsModFut = this.globaleNc.getTipoRepsModFut()
  // PeriodoRefModelli = this.globale.REF1
  PeriodoRefModelli = this.globaleNc.REF1_FWI
  // REF1 = this.globale.REF1
  imgScalaValore = ''
  imgScalamapModFut = ''

  // indArchivioObs: string= '1'
  // curArchivioObs: string = this.ArchiviObs[Number(this.indArchivioObs) - 1].viewValue
  curArchivioObs = 'merida'  //'merida' eobs

  indPeriObs: string = '1'
  curPeriObs = this.PeriodiOsservazioni.filter(s => s.value === this.indPeriObs)[0].viewValue;
  curPeriObsFV = this.PeriodiOsservazioni.filter(s => s.value === this.indPeriObs)[0].fieldValue;  //2001-01-01T12:00:00.000Z

  indStagione: string = '1'
  curStag: string = this.Stagioni.filter(s => s.value === this.indStagione)[0].viewValue; //Anno
  curStagFV: string = this.Stagioni.filter(s => s.value === this.indStagione)[0].fieldValue; //Anno

  curArchivioMods = 'eucordex'; labelcurArchivioMods = 'Euro-CORDEX'

  indScenEmis: string = '1'
  curScenEmis = this.ScenEmis.filter(s => s.value === this.indScenEmis)[0].viewValue;
  curScenEmisFV = this.ScenEmis.filter(s => s.value === this.indScenEmis)[0].fieldValue;

  // const sEmi = this.ScenEmis.filter(s => s.value === indice);
  // this.curScenEmis = sEmi[0]! && sEmi[0].viewValue
  // const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue


  // indTipoRepsMods: string = '1'
  // curTipoRepsMods: string = this.TipoRepsMods.filter(s => s.value === this.indTipoRepsMods)[0].viewValue;

  indPeriFut: string = '2' //2021-2040  //<!-- per FWI -->
  curPeriFuturo: string = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut)[0].viewValue;
  curPeriFuturoFV: string = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut)[0].fieldValue;

  indTipoRepsModFut: string = '1'   //valore
  curTipoRepsModFut: string = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)[0].viewValue;
  curTipoRepsModFutFV: string = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)[0].fieldValue;

  constructor(private breapointObserver: BreakpointObserver,
              private globaleNc: GlobalsNetcdfService,
              private globale: GlobalsService,
              private dialog: MatDialog) {
      // console.log('CampioneNcComponent constructor this.PeriodiOsservazioni',  this.PeriodiOsservazioni)
      // console.log('CampioneNcComponent constructor this.PeriodiFuturo',  this.PeriodiFuturo)
      // console.log('CampioneNcComponent constructor this.indPeriObs', this.indPeriObs)
      // console.log('CampioneNcComponent constructor this.curPeriObs',  this.curPeriObs)
      // console.log('CampioneNcComponent constructor this.curPeriObsFV',  this.curPeriObsFV)
      // console.log('CampioneNcComponent constructor this.indStagione this.curStag',  this.indStagione, this.curStag)
      // console.log('CampioneNcComponent constructor this.indScenEmis this.curScenEmis this.curScenEmisFV',  this.indScenEmis, this.curScenEmis, this.curScenEmisFV)
      // console.log('CampioneNcComponent constructor this.indPeriFut this.curPeriFuturo this.curPeriFuturoFV',  this.indPeriFut, this.curPeriFuturo, this.curPeriFuturoFV)
  }

  ngOnInit(): void {
    // window.alert(`You just selected ${indice}!`);
    this.imgScalaValore = `assets\\img\\scale\\${this.variabile}\\scala_Value.png`
    this.imgScalamapModFut = `assets\\img\\scale\\${this.variabile}\\scala_${this.curTipoRepsModFut}.png`
    // console.log('ngOnInit this.variabile', this.variabile)
    // console.log('ngOnInit this.imgScalamapModFut', this.imgScalamapModFut)
    this.mapRianalisi = new olMap({ view: this.myview, layers: this.layersRianalisi }); //Alto Sinistra
    this.mapModRef23 = new olMap({ view: this.myview, layers: this.layersModRef23 });   //Alto Destra
    this.mapModRef1 = new olMap({ view: this.myview, layers: this.layersModRef1 });     //Basso Sinistra
    this.mapModFut = new olMap({ view: this.myview, layers: this.layersModFut });       //Basso Destra
    this.onSelezStagione(this.indStagione)  //inizializza 3 mappe 
    // this.onSelezTipoRepsModHisto(this.indTipoRepsMods)

    // commento per disabilitare il click sulle mappe e aprire il dialog con i grafici
    // this.mapModFut.on('singleclick', (evt) => {
    //   const viewResolution = this.myview.getResolution();
    //   const Projection = this.myview.getProjection();
    //   const url = this.source_wmsRegioni_fut.getFeatureInfoUrl(
    //     evt.coordinate,
    //     viewResolution!,
    //     Projection, //'EPSG:3857',
    //     { INFO_FORMAT: 'text/plain', 'propertyName': 'Nome' }
    //   );
    //   // const tipoReps_xdialog= this.TipoRepsModFut[Number(this.indTipoRepsModFut) - 1].fieldValue
    //   const tiReModsFut = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)
    //   const tipoReps_xdialog = tiReModsFut[0]! && tiReModsFut[0].fieldValue
    //   if (url) {
    //     console.log('url', url)
    //     fetch(url)
    //       .then((response) => response.text())
    //       .then((data) => {
    //         let pos = data.indexOf("Nome");
    //         let nomeregione = data.substr(pos + 7); console.log('nomeregione', nomeregione)
    //         pos = nomeregione.indexOf("------");
    //         let regione = nomeregione.substr(0, pos - 1);              // window.alert(`hai cliccato su ${regione}`)
    //         let datiRegione = {
    //           grandezza: this.qry_variabile,
    //           regione: regione,
    //           nomestagione: this.Stagioni[Number(this.indStagione) - 1].fieldValue,
    //           scenario: this.curScenEmis,
    //           periodo: this.curPeriFuturo,
    //           tiporep: tipoReps_xdialog,  // Absolute/Anomaly
    //           myunimis: this.unita_di_misura,
    //           nomeArchivioObs: this.curArchivioObs,
    //           lblvariabile: this.lblvariabile  //x il titolo nel grafico
    //         }
    //         // console.log('ngOnInit datiRegione', datiRegione)
    //         this.openDialogGrafici(datiRegione)

    //       });
    //   }
    // });
  }

  openDialogGrafici(data: IDialogData): void {
    console.log('openDialogGrafici data', data)
    // console.log('window.innerWidth',window.innerWidth)
    const dlgWith = window.innerWidth * 0.7           //dimensioni dialogo
    const dlgHeight = (dlgWith < 750) ? 1000 : 800
    const grWidth = dlgWith - 100                      //dimensioni grafico
    const grHeight = 300
    const legendHeight = (dlgWith < 750) ? 400 : 200

    const data2 = { ...data, graphWidth: grWidth, graphHeight: grHeight, legendHeight: legendHeight }
    console.log('openDialogGrafici data2', data2)
    const dialog = this.dialog.open(DialogGrafici, { width: `${dlgWith}px`, height: `${dlgHeight}px`, data: data2 });
    dialog.afterClosed().subscribe(result => { console.log('The dialog was closed'); });
  }

  onSelezPeriodoPassato(indice: string) {       //1986_2005 o 2006_2019
    this.indPeriObs = indice
    const periPassato = this.PeriodiOsservazioni.filter(s => s.value === indice);
    this.curPeriObs = periPassato[0]! && periPassato[0].viewValue
    const curPeriObsFV = periPassato[0]! && periPassato[0].fieldValue
    console.log('onSelezPeriodoPassato curPeriObsFV', curPeriObsFV)

    const stag = this.Stagioni.filter(s => s.value === this.indStagione);
    let curStagFV = stag[0]! && stag[0].fieldValue

    //aggiorno mappa rianalisi
    let nomeLayerRianalisi = `${this.variabileObs}_value${curStagFV}`
    console.log('onSelezStagione nomeLayerRianalisi', nomeLayerRianalisi)
    this.wmsRianalisi.getSource()?.updateParams({ 
      'LAYERS': nomeLayerRianalisi,
      'TIME': curPeriObsFV
    });
    
    // this.wmsRianalisi.getSource()?.updateParams({ 'LAYERS': nomeLayerRianalisi });
    this.wmsRianalisi.getSource()?.updateParams({ 'LAYERS': nomeLayerRianalisi, 'TIME': curPeriObsFV });
    //aggiorno mappa ENSModRef23
    const sEmi = this.ScenEmis.filter(s => s.value === this.indScenEmis);
    const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue

    this.wmsModRef23.getSource()?.updateParams({ 
      'LAYERS': `${this.variabileObs}_${curScenEmisFV}_value${this.curStagFV}`,
      'TIME': this.curPeriObs
     })
  }

  onSelezStagione(indice: string) {    //anno inverno primavera estate autunno
    this.indStagione = indice
    const stagione = this.Stagioni.filter(s => s.value === indice);
    this.curStag = stagione[0]! && stagione[0].viewValue
    this.curStagFV = stagione[0]! && stagione[0].fieldValue
    // console.log('onSelezStagione indStagione curStag curStagFV', this.indStagione, this.curStag, this.curStagFV)

    const periodoPassato = this.PeriodiOsservazioni.filter(s => s.value === this.indPeriObs);
    const curPeriPassatoFV = periodoPassato[0]! && periodoPassato[0].fieldValue
    console.log('onSelezStagione curPeriPassatoFV', curPeriPassatoFV)

// http://guam.cloud.ricerca.lan:8080/geoserver/CLIMED/wms?service=WMS&
// version=1.1.0&
// request=GetMap&
// layers=CLIMED%3AFWI_valueJJA&
// bbox=647879.4%2C4211546.9%2C2112843.8%2C6151891.3&
// TIME=2001-01-01T12:00:00.000Z&
// width=579&
// height=768&
// srs=EPSG%3A3857&
// styles=&
// format=application/openlayers    

    //aggiorno mappa rianalisi

    this.wmsRianalisi.getSource()?.updateParams({   //Alto Sinistra
      'LAYERS': `${this.variabileObs}_merida_value${this.curStagFV}`,
      'TIME': curPeriPassatoFV
    });

    //aggiorno mappa ENSModRef23
    this.wmsModRef23.getSource()?.updateParams({    //Alto Destra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      'TIME': curPeriPassatoFV
     });

    //aggiorno mappa ENSModRef1
    this.wmsModRef1.getSource()?.updateParams({     //Basso Sinistra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      'TIME': curPeriPassatoFV
     });

    //aggiorno anche le mappe pannello periodo futuro
    this.wmsFut.getSource()?.updateParams({        //Basso Destra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_${this.curTipoRepsModFutFV}${this.curStagFV}`,
      'TIME': this.curPeriFuturoFV 
    });
  }

  onSelezScenEmis(indice: string) {
    this.indScenEmis = indice
    const sEmi = this.ScenEmis.filter(s => s.value === indice);
    this.curScenEmis = sEmi[0]! && sEmi[0].viewValue
    this.curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue

    //aggiorno mappa ENSModRef23
    this.wmsModRef23.getSource()?.updateParams({ 
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      'TIME': this.curPeriFuturoFV 
    });

    //aggiorno mappa ENSModRef1
    this.wmsModRef1.getSource()?.updateParams({ 
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      'TIME': this.curPeriFuturoFV 
    });

    //aggiorno anche le mappe pannello periodo futuro
    this.wmsFut.getSource()?.updateParams({ 
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_${this.curTipoRepsModFutFV}${this.curStagFV}`,
      'TIME': this.curPeriFuturoFV 
    });
  }

  // onSelezTipoRepsModHisto(indice: string) {    //Valore/Bias
  //   this.indTipoRepsMods = indice
  //   const tiReMods = this.TipoRepsMods.filter(s => s.value === indice)
  //   this.curTipoRepsMods = tiReMods[0]! && tiReMods[0].viewValue
  //   const curTipoRepsModsFV = tiReMods[0]! && tiReMods[0].fieldValue
  //   console.log('onSelezTipoRepsModHisto', curTipoRepsModsFV)

  //   const stag = this.Stagioni.filter(s => s.value === this.indStagione);
  //   const curStagFV = stag[0]! && stag[0].fieldValue
  //   const periPassato = this.PeriodiOsservazioni.filter(s => s.value === this.indPeriObs);
  //   const curPeriFV = periPassato[0]! && periPassato[0].fieldValue

  //   const sEmi = this.ScenEmis.filter(s => s.value === this.indScenEmis);
  //   const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue

  //   let nomeLayermodRef23 = this.getnomeLayerModRef23(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFV, curTipoRepsModsFV, this.curArchivioObs)
  //   this.wmsModRef23.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef23 });

  //   // this.wmsModRef23_std.setVisible(this.curTipoRepsMods == 'Value')
  // }

  onSelezPeriodoFut(indice: string) {
    this.indPeriFut = indice
    // const stag = this.Stagioni.filter(s => s.value === this.indStagione);
    // const curStagFV = stag[0]! && stag[0].fieldValue
    // console.log('onSelezPeriodoFut curStagFV', curStagFV)

    // const sEmi = this.ScenEmis.filter(s => s.value === this.indScenEmis);
    // this.curScenEmis = sEmi[0]! && sEmi[0].viewValue
    // const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue
    // console.log('onSelezPeriodoFut curScenEmisFV', curScenEmisFV)

    const periFuturo = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut);
    this.curPeriFuturo = periFuturo[0]! && periFuturo[0].viewValue
    this.curPeriFuturoFV = periFuturo[0]! && periFuturo[0].fieldValue
    console.log('onSelezPeriodoFut curPeriFuturoFV', this.curPeriFuturoFV)

    const tiReModsFut = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)
    const curTipoRepsModFutFV = tiReModsFut[0]! && tiReModsFut[0].fieldValue
    console.log('onSelezPeriodoFut curTipoRepsModFutFV', curTipoRepsModFutFV)

    this.wmsFut.getSource()?.updateParams({
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_${curTipoRepsModFutFV}${this.curStagFV}`,
      'TIME': this.curPeriFuturoFV
    });
  }

  onSelezTipoRepsModFut(indice: string) {     //Valore/Anomalia
    this.indTipoRepsModFut = indice
    // this.curTipoRepsModFut= this.TipoRepsModFut[Number(this.indTipoRepsModFut) - 1].viewValue 
    const tipo = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)
    this.curTipoRepsModFut = tipo[0]! && tipo[0].viewValue
    this.curTipoRepsModFutFV = tipo[0]! && tipo[0].fieldValue
    this.imgScalamapModFut = `assets\\img\\scale\\${this.variabile}\\scala_${this.curTipoRepsModFut}.png`
    console.log('onSelezTipoRepsModFut curTipoRepsModFutFV', this.curTipoRepsModFutFV)

    this.wmsFut.getSource()?.updateParams({ 
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_${this.curTipoRepsModFutFV}${this.curStagFV}`,
      'TIME': this.curPeriFuturoFV 
    });

    // this.wmsFut_std.setVisible(this.curTipoRepsModFut == 'Value')
  }

  layer_osm_ria = new TileLayer({ source: new OSM() });
  layer_osm_modRef23 = new TileLayer({ source: new OSM() });
  layer_osm_modRef1 = new TileLayer({ source: new OSM() });
  layer_osm_fut = new TileLayer({ source: new OSM() });

  wmsRegioni_ria = new ImageLayer({ 
    opacity: 0.7, 
    source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni } }) 
  });
  wmsRegioni_modRef23 = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni } }) });
  wmsRegioni_modRef1 = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni } }) });
  source_wmsRegioni_fut = new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni } });
  wmsRegioni_fut = new ImageLayer({ opacity: 0.7, source: this.source_wmsRegioni_fut });

  wmsItalia_ria = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerStato } }) });
  wmsItalia_modRef23 = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerStato } }) });
  wmsItalia_modRef1 = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerStato } }) });
  wmsItalia_fut = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerStato } }) });

  wmsRianalisi = new ImageLayer({
    opacity: 0.8, source: new ImageWMS({
      url: this.urlGeoserver,
      // params: { 'LAYERS': `${this.workspace}:${this.variabile}_obs_eobs_YEA_1971_2000_value` }
      // params: { 'LAYERS': `${this.workspace}:${this.variabile}_valueYEA`, 'TIME': this.curPeriObsFV }
      params: {
        'LAYERS': `${this.workspace}:${this.variabile}_valueYEA`,
        // 'TIME': this.PeriodiOsservazioni.filter(s => s.value === this.indPeriObs)[0].fieldValue
        'TIME': '2001-01-01T12:00:00.000Z'
      }
    })
  });

  wmsModRef23 = new ImageLayer({
    opacity: 0.8, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_YEA_1971_2000_value` }
    })
  });

  wmsModRef1 = new ImageLayer({
    opacity: 0.8, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_YEA_1971_2000_value` }
    })
  });

  wmsFut = new ImageLayer({
    opacity: 0.8, source: new ImageWMS({
      url: this.urlGeoserver,
      params: {
        'LAYERS': `${this.workspace}:${this.variabile}_valueYEA`,
        'TIME': this.PeriodiFuturo.filter(s => s.value === this.indPeriFut)[0].fieldValue
      }
    })
  });

  layersRianalisi = [this.layer_osm_ria, this.wmsRegioni_ria, this.wmsRianalisi, this.wmsItalia_ria]; //Alto Sinistra
  layersModRef23 = [this.layer_osm_modRef23, this.wmsRegioni_modRef23, this.wmsModRef23, this.wmsItalia_modRef23]; //Alto Destra
  layersModRef1 = [this.layer_osm_modRef1, this.wmsRegioni_modRef1, this.wmsModRef1, this.wmsItalia_modRef1];      //Basso Sinistra
  layersModFut = [this.layer_osm_fut, this.wmsRegioni_fut, this.wmsFut, this.wmsItalia_fut];                       //Basso Destra
}
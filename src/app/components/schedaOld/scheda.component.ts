import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { Component, OnInit, Input } from '@angular/core';

import olMap from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import ImageWMS from 'ol/source/ImageWMS';
import ImageLayer from 'ol/layer/Image';
import OSM from 'ol/source/OSM';

import { GlobalsService } from '../../services/globals.service';
import { MatDialog } from '@angular/material/dialog';
import { IDialogData } from '../../interfacce'
import { DialogGrafici } from '../dialog-grafici/dialog-grafici'
import { GlobalsNetcdfService } from 'src/app/services/globals_netcdf.service';

@Component({
  selector: 'gl-scheda-old',
  templateUrl: './scheda.component.html',
  styleUrls: ['./scheda.component.scss']
})

// SchedaOldComponent: visualizza 4 mappe (rianalisi, modelli di riferimento, modelli di riferimento 1971-2000, modelli futuri) e dialogo con grafico
// Componente tipo per le diverse variabili. Viene inizalizzato nei template html dei componenti specifici 
// utilizza wms da store Netcdf con dimensione temporale (time per il periodo) 
// e stagione nel nome della variabile
// utilizza servizio GlobalsNetcdfService per ottenere i nomi dei layer wms da store Netcdf
export class SchedaOldComponent implements OnInit {
  
  @Input() grandezza: string = 'GRANDEZZE.Summer Days'
  @Input() variabile: string = 'SU'
  @Input() lblvariabile: string = 'SU'
  @Input() variabileObs: string | undefined;  //se non definito assume il valore della variabile, ma può essere sovrascritto (es. tasAdj -> tas)
  @Input() qry_variabile: string = 'su'  //nome variabile nel DB
  @Input() unita_di_misura: string = 'day'   //appare nel grafico del dialog
  @Input() cinqueStagioni: boolean = true   //true: visualizza tutte le stagioni (per SU, TR, FD, CDD, CFD, CSU)  false: visualizza solo la stagione Year (per HWDI)  

  @Input() indPeriObs: string = '2'  //2 1986-2005   3 2006-2019
  @Input() indStagione: string = '1' //1 Year
  @Input() indScenEmis: string = '1' //RCP8.5
  @Input() indPeriFut: string = '1'  //2021-2050  
  @Input() indTipoRepsModFut: string = '1'   //1 Value   2 Anomaly

  //isFWI = this.variabile === 'FWI' ? true : false   //true: la variabile è FWI, quindi visualizza le mappe e i grafici per FWI (periodi e scenari diversi)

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

  workspace = this.globale.workspace 
  urlGeoserver = this.globale.urlGeoserver
  layerRegioni = this.globale.layerRegioni
  layerStato = this.globale.layerStato

  sottotitoloObs = this.globale.sottotitoloObs
  scenarioObs = this.globale.scenarioObs
  sottotitoloMods = this.globale.sottotitoloMods
  scenarioMods = this.globale.scenarioMods
  sottotitoloModFut = this.globale.sottotitoloModFut
  scenarioModFut = this.globale.scenarioModFut

  titoloDescrizione = `TITOLO_DESCRIZIONE.${this.variabile}`
  descrizione = `DESCRIZIONE.${this.variabile}`;

  PeriodiOsservazioni = this.globaleNc.getPeriodiPassato()
  Stagioni = this.globaleNc.Stagioni
  ScenEmis = this.globaleNc.getScenEmis()
  // TipoRepsMods = this.globale.getTipoRepsMods()    //Valore/Bias
  PeriodiFuturo = this.globaleNc.getPeriodiFut()
  TipoRepsModFut = this.globaleNc.getTipoRepsModFut()
  PeriodoRefModelli = this.globaleNc.REF1
  PeriodoRefModelliFV = this.PeriodoRefModelli.fieldValue

  curArchivioObs = 'merida'  //'merida' eobs

  curPeriObs = this.PeriodiOsservazioni.filter(s => s.value === this.indPeriObs)[0].viewValue;
  curPeriObsFV = this.PeriodiOsservazioni.filter(s => s.value === this.indPeriObs)[0].fieldValue;

  curStag = this.Stagioni.filter(s => s.value === this.indStagione)[0].viewValue; 
  curStagFV = this.Stagioni.filter(s => s.value === this.indStagione)[0].fieldValue; 

  curArchivioMods = 'eucordex'; labelcurArchivioMods = 'Euro-CORDEX'

  curScenEmis = this.ScenEmis.filter(s => s.value === this.indScenEmis)[0].viewValue;
  curScenEmisFV = this.ScenEmis.filter(s => s.value === this.indScenEmis)[0].fieldValue;

  // indTipoRepsMods: string = '1'
  // curTipoRepsMods: string = this.TipoRepsMods.filter(s => s.value === this.indTipoRepsMods)[0].viewValue;

  curPeriFuturo = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut)[0].viewValue;
  curPeriFuturoFV = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut)[0].fieldValue;

  curTipoRepsModFut = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)[0].viewValue;
  curTipoRepsModFutFV = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)[0].fieldValue;

  imgScalaValore = `assets\\img\\scale\\${this.variabile}\\scala_Value.png`
  imgScalamapModFut = `assets\\img\\scale\\${this.variabile}\\scala_${this.curTipoRepsModFut}.png`

  constructor(private breapointObserver: BreakpointObserver,
              private globaleNc: GlobalsNetcdfService,
              private globale: GlobalsService,
              private dialog: MatDialog) {
                // console.log('SchedaOldComponent constructor this.cinqueStagioni',  this.cinqueStagioni)
      // console.log('FwiNcComponent constructor this.PeriodiOsservazioni',  this.PeriodiOsservazioni)
      // console.log('FwiNcComponent constructor this.PeriodiFuturo',  this.PeriodiFuturo)
      // console.log('FwiNcComponent constructor this.indPeriObs', this.indPeriObs)
      // console.log('FwiNcComponent constructor this.curPeriObs',  this.curPeriObs)
      // console.log('FwiNcComponent constructor this.curPeriObsFV',  this.curPeriObsFV)
      // console.log('FwiNcComponent constructor this.indStagione this.curStag',  this.indStagione, this.curStag)
      // console.log('FwiNcComponent constructor this.indScenEmis this.curScenEmis this.curScenEmisFV',  this.indScenEmis, this.curScenEmis, this.curScenEmisFV)
      // console.log('FwiNcComponent constructor this.indPeriFut this.curPeriFuturo this.curPeriFuturoFV',  this.indPeriFut, this.curPeriFuturo, this.curPeriFuturoFV)
  }

  ngOnInit(): void {
    if (this.variabileObs == undefined) {
      // console.log(this.variabile, 'variabileObs non definito');
      this.variabileObs = this.variabile;
    }
    this.Stagioni = this.cinqueStagioni == true ? this.globaleNc.Stagioni : this.globaleNc.Stagioni.filter(s => s.value == '1') //solo Year

    // console.log('ngOnInit this.variabile', this.variabile)
    // console.log('ngOnInit this.imgScalamapModFut', this.imgScalamapModFut)
    this.mapRianalisi = new olMap({ view: this.myview, layers: this.layersRianalisi }); //Alto Sinistra
    this.mapModRef23 = new olMap({ view: this.myview, layers: this.layersModRef23 });   //Alto Destra
    this.mapModRef1 = new olMap({ view: this.myview, layers: this.layersModRef1 });     //Basso Sinistra
    this.mapModFut = new olMap({ view: this.myview, layers: this.layersModFut });       //Basso Destra
    this.aggiornaParametriWMS()  //aggiorna i parametri dei 4 wms delle mappe


    // this.onSelezTipoRepsModHisto(this.indTipoRepsMods)

    this.mapModFut.on('singleclick', (evt) => {
      const viewResolution = this.myview.getResolution();
      const Projection = this.myview.getProjection();
      const url = this.source_wmsRegioni_fut.getFeatureInfoUrl(
        evt.coordinate,
        viewResolution!,
        Projection, //'EPSG:3857',
        { INFO_FORMAT: 'text/plain', 'propertyName': 'Nome' }
      );
      // const tipoReps_xdialog= this.TipoRepsModFut[Number(this.indTipoRepsModFut) - 1].fieldValue
      const tiReModsFut = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)
      const tipoReps_xdialog = tiReModsFut[0]! && tiReModsFut[0].fieldValue
      if (url) {
        console.log('url', url)
        fetch(url)
          .then((response) => response.text())
          .then((data) => {
            let pos = data.indexOf("Nome");
            let nomeregione = data.substr(pos + 7); console.log('nomeregione', nomeregione)
            pos = nomeregione.indexOf("------");
            let regione = nomeregione.substr(0, pos - 1);              // window.alert(`hai cliccato su ${regione}`)
            let datiRegione = {
              grandezza: this.qry_variabile,
              regione: regione,
              nomestagione: this.Stagioni[Number(this.indStagione) - 1].fieldValue,
              scenario: this.curScenEmis,
              periodo: this.curPeriFuturo,
              tiporep: tipoReps_xdialog,  // Absolute/Anomaly
              myunimis: this.unita_di_misura,
              nomeArchivioObs: this.curArchivioObs,
              lblvariabile: this.lblvariabile  //x il titolo nel grafico
            }
            // console.log('ngOnInit datiRegione', datiRegione)
            this.openDialogGrafici(datiRegione)

          });
      }
    });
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
    this.curPeriObsFV = periPassato[0]! && periPassato[0].fieldValue
    console.log('onSelezPeriodoPassato curPeriObsFV', this.curPeriObsFV)

    this.wmsRianalisi.getSource()?.updateParams({   //Alto Sinistra
      // 'LAYERS': `${this.variabileObs}_merida_value${this.curStagFV}`,
      'TIME': this.curPeriObsFV
    });

    this.wmsModRef23.getSource()?.updateParams({    //Alto Destra
      // 'LAYERS': `${this.variabileObs}_${this.curScenEmisFV}_value${this.curStagFV}`,
      'TIME': this.curPeriObsFV
     })
  }

  aggiornaParametriWMS() {  // aggiorna i parametri dei 4 wms delle mappe
    // console.log('aggiornaParametriWMS variabileObs variabile ', this.variabileObs, this.variabile,)
    // console.log('aggiornaParametriWMS curStagFV curPeriObsFV  ', this.curStagFV, this.curPeriObsFV)
    // console.log('aggiornaParametriWMS curScenEmisFV curPeriFuturoFV  ', this.curScenEmisFV, this.curPeriFuturoFV)

    this.wmsRianalisi.getSource()?.updateParams({   //Alto Sinistra
      'LAYERS': `${this.variabileObs}_merida_value${this.curStagFV}`,
      'TIME': this.curPeriObsFV
    });

    this.wmsModRef23.getSource()?.updateParams({    //Alto Destra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      'TIME': this.curPeriObsFV
     });

    this.wmsModRef1.getSource()?.updateParams({     //Basso Sinistra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      'TIME': this.PeriodoRefModelliFV
     });

    this.wmsFut.getSource()?.updateParams({        //Basso Destra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_${this.curTipoRepsModFutFV}${this.curStagFV}`,
      'TIME': this.curPeriFuturoFV 
    });
  }

  onSelezStagione(indice: string) {    //anno inverno primavera estate autunno
    this.indStagione = indice
    const stagione = this.Stagioni.filter(s => s.value === indice);
    this.curStag = stagione[0]! && stagione[0].viewValue
    this.curStagFV = stagione[0]! && stagione[0].fieldValue
    console.log('onSelezStagione indStagione curStag curStagFV', this.indStagione, this.curStag, this.curStagFV)
    console.log('onSelezStagione this.curPeriObsFV', this.curPeriObsFV)

    this.wmsRianalisi.getSource()?.updateParams({   //Alto Sinistra
      'LAYERS': `${this.variabileObs}_merida_value${this.curStagFV}`,
      // 'TIME': this.curPeriObsFV
    });

    this.wmsModRef23.getSource()?.updateParams({    //Alto Destra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      // 'TIME': this.curPeriObsFV
     });

    this.wmsModRef1.getSource()?.updateParams({     //Basso Sinistra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      // 'TIME': this.PeriodoRefModelliFV
     });

    this.wmsFut.getSource()?.updateParams({        //Basso Destra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_${this.curTipoRepsModFutFV}${this.curStagFV}`,
      // 'TIME': this.curPeriFuturoFV 
    });
  }

  onSelezScenEmis(indice: string) {
    this.indScenEmis = indice
    const sEmi = this.ScenEmis.filter(s => s.value === indice);
    this.curScenEmis = sEmi[0]! && sEmi[0].viewValue
    this.curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue
    console.log('onSelezScenEmis curScenEmisFV', this.curScenEmisFV)

    this.wmsModRef23.getSource()?.updateParams({      //Alto Destra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      // 'TIME': this.curPeriFuturoFV 
    });

    this.wmsModRef1.getSource()?.updateParams({      //Basso Sinistra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_value${this.curStagFV}`,
      // 'TIME': this.PeriodoRefModelliFV 
    });

    this.wmsFut.getSource()?.updateParams({       //Basso Destra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_${this.curTipoRepsModFutFV}${this.curStagFV}`,
      // 'TIME': this.curPeriFuturoFV 
    });
  }

  // onSelezTipoRepsModHisto(indice: string) {    //Valore/Bias  - non più usato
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

    const periFuturo = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut);
    this.curPeriFuturo = periFuturo[0]! && periFuturo[0].viewValue
    this.curPeriFuturoFV = periFuturo[0]! && periFuturo[0].fieldValue
    console.log('onSelezPeriodoFut curPeriFuturoFV', this.curPeriFuturoFV)

    this.wmsFut.getSource()?.updateParams({      //Basso Destra
      // 'LAYERS': `${this.variabile}_${this.curScenEmisFV}_${this.curTipoRepsModFutFV}${this.curStagFV}`,
      'TIME': this.curPeriFuturoFV
    });
  }

  onSelezTipoRepsModFut(indice: string) {     //Valore/Anomalia
    this.indTipoRepsModFut = indice

    const tipo = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)
    this.curTipoRepsModFut = tipo[0]! && tipo[0].viewValue
    this.curTipoRepsModFutFV = tipo[0]! && tipo[0].fieldValue
    this.imgScalamapModFut = `assets\\img\\scale\\${this.variabile}\\scala_${this.curTipoRepsModFut}.png`
    console.log('onSelezTipoRepsModFut curTipoRepsModFutFV', this.curTipoRepsModFutFV)

    this.wmsFut.getSource()?.updateParams({      //Basso Destra
      'LAYERS': `${this.variabile}_${this.curScenEmisFV}_${this.curTipoRepsModFutFV}${this.curStagFV}`,
      // 'TIME': this.curPeriFuturoFV 
    });
  }

  //layer OSM per le mappe (4 mappe)
  layer_osm_ria = new TileLayer({ source: new OSM() });
  layer_osm_modRef23 = new TileLayer({ source: new OSM() });
  layer_osm_modRef1 = new TileLayer({ source: new OSM() });
  layer_osm_fut = new TileLayer({ source: new OSM() });

  //WMS per le mappe (4 mappe) confini regioni (layerRegioni)
  wmsRegioni_ria = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni } })  });
  wmsRegioni_modRef23 = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni } }) });
  wmsRegioni_modRef1 = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni } }) });
  source_wmsRegioni_fut = new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni } });
  wmsRegioni_fut = new ImageLayer({ opacity: 0.7, source: this.source_wmsRegioni_fut });

  //WMS per le mappe (4 mappe) confine Italia (layerStato) 
  wmsItalia_ria = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerStato } }) });
  wmsItalia_modRef23 = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerStato } }) });
  wmsItalia_modRef1 = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerStato } }) });
  wmsItalia_fut = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerStato } }) });

  //WMS per le mappe (4 mappe) con dimensione temporale (time) e stagione nel nome della variabile
  wmsRianalisi = new ImageLayer({ opacity: 0.8,     //Alto Sinistra
    source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': '', 'TIME': '' }
    })
  });

  wmsModRef23 = new ImageLayer({ opacity: 0.8,   //Alto Destra
    source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': '', 'TIME': '' }
    })
  });

  wmsModRef1 = new ImageLayer({ opacity: 0.8,   //Basso Sinistra
    source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': '', 'TIME': '' }
    })
  });

  wmsFut = new ImageLayer({ opacity: 0.8,    //Basso Destra
    source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': '', 'TIME': '' }
    })
  });

  layersRianalisi = [this.layer_osm_ria, this.wmsRegioni_ria, this.wmsRianalisi, this.wmsItalia_ria];              //Alto Sinistra
  layersModRef23 = [this.layer_osm_modRef23, this.wmsRegioni_modRef23, this.wmsModRef23, this.wmsItalia_modRef23]; //Alto Destra
  layersModRef1 = [this.layer_osm_modRef1, this.wmsRegioni_modRef1, this.wmsModRef1, this.wmsItalia_modRef1];      //Basso Sinistra
  layersModFut = [this.layer_osm_fut, this.wmsRegioni_fut, this.wmsFut, this.wmsItalia_fut];                       //Basso Destra
}
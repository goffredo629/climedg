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

@Component({
  selector: 'gl-r99ptot',
  templateUrl: './r99ptot_yearOnly.component.html',
  styleUrls: ['../_campione/campione.component.scss']
})

//stagione solo anno, TipoRepsModFut solo valore
//prima riga: dati in mm/d se periodo 1986_2005, in % se periodo 2006_2019
//seconda riga: in mm/d periodo 1971_2000, in % per peridi futuri
export class R99PTOTComponent implements OnInit {

  displayMap = new Map([[Breakpoints.XSmall, '1'], [Breakpoints.Small, '1'], [Breakpoints.Medium, '3'], [Breakpoints.Large, '3'], [Breakpoints.XLarge, '3']]);

  //mappe
  mapRianalisi = new olMap({});  //merida
  mapModRef23 = new olMap({});   //Ens sce (Ref2_1986-2005 o Ref3_2006-2019 3rcp)
  mapModRef1 = new olMap({});    //Ens Ref1_1971-2000 solo rcp8.5
  mapModFut = new olMap({});     //Ens Fut1_2021-2050 Fut2_2041-2070 Fut3_2071-2100  3rcp

  myview = new View({
    center: this.globale.centroMappa,
    zoom: this.globale.init_zoom,
    extent: this.globale.extentbuf
  });

  grandezza = 'GRANDEZZE.R99PTOT'
  variabile = 'R99PTOT'
  lblvariabile = 'R99PTOT'
  variabileRR99 = 'RR99'
  qry_variabile = 'r99ptot'  //nome variabile nel DB
  unita_di_misura = '% amount'   //appare nel grafico del dialog
  lblVarRR99 = 'RR99'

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

  titoloDescrizione = `TITOLO_DESCRIZIONE.${this.variabile}`
  descrizione = `DESCRIZIONE.${this.variabile}`;

  PeriodiPassato = this.globale.getPeriodiPassato()
  Stagioni = this.globale.getStagioni()
  ScenEmis = this.globale.getScenEmis()
  TipoRepsMods = this.globale.getTipoRepsMods()
  PeriodiFuturo = this.globale.getPeriodiFut()
  TipoRepsModFut = this.globale.getTipoRepsModFut()
  PeriodoRefModelli = this.globale.REF1
  // REF1 = this.globale.REF1
  // imgScalaValore = ''
  imgScalaValore_mmd = ''
  imgScalaValore_perc = ''
  imgScalamapModFut = ''

  getnomeLayerObs = this.globale.getnomeLayerObs
  getnomeLayerModRef23 = this.globale.getnomeLayerModRef23
  // getnomeLayerModRef23_std = this.globale.getnomeLayerModRef23_std    //standard deviation non più mostrata nel climed 2025
  getnomeLayerFut = this.globale.getnomeLayerFut
  // getnomeLayerFut_std = this.globale.getnomeLayerFut_std

  // indArchivioObs: string= '1'
  // curArchivioObs: string = this.ArchiviObs[Number(this.indArchivioObs) - 1].viewValue
  curArchivioObs = 'merida'  //'merida' eobs

  indPeriObs: string = '2'  //'1986-2005'
  curPeriObs = this.PeriodiPassato.filter(s => s.value === this.indPeriObs)[0].viewValue;
  // curPeriObs = this.peri[0]! && this.peri[0].viewValue

  indStagione: string = '1' //Anno
  curStag: string = this.Stagioni.filter(s => s.value === this.indStagione)[0].viewValue;

  curArchivioMods = 'eucordex'; labelcurArchivioMods = 'Euro-CORDEX'

  indScenEmis: string = '1'
  curScenEmis = this.ScenEmis.filter(s => s.value === this.indScenEmis)[0].viewValue;
  // curScenEmis = ''

  // const sEmi = this.ScenEmis.filter(s => s.value === indice);
  // this.curScenEmis = sEmi[0]! && sEmi[0].viewValue
  // const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue


  indTipoRepsMods: string = '1'
  curTipoRepsMods: string = this.TipoRepsMods.filter(s => s.value === this.indTipoRepsMods)[0].viewValue;

  indPeriFut: string = '1'
  curPeriFut: string = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut)[0].viewValue;

  indTipoRepsModFut: string = '1'   //1 = value anomalia inibita (solo per R99P e R99PTOT)
  curTipoRepsModFut: string = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)[0].viewValue;

  constructor(private breapointObserver: BreakpointObserver,
    private globale: GlobalsService,
    private dialog: MatDialog) {
    //  private obsmapsservice: ObsMapsService) {
  }

  ngOnInit(): void {
    // window.alert(`You just selected ${indice}!`);
    // this.imgScalaValore = `assets\\img\\scale\\${this.variabile}\\scala_Value.png`
    this.imgScalaValore_mmd = `assets\\img\\scale\\${this.variabile}\\scala_Value_mmd.png`
    this.imgScalaValore_perc = `assets\\img\\scale\\${this.variabile}\\scala_Value_perc.png`
    this.imgScalamapModFut = `assets\\img\\scale\\${this.variabile}\\scala_${this.curTipoRepsModFut}.png`
    console.log('this.variabile', this.variabile)
    console.log('imgScalamapModFut', this.imgScalamapModFut)
    this.mapRianalisi = new olMap({ view: this.myview, layers: this.layersRianalisi }); //Alto Sinistra
    this.mapModRef23 = new olMap({ view: this.myview, layers: this.layersModRef23 });   //Alto Destra
    this.mapModRef1 = new olMap({ view: this.myview, layers: this.layersModRef1 });     //Basso Sinistra
    this.mapModFut = new olMap({ view: this.myview, layers: this.layersModFut });       //Basso Destra
    this.onSelezStagione(this.indStagione)  //inizializza 3 mappe 
    this.onSelezTipoRepsModHisto(this.indTipoRepsMods)

    // const res1 = this.sourcewmsModRef23.on(['imageloadend'], function () { console.log('imageloadend sourcewmsModRef23'); });
    const res2 = this.sourcewmsModRef23.on(['imageloaderror'], () => {
      const layernotfound = this.sourcewmsModRef23.getParams().LAYERS
      alert(layernotfound + '\nNON TROVATO!')
      console.log('imageloaderror sourcewmsModRef23' + layernotfound);
    });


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
              periodo: this.curPeriFut,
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
    // return  //niente grafico per R99P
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
    const periPassato = this.PeriodiPassato.filter(s => s.value === indice);
    this.curPeriObs = periPassato[0]! && periPassato[0].viewValue
    const curPeriFV = periPassato[0]! && periPassato[0].fieldValue
    // console.log('onSelezPeriodoPassato****', periPassato,curPeriFV)
    // if (curPeriFV == '1986_2005') {
    //   this.curScenEmis = ''
    // } else {
    //   this.curScenEmis = this.ScenEmis.filter(s => s.value === this.indScenEmis)[0].viewValue;
    // }

    const stag = this.Stagioni.filter(s => s.value === this.indStagione);
    let curStagFV = stag[0]! && stag[0].fieldValue

    const tiReMods = this.TipoRepsMods.filter(s => s.value === this.indTipoRepsMods)
    const curTipoRepsModsFV = tiReMods[0]! && tiReMods[0].fieldValue

    //aggiorno mappa rianalisi
    let nomeLayerRianalisi = this.getnomeLayerObs(this.variabileRR99, this.curArchivioObs, curStagFV, curPeriFV)
    this.wmsRianalisi.getSource()?.updateParams({ 'LAYERS': nomeLayerRianalisi });
    //aggiorno mappa ENSModRef23
    const sEmi = this.ScenEmis.filter(s => s.value === this.indScenEmis);
    const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue

    let nomeLayermodRef23 = this.getnomeLayerModRef23(this.variabileRR99, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFV, curTipoRepsModsFV, this.curArchivioObs)
    this.wmsModRef23.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef23 });
    // let nomeLayermodRef23_std = this.getnomeLayerModRef23_std(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFV)
    // this.wmsModRef23_std.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef23_std });
  }

  onSelezStagione(indice: string) {    //solo ANNO   //anno inverno primavera estate autunno
    this.indStagione = indice
    const stag = this.Stagioni.filter(s => s.value === indice);
    this.curStag = stag[0]! && stag[0].viewValue
    const curStagFV = stag[0]! && stag[0].fieldValue

    const periPassato = this.PeriodiPassato.filter(s => s.value === this.indPeriObs);
    const curPeriPassatoFV = periPassato[0]! && periPassato[0].fieldValue

    const tiReMods = this.TipoRepsMods.filter(s => s.value === this.indTipoRepsMods)
    const curTipoRepsModsFV = tiReMods[0]! && tiReMods[0].fieldValue

    const sEmi = this.ScenEmis.filter(s => s.value === this.indScenEmis);
    const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue

    const periFuturo = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut);
    const curPeriFuturoFV = periFuturo[0]! && periFuturo[0].fieldValue

    const tiReModsFut = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)
    const curTipoRepsModsFutFV = tiReModsFut[0]! && tiReModsFut[0].fieldValue

    //aggiorno mappa rianalisi
    let nomeLayerRianalisi = this.getnomeLayerObs(this.variabileRR99, this.curArchivioObs, curStagFV, curPeriPassatoFV)
    this.wmsRianalisi.getSource()?.updateParams({ 'LAYERS': nomeLayerRianalisi });

    //aggiorno mappa ENSModRef23
    let nomeLayermodRef23 = this.getnomeLayerModRef23(this.variabileRR99, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriPassatoFV, curTipoRepsModsFV, this.curArchivioObs)
    this.wmsModRef23.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef23 });
    // let nomeLayermodRef23_std = this.getnomeLayerModRef23_std(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriPassatoFV)
    // this.wmsModRef23_std.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef23_std });

    //aggiorno mappa ENSModRef1
    let nomeLayermodRef1 = this.getnomeLayerModRef23(this.variabileRR99, curScenEmisFV, this.curArchivioMods, curStagFV, this.PeriodoRefModelli.fieldValue, curTipoRepsModsFV, this.curArchivioObs)
    this.wmsModRef1.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef1 });
    // let nomeLayermodRef1_std = this.getnomeLayerModRef23_std(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, this.PeriodoRefModelli.fieldValue)
    // this.wmsModRef1_std.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef1_std });

    //aggiorno anche le mappe pannello periodo futuro
    let nomeLayerfut = this.getnomeLayerFut(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFuturoFV, curTipoRepsModsFutFV)
    this.wmsFut.getSource()?.updateParams({ 'LAYERS': nomeLayerfut });
    // let nomeLayerfut_std = this.getnomeLayerFut_std(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFuturoFV)
    // this.wmsFut_std.getSource()?.updateParams({ 'LAYERS': nomeLayerfut_std });
  }

  onSelezScenEmis(indice: string) {
    this.indScenEmis = indice
    const sEmi = this.ScenEmis.filter(s => s.value === indice);
    this.curScenEmis = sEmi[0]! && sEmi[0].viewValue
    const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue
    const stag = this.Stagioni.filter(s => s.value === this.indStagione);
    const curStagFV = stag[0]! && stag[0].fieldValue
    const periPassato = this.PeriodiPassato.filter(s => s.value === this.indPeriObs);
    const curPeriFV = periPassato[0]! && periPassato[0].fieldValue

    const tiReMods = this.TipoRepsMods.filter(s => s.value === this.indTipoRepsMods)
    const curTipoRepsModsFV = tiReMods[0]! && tiReMods[0].fieldValue

    const periFuturo = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut);
    const curPeriFuturoFV = periFuturo[0]! && periFuturo[0].fieldValue

    const tiReModsFut = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)
    const curTipoRepsModsFutFV = tiReModsFut[0]! && tiReModsFut[0].fieldValue

    //aggiorno mappa ENSModRef23
    let nomeLayermodRef23 = this.getnomeLayerModRef23(this.variabileRR99, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFV, curTipoRepsModsFV, this.curArchivioObs)
    this.wmsModRef23.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef23 });
    // let nomeLayermodRef23_std = this.getnomeLayerModRef23_std(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFV)
    // this.wmsModRef23_std.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef23_std });

    //aggiorno mappa ENSModRef1
    let nomeLayermodRef1 = this.getnomeLayerModRef23(this.variabileRR99, curScenEmisFV, this.curArchivioMods, curStagFV, this.PeriodoRefModelli.fieldValue, curTipoRepsModsFV, this.curArchivioObs)
    this.wmsModRef1.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef1 });
    // let nomeLayermodRef1_std = this.getnomeLayerModRef23_std(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, this.PeriodoRefModelli.fieldValue)
    // this.wmsModRef1_std.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef1_std });

    //aggiorno anche le mappe pannello periodo futuro
    let nomeLayerfut = this.getnomeLayerFut(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFuturoFV, curTipoRepsModsFutFV)
    this.wmsFut.getSource()?.updateParams({ 'LAYERS': nomeLayerfut });
    // let nomeLayerfut_std = this.getnomeLayerFut_std(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFuturoFV)
    // this.wmsFut_std.getSource()?.updateParams({ 'LAYERS': nomeLayerfut_std });
  }

  onSelezTipoRepsModHisto(indice: string) {    //Valore/Bias
    this.indTipoRepsMods = indice
    const tiReMods = this.TipoRepsMods.filter(s => s.value === indice)
    this.curTipoRepsMods = tiReMods[0]! && tiReMods[0].viewValue
    const curTipoRepsModsFV = tiReMods[0]! && tiReMods[0].fieldValue
    console.log('onSelezTipoRepsModHisto', curTipoRepsModsFV)

    const stag = this.Stagioni.filter(s => s.value === this.indStagione);
    const curStagFV = stag[0]! && stag[0].fieldValue
    const periPassato = this.PeriodiPassato.filter(s => s.value === this.indPeriObs);
    const curPeriFV = periPassato[0]! && periPassato[0].fieldValue

    const sEmi = this.ScenEmis.filter(s => s.value === this.indScenEmis);
    const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue

    let nomeLayermodRef23 = this.getnomeLayerModRef23(this.variabileRR99, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFV, curTipoRepsModsFV, this.curArchivioObs)
    this.wmsModRef23.getSource()?.updateParams({ 'LAYERS': nomeLayermodRef23 });

    // this.wmsModRef23_std.setVisible(this.curTipoRepsMods == 'Value')
  }

  onSelezPeriodoFut(indice: string) {
    this.indPeriFut = indice
    const stag = this.Stagioni.filter(s => s.value === this.indStagione);
    const curStagFV = stag[0]! && stag[0].fieldValue

    const sEmi = this.ScenEmis.filter(s => s.value === this.indScenEmis);
    this.curScenEmis = sEmi[0]! && sEmi[0].viewValue
    const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue

    const periFuturo = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut);
    this.curPeriFut = periFuturo[0]! && periFuturo[0].viewValue
    const curPeriFuturoFV = periFuturo[0]! && periFuturo[0].fieldValue

    const tiReModsFut = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)
    const curTipoRepsModsFutFV = tiReModsFut[0]! && tiReModsFut[0].fieldValue

    let nomeLayerfut = this.getnomeLayerFut(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFuturoFV, curTipoRepsModsFutFV)
    console.log('onSelezPeriodoFut nomeLayerfut ', nomeLayerfut)
    this.wmsFut.getSource()?.updateParams({ 'LAYERS': nomeLayerfut });
    // let nomeLayerfut_std = this.getnomeLayerFut_std(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFuturoFV)
    // this.wmsFut_std.getSource()?.updateParams({ 'LAYERS': nomeLayerfut_std });

  }

  onSelezTipoRepsModFut(indice: string) {     //solo valore  //Valore/Anomalia
    this.indTipoRepsModFut = indice
    // this.curTipoRepsModFut= this.TipoRepsModFut[Number(this.indTipoRepsModFut) - 1].viewValue 
    const tipo = this.TipoRepsModFut.filter(s => s.value === this.indTipoRepsModFut)
    this.curTipoRepsModFut = tipo[0]! && tipo[0].viewValue
    const curTipoRepsModFutFV = tipo[0]! && tipo[0].fieldValue
    this.imgScalamapModFut = `assets\\img\\scale\\${this.variabile}\\scala_${this.curTipoRepsModFut}.png`

    const stag = this.Stagioni.filter(s => s.value === this.indStagione);
    const curStagFV = stag[0]! && stag[0].fieldValue

    const sEmi = this.ScenEmis.filter(s => s.value === this.indScenEmis);
    this.curScenEmis = sEmi[0]! && sEmi[0].viewValue
    const curScenEmisFV = sEmi[0]! && sEmi[0].fieldValue

    const periFuturo = this.PeriodiFuturo.filter(s => s.value === this.indPeriFut);
    this.curPeriFut = periFuturo[0]! && periFuturo[0].viewValue
    const curPeriFuturoFV = periFuturo[0]! && periFuturo[0].fieldValue

    let nomeLayerfut = this.getnomeLayerFut(this.variabile, curScenEmisFV, this.curArchivioMods, curStagFV, curPeriFuturoFV, curTipoRepsModFutFV)
    this.wmsFut.getSource()?.updateParams({ 'LAYERS': nomeLayerfut });

    // this.wmsFut_std.setVisible(this.curTipoRepsModFut == 'Value')
  }

  layer_osm_ria = new TileLayer({ source: new OSM() });
  layer_osm_modRef23 = new TileLayer({ source: new OSM() });
  layer_osm_modRef1 = new TileLayer({ source: new OSM() });
  layer_osm_fut = new TileLayer({ source: new OSM() });

  wmsRegioni_ria = new ImageLayer({ opacity: 0.7, source: new ImageWMS({ url: this.urlGeoserver, params: { 'LAYERS': this.layerRegioni } }) });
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
      params: { 'LAYERS': `${this.workspace}:${this.variabileRR99}_obs_eobs_YEA_1971_2000_vabs` }
    })
  });

  sourcewmsModRef23 = new ImageWMS({
    url: this.urlGeoserver,
    params: { 'LAYERS': `${this.workspace}:${this.variabileRR99}_rcp85_mod_eucordex_YEA_1971_2000_vabs` }
  });
  wmsModRef23 = new ImageLayer({ opacity: 0.8, source: this.sourcewmsModRef23 });

  // wmsModRef23 = new ImageLayer({ opacity: 0.8, source: new ImageWMS({ url: this.urlGeoserver,
  //   params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_YEA_1971_2000_vabs` }
  // })});

  // wmsModRef23_std = new ImageLayer({
  //   opacity: 0.9, source: new ImageWMS({
  //     url: this.urlGeoserver,
  //     params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_yea_1971_2000_std` }
  //   })
  // });

  wmsModRef1 = new ImageLayer({
    opacity: 0.8, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': `${this.workspace}:${this.variabileRR99}_rcp85_mod_eucordex_YEA_1971_2000_vabs` }
    })
  });

  // wmsModRef1_std = new ImageLayer({
  //   opacity: 0.9, source: new ImageWMS({
  //     url: this.urlGeoserver,
  //     params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_yea_1971_2000_std` }
  //   })
  // });

  wmsFut = new ImageLayer({
    opacity: 0.8, source: new ImageWMS({
      url: this.urlGeoserver,
      params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_YEA_2021_2050_vabs` }
    })
  });

  // wmsFut_std = new ImageLayer({
  //   opacity: 0.9, source: new ImageWMS({
  //     url: this.urlGeoserver,
  //     params: { 'LAYERS': `${this.workspace}:${this.variabile}_rcp85_mod_eucordex_yea_2021_2050_std` }
  //   })
  // });

  // layersRianalisi = [this.layer_osm_ria, this.wmsRegioni_ria, this.wmsRianalisi, this.wmsItalia_ria];
  // layersModRef23 = [this.layer_osm_modRef23, this.wmsRegioni_modRef23, this.wmsModRef23, this.wmsItalia_modRef23, this.wmsModRef23_std];
  // layersModRef1 = [this.layer_osm_modRef1, this.wmsRegioni_modRef1, this.wmsModRef1, this.wmsItalia_modRef1, this.wmsModRef1_std];
  // layersModFut = [this.layer_osm_fut, this.wmsRegioni_fut, this.wmsFut, this.wmsItalia_fut, this.wmsFut_std];
  layersRianalisi = [this.layer_osm_ria, this.wmsRegioni_ria, this.wmsRianalisi, this.wmsItalia_ria];
  layersModRef23 = [this.layer_osm_modRef23, this.wmsRegioni_modRef23, this.wmsModRef23, this.wmsItalia_modRef23];
  layersModRef1 = [this.layer_osm_modRef1, this.wmsRegioni_modRef1, this.wmsModRef1, this.wmsItalia_modRef1];
  layersModFut = [this.layer_osm_fut, this.wmsRegioni_fut, this.wmsFut, this.wmsItalia_fut];
}
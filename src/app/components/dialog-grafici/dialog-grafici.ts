import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IDialogData } from '../../interfacce'
import { DbDataService } from 'src/app/services/db_data.service';
import Dygraph from 'dygraphs';
import { TranslateService } from "@ngx-translate/core";

@Component({
  selector: 'dialog-grafici',
  templateUrl: './dialog-grafici.html',
  styleUrls: ['./dialog-grafici.scss'],
  // styleUrls: ['./dygraph.css'],
})

export class DialogGrafici implements OnInit {
  datigraf: any
  legendSeries: any = []
  coloriserie = ['#89FBFB', '#4CD4FB', '#409BFF', '#6168DE', '#0000FF',
    '#3D898A', '#98D322', '#FFD300', '#F68300', '#FF4444',
    '#C441AE', '#8E0599', '#FF0000', '#808080'] //colori arcobaleno
  arLabels: any = []
  dygraf: any
  lblvariabile?: string = ''  //sigla della variabile x comporre il titolo del grafico

  msgClickSuEtichette = 'msgCliccaSuEtichette'

  legendHeight?: number = 100
  // periodoRoll = '1' 
  // arOpzioni = ['1','10','30'];
  // selezionaPeriodoRoll() {
  //   console.log(this.periodoRoll)
  //   this.dygraf.rollPeriod_ = Number(this.periodoRoll)
  //   this.dygraf.updateOptions({ 'file': this.datigraf }); //forza refresh
  // }

  public selectLanguage(event: any) { this._translate.use(event.value); }

  constructor(public dialogRef: MatDialogRef<DialogGrafici>,
    @Inject(MAT_DIALOG_DATA) public data: IDialogData,
    private dbDataService: DbDataService,
    private _translate: TranslateService,
  ) { }

  onNoClick(): void { this.dialogRef.close(); }

  selectSeries(series: any): void {
    console.log("Change series", series.column, series);
    series.visible = !series.visible;
    this.dygraf.setVisibility(series.column, series.visible);
  }

  seriesStyle = function (series: any) {
    if (series.visible) { return { color: series.color }; }
    return {};
  };

  styleLegend = () => {
    let height = this.legendHeight
    const stile = { height: `${height}px` }
    return stile;
  };

  // styleGrafico = function () {
  //   // let xxx = document.getElementById('cdk-overlay-0');  
  //   // let xxx = document.getElementById('mat-mdc-dialog-0');  
  //   // console.log(xxx?.clientWidth)  
  //   // const aaa = xxx?.clientWidth
  //   // console.log()
  //   const WiW = 0.6 * window.innerWidth
  //   // const WiW = Number(aaa)-100
  //   const wiw = (WiW > 900) ? 900 : WiW
  //   // console.log('WiW',WiW)
  //   return {'height.px': 300, 'width.px': wiw}
  // };

  ngOnInit() {
    console.log('ngOnInit dialog data', this.data)
    this.legendHeight = this.data.legendHeight
    // this.lblvariabile = this.lblvariabile
    console.log('ngOnInit this.data.lblvariabile', this.data.lblvariabile)
    this.lblvariabile = this.data.lblvariabile
    // console.log('ngOnInit this.data.legendHeight', this.data.legendHeight)

    this.dbDataService.getDBdata(this.data).subscribe({           // effettua la richiesta dei dati tramite il dbDataService (richiesta https POST )
      next: (response) => {                                       // riceve la risposta e ....
        let arry = this.toArray(response); //console.log('arry'); //console.log(arry)   // la trasforma in array
        this.arLabels = arry[0]; //console.log('arLabels'); console.log(this.arLabels);
        this.datigraf = arry.slice(1);

        //costruzione legenda
        // console.log(this.arLabels.length)

        let txtLegenda = '{ "series" : {'
        for (let i = 1; i < this.arLabels.length; i++) {
          txtLegenda = txtLegenda + '"' + this.arLabels[i] + '":{"label": "' + this.arLabels[i] + '", "format": 2 }'
          // console.log(txtLegenda)
          if (i < (this.arLabels.length - 1)) { txtLegenda = txtLegenda + ','; }
        }
        // txtLegenda = txtLegenda + ' }, "legend" : "always"}';  
        txtLegenda = txtLegenda + ' }}';
        let legenda = JSON.parse(txtLegenda);     // console.log('legenda typeof', typeof(legenda));       console.log(legenda);

        // If we want our own legend, then create it
        let cnt = 0;
        for (let key in legenda.series) {
          this.legendSeries[cnt] = {};
          this.legendSeries[cnt].color = this.coloriserie[cnt];
          this.legendSeries[cnt].label = legenda.series[key].label;
          this.legendSeries[cnt].format = legenda.series[key].format;
          this.legendSeries[cnt].visible = true;
          this.legendSeries[cnt].column = cnt;
          cnt++;
        }

        let divGrafico: any = document.getElementById('divIdGrafico');
        let divLegend: any = document.getElementById('divIdLegend');

        // const larghezzaGrafico = divGrafico?.clientWidth - 50
        //titolo grafico
        let curLang = this._translate.currentLang
        // console.log("this._translate.currentLang", curLang)
        let stagione = ''
        let grandezza = ''
        let tiporep = ''
        let regione = ''
        this._translate.get(this.data.nomestagione).subscribe((res) => { stagione = res });
        this._translate.get(this.data.grandezza).subscribe(res => grandezza = res);
        // this._translate.get(this.data.lblvariabile).subscribe(res => lblvariabile = res);
        this._translate.get(this.data.regione).subscribe(res => regione = res);

        console.log('grandezza', grandezza)
        let len = grandezza.length; //elimino desinenza adj se esiste
        let desinenza = grandezza.substring(len - 3, len);
        if (desinenza == 'adj') {
          //console.log('adj')
          grandezza = grandezza.substring(0, len - 3);  //se nomeadj solo nome
        }
        // grandezza = this.lblvariabile
        this._translate.get(this.data.tiporep).subscribe(res => tiporep = res);
        let title_g = ''
        let label_unimis = ''
        // console.log('this.data', this.data)
        if (this.data.myunimis) { label_unimis = " (" + this.data.myunimis + ")" }
        if (this.data.grandezza == 'pr' && this.data.tiporep == 'anom') { label_unimis = " ( % )" }  //x anomalia precipitazione -> %
        if (curLang == 'it-IT' || curLang == 'fr-FR' || curLang == 'de-DE') {
          title_g = this.data.scenario + " - " + regione + " - " + tiporep + " " + this.lblvariabile + label_unimis + " - " + stagione;
        } else {
          title_g = this.data.scenario + " - " + regione + " - " + tiporep + " " + this.lblvariabile + label_unimis + " - " + stagione;
        }

        let graph_options = {
          labels: this.arLabels,
          highlightCircleSize: 2,
          strokeWidth: 1,
          strokeBorderWidth: 1,
          colors: this.coloriserie,
          // series: { 'EOBS': {strokeWidth: 5}, //, strokePattern: [5,5,5,5]},
          //           'MESAN': {strokeWidth: 5}, //, strokePattern: [10,4,5,4]},
          //           'EURO4M': {strokeWidth: 5}, //, strokePattern: [10,4,5,4]},
          //           'MEDIA': {strokeWidth: 5}, },
          series: {
            'MERIDA': { strokeWidth: 3 }, //, strokePattern: [5,5,5,5]},
            'MEDIA': { strokeWidth: 5 },
          },
          highlightSeriesOpts: { strokeWidth: 3, strokeBorderWidth: 1, highlightCircleSize: 5 },
          title: title_g,
          titleHeight: 36,
          showRangeSelector: false,
          height: this.data.graphHeight,
          width: this.data.graphWidth,
          legend: legenda,
          labelsDiv: divLegend,
          // rollPeriod: 14,
        }
        this.dygraf = new Dygraph(divGrafico, this.datigraf, graph_options);
      },
      error: (err) => console.log(err.message),
      complete: () => console.info('complete')
    })
  }

  // setRoll(length:number) {
  //   this.dygraf.rollPeriod_ = length
  //   this.dygraf.updateOptions({ 'file': this.datigraf }); //x fare il refresh
  // }

  // infodygraph() {
  //   console.log(this.dygraf.rollPeriod_)
  //   console.log(this.dygraf)
  // }

  toArray = (data: string) => {
    let lines = data.split("\n");
    let arry = [];
    for (let idx = 0; idx < lines.length; idx++) {
      let line = lines[idx];
      // Oftentimes there's a blank line at the end. Ignore it.
      if (line.length == 0) { continue; }
      let row: any = line.split(",");
      // Special processing for every row except the header.
      if (idx > 0) {
        row[0] = new Date(row[0]); // Turn the string date into a Date.
        for (let rowIdx = 1; rowIdx < row.length; rowIdx++) {
          // Turn "123" into 123.
          row[rowIdx] = parseFloat(row[rowIdx]);
          // if (row[rowIdx] == -999) { row[rowIdx] = null; }      //cattura il dato mancante anche x le anomalie (== -999)
          if (row[rowIdx] <= -900) { row[rowIdx] = null; }      //cattura il dato mancante anche x le anomalie (era == -999)
        }
      }
      arry.push(row);
    }
    return arry;
  }
} 
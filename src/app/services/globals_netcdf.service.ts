import { Injectable } from '@angular/core';
import { ISelectData } from '../interfacce';
import { transform, transformExtent } from 'ol/proj';
import { buffer } from 'ol/extent';
import View from 'ol/View';

@Injectable({ providedIn: 'root' })

export class GlobalsNetcdfService {
  lingua = 'it-IT'          //lingua corrente dell'applicazione
  getLingua(): string { return this.lingua; }

  workspace = 'CLIMED'      //guam  GeoServer workspace
  // urlGeoserver: string = 'https://gisaria.rse-web.it/geoserver/wms'  //ruapuke

  // http://gisclm.rse-web.it:8080/geoserver/wms funziona guam
  // urlGeoserver: string = 'http://gisclm.rse-web.it:8080/geoserver/wms'  //guam
  // urlGeoserver: string = 'https://guam.ricerca.lan:8443/geoserver/wms'  //guam
  // urlGeoserver: string = 'http://gisclm.rse-web.it/geoserver/wms'  //guam2
  urlGeoserver: string = 'https://gisclm.rse-web.it/geoserver/wms'  //guam3

  // urlGeoserver: string = 'https://gisariam.rse-web.it/geoserver/wms'  //manus
  // urlGeoserver: string = 'http://manus.ricerca.lan:8080/geoserver/wms'

  // urlGeoserver: string = 'http://ric700596.ricerca.lan:8080/geoserver/wms'

  private extentItalia = transformExtent([11.4, 36, 13.4, 45], 'EPSG:4326', 'EPSG:3857');
  centroMappa = transform([12, 42], 'EPSG:4326', 'EPSG:3857')
  init_zoom = 5
  extentbuf = buffer(this.extentItalia, 1200000);  //+buffer 1200km

  layerRegioni = "regioni_EPSG3857_short_black"
  layerStato = "stato_EPSG3857"

  sottotitoloObs = 'MAPPE.Observations'
  scenarioObs = 'MAPPE.Reference Scenario'
  sottotitoloMods = 'MAPPE.Climate models'
  scenarioMods = 'MAPPE.Reference Scenario'
  sottotitoloModFut = 'MAPPE.Climate models'
  scenarioModFut = 'MAPPE.Future forecast'

  REF1 = { value: '0', name: 'REF1', viewValue: '1971-2000', fieldValue: '1971-01-01T12:00:00.000Z' } //PeriodoRefModelli, mappa Basso Sinistra
  private REF2 = { value: '1', name: 'REF2', viewValue: '1986-2005', fieldValue: '1986-01-01T12:00:00.000Z' }
  private REF3 = { value: '2', name: 'REF3', viewValue: '2006-2019', fieldValue: '2006-01-01T12:00:00.000Z' }
  private PeriodiPassato: ISelectData[] = [this.REF2, this.REF3];         //periodi x rianalisi (Ref2/Ref3)

  private FUT1 = { value: '1', name: 'FUT1', viewValue: '2021-2050', fieldValue: '2021-01-01T12:00:00.000Z' }
  private FUT2 = { value: '2', name: 'FUT2', viewValue: '2041-2070', fieldValue: '2041-01-01T12:00:00.000Z' }
  private FUT3 = { value: '3', name: 'FUT3', viewValue: '2071-2100', fieldValue: '2071-01-01T12:00:00.000Z' }
  private PeriodiFuturo: ISelectData[] = [this.FUT1, this.FUT2, this.FUT3];           //periodi futuro

  private YEAR = { value: '1', viewValue: 'Year', fieldValue: 'YEA' }
  private WINTER = { value: '2', viewValue: 'Winter', fieldValue: 'DJF' }
  private SPRINGTIME = { value: '3', viewValue: 'Springtime', fieldValue: 'MAM' }
  private SUMMER = { value: '4', viewValue: 'Summer', fieldValue: 'JJA' }
  private AUTUMN = { value: '5', viewValue: 'Autumn', fieldValue: 'SON' }
  Stagioni: ISelectData[] = [this.YEAR, this.WINTER, this.SPRINGTIME, this.SUMMER, this.AUTUMN];      //stagione rappresentata

  private ScenEmis: ISelectData[] = [       // Scenario emissivo
    { value: '1', viewValue: 'RCP 8.5', fieldValue: 'rcp85' },
    { value: '2', viewValue: 'RCP 4.5', fieldValue: 'rcp45' },
    { value: '3', viewValue: 'RCP 2.6', fieldValue: 'rcp26' }
  ];

  
  // private TipoRepsMods: ISelectData[] = [       //tipo di rappresentazione Value/Bias - attualmente non usato
  //   { value: '1', viewValue: 'Value', fieldValue: 'value' }, // x Modelli - periodo ref
  //   { value: '2', viewValue: 'Bias', fieldValue: 'bias' }
  // ];
  
  private TipoRepsModFut: ISelectData[] = [       //tipo di rappresentazione Value/Anomalia
    { value: '1', viewValue: 'Value', fieldValue: 'value' },   // x Modelli - futuro
    { value: '2', viewValue: 'Anomaly', fieldValue: 'anom' }
  ];
  
  //per FWI FWI FWI FWI FWI FWI FWI FWI FWI FWI FWI FWI FWI FWI FWI FWI
  REF1_FWI = { value: '1', name: 'REF1_FWI', viewValue: '2001-2021', fieldValue: '2001-01-01T12:00:00.000Z' }
  private PeriodiPassato_FWI: ISelectData[] = [this.REF1_FWI];           //periodi x rianalisi 
  
  private FUT1_FWI = { value: '1', name: 'FUT1_FWI', viewValue: '2021-2040', fieldValue: '2021-01-01T12:00:00.000Z' }
  private FUT2_FWI = { value: '2', name: 'FUT2_FWI', viewValue: '2041-2060', fieldValue: '2041-01-01T12:00:00.000Z' }
  private FUT3_FWI = { value: '3', name: 'FUT3_FWI', viewValue: '2061-2080', fieldValue: '2061-01-01T12:00:00.000Z' }
  private FUT4_FWI = { value: '4', name: 'FUT4_FWI', viewValue: '2081-2100', fieldValue: '2081-01-01T12:00:00.000Z' }
  private PeriodiFuturo_FWI: ISelectData[] = [this.FUT1_FWI, this.FUT2_FWI, this.FUT3_FWI, this.FUT4_FWI];   //periodi futuro per variabile FWI
  
  private ScenEmis_FWI= this.ScenEmis.filter(s => s.value !== '3')  //per FWI, senza RCP2.6

  getPeriodiPassato(): ISelectData[] { return this.PeriodiPassato; }
  getPeriodiPassato_FWI(): ISelectData[] { return this.PeriodiPassato_FWI; }  //per FWI
  // getStagioni(): ISelectData[] { return this.Stagioni; }
  getScenEmis(): ISelectData[] { return this.ScenEmis; }
  getScenEmis_FWI(): ISelectData[] { return this.ScenEmis_FWI; }  //per FWI
  getPeriodiFut(): ISelectData[] { return this.PeriodiFuturo; }
  getPeriodiFut_FWI(): ISelectData[] { return this.PeriodiFuturo_FWI; }  //per FWI
  getTipoRepsModFut(): ISelectData[] { return this.TipoRepsModFut; }

  // private TipoRepsModFut_valore = this.TipoRepsModFut.filter(s => s.value == '1')  //solo valore
  // getTipoRepsModFut_soloValore(): ISelectData[] { return this.TipoRepsModFut_valore; }

}


import { Injectable } from '@angular/core';
import { ISelectData } from '../interfacce';
import { transform, transformExtent } from 'ol/proj';
import { buffer } from 'ol/extent';
import View from 'ol/View';

@Injectable({ providedIn: 'root' })

export class GlobalsService {
  lingua = 'it-IT'          //lingua corrente dell'applicazione
  getLingua(): string { return this.lingua; }

  // workspace = 'CLIMED2'  //ruapuke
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
  layerStato = "stato_epsg3857"

  // myview = new View({ center: transform([12, 42], 'EPSG:4326', 'EPSG:3857'), zoom: 5, extent: this.extentItalia});
  // myview = new View({ center: transform([12, 42], 'EPSG:4326', 'EPSG:3857'), 
  //                     zoom: 5,
  //                     extent: this.extentbuf});


  sottotitoloObs = 'MAPPE.Observations'
  scenarioObs = 'MAPPE.Reference Scenario'
  sottotitoloMods = 'MAPPE.Climate models'
  scenarioMods = 'MAPPE.Reference Scenario'
  sottotitoloModFut = 'MAPPE.Climate models'
  scenarioModFut = 'MAPPE.Future forecast'

  REF1 = { value: '1', name: 'REF1', viewValue: '1971-2000', fieldValue: '1971_2000' }
  private REF2 = { value: '2', name: 'REF2', viewValue: '1986-2005', fieldValue: '1986_2005' }
  private REF3 = { value: '3', name: 'REF3', viewValue: '2006-2019', fieldValue: '2006_2019' }
  private PeriodiPassato: ISelectData[] = [           //periodi x rianalisi (Ref2/Ref3)
    this.REF2, this.REF3
  ];

  private FUT1 = { value: '1', name: 'FUT1', viewValue: '2021-2050', fieldValue: '2021_2050' }
  private FUT2 = { value: '2', name: 'FUT2', viewValue: '2041-2070', fieldValue: '2041_2070' }
  private FUT3 = { value: '3', name: 'FUT3', viewValue: '2071-2100', fieldValue: '2071_2100' }
  private PeriodiFuturo: ISelectData[] = [           //periodi futuro
    this.FUT1, this.FUT2, this.FUT3
  ];

  private YEAR = { value: '1', viewValue: 'Year', fieldValue: 'YEA' }
  private WINTER = { value: '2', viewValue: 'Winter', fieldValue: 'DJF' }
  private SPRINGTIME = { value: '3', viewValue: 'Springtime', fieldValue: 'MAM' }
  private SUMMER = { value: '4', viewValue: 'Summer', fieldValue: 'JJA' }
  private AUTUMN = { value: '5', viewValue: 'Autumn', fieldValue: 'SON' }
  private Stagioni: ISelectData[] = [             //stagione rappresentata
    this.YEAR, this.WINTER, this.SPRINGTIME, this.SUMMER, this.AUTUMN
  ];

  private ScenEmis: ISelectData[] = [       // Scenario emissivo
    { value: '1', viewValue: 'RCP 8.5', fieldValue: 'rcp85' },
    { value: '2', viewValue: 'RCP 4.5', fieldValue: 'rcp45' },
    { value: '3', viewValue: 'RCP 2.6', fieldValue: 'rcp26' }
  ];
  //per FWI
  private ScenEmis_FWI: ISelectData[] = [       // Scenario emissivo
    { value: '1', viewValue: 'RCP 8.5', fieldValue: 'rcp85' },
    { value: '2', viewValue: 'RCP 4.5', fieldValue: 'rcp45' }
  ];
  private TipoRepsMods: ISelectData[] = [       //tipo di rappresentazione Value/Bias
    { value: '1', viewValue: 'Value', fieldValue: 'vabs' }, // x Modelli - periodo ref
    { value: '2', viewValue: 'Bias', fieldValue: 'bias' }
  ];
  private TipoRepsModFut: ISelectData[] = [       //tipo di rappresentazione Value/Anomalia
    { value: '1', viewValue: 'Value', fieldValue: 'vabs' },   // x Modelli - futuro
    { value: '2', viewValue: 'Anomaly', fieldValue: 'anom' }
  ];
  //per FWI
  REF1_FWI = { value: '2', name: 'REF1_FWI', viewValue: '2001-2020', fieldValue: '2001_2020' }
  private PeriodiPassato_FWI: ISelectData[] = [           //periodi x rianalisi (Ref2/Ref3)
    this.REF1_FWI
  ];
  // private FUT1_FWI = { value: '1', name: 'FUT1_FWI', viewValue: '2001-2020', fieldValue: '2001_2020' }
  private FUT2_FWI = { value: '2', name: 'FUT2_FWI', viewValue: '2021-2040', fieldValue: '2021_2040' }
  private FUT3_FWI = { value: '3', name: 'FUT3_FWI', viewValue: '2041-2060', fieldValue: '2041_2060' }
  private FUT4_FWI = { value: '4', name: 'FUT3_FWI', viewValue: '2061-2080', fieldValue: '2061_2080' }
  private FUT5_FWI = { value: '5', name: 'FUT4_FWI', viewValue: '2081-2100', fieldValue: '2081_2100' }
  private PeriodiFuturo_FWI: ISelectData[] = [           //periodi futuro per variabile FWI
    this.FUT2_FWI, this.FUT3_FWI, this.FUT4_FWI, this.FUT5_FWI
  ];

  getPeriodiPassato(): ISelectData[] { return this.PeriodiPassato; }
  getPeriodiPassato_FWI(): ISelectData[] { return this.PeriodiPassato_FWI; }  //per FWI
  getStagioni(): ISelectData[] { return this.Stagioni; }
  getScenEmis(): ISelectData[] { return this.ScenEmis; }
  getScenEmis_FWI(): ISelectData[] { return this.ScenEmis_FWI; }  //per FWI
  getTipoRepsMods(): ISelectData[] { return this.TipoRepsMods; }
  getPeriodiFut(): ISelectData[] { return this.PeriodiFuturo; }
  getPeriodiFut_FWI(): ISelectData[] { return this.PeriodiFuturo_FWI; }  //per FWI
  getTipoRepsModFut(): ISelectData[] { return this.TipoRepsModFut; }


  //es CLIMED2:tas_obs_merida_sce_YEA_1986_2005_vabs
  getnomeLayerObs(variabile: string, ArchivioObs: string, Stagione: string, curPeriFV: string) {
    let nomeLayer = this.workspace + ':' + variabile;
    nomeLayer += '_obs';
    nomeLayer += '_' + ArchivioObs + '_sce'
    nomeLayer += '_' + Stagione
    nomeLayer += '_' + curPeriFV
    nomeLayer += '_vabs';
    // console.log('globals.service getnomeLayerObs ', nomeLayer)
    // this.wmsObs.getSource()?.updateParams({'LAYERS': nomeLayer});
    return nomeLayer
  }

  //   CLIMED2:tas_rcp85_mod_eucordex_sce_YEA_1986_2005_bias_merida
  //es CLIMED2:tas_rcp85_mod_eucordex_sce_YEA_1986_2005_vabs
  getnomeLayerModRef23(variabile: string, ScenEmis: string, ArchivioMods: string,
    Stagione: string, curPeriFV: string, TipoRepsMods: string,
    ArchivioObs: string) {
    let nomeLayer = this.workspace + ':' + variabile;
    nomeLayer += '_' + ScenEmis
    nomeLayer += '_mod';
    nomeLayer += '_' + ArchivioMods + '_sce'
    nomeLayer += '_' + Stagione
    nomeLayer += '_' + curPeriFV
    nomeLayer += '_' + TipoRepsMods
    if (TipoRepsMods == "bias") {
      nomeLayer += '_' + ArchivioObs
    }
    // console.log('globals.service getnomeLayerModRef23*', nomeLayer)
    return nomeLayer
  }

  //es CLIMED2:tas_rcp85_mod_eucordex_sce_yea_1986_2005_std
  getnomeLayerModRef23_std(variabile: string, ScenEmis: string, ArchivioMods: string,
    curStagFV: string, curPeriFV: string) {
    let nomeLayer = this.workspace + ':' + variabile.toLowerCase()
    nomeLayer += '_' + ScenEmis
    nomeLayer += '_mod';
    nomeLayer += '_' + ArchivioMods //+ '_sce'
    nomeLayer += '_sce'
    nomeLayer += '_' + curStagFV.toLowerCase()
    nomeLayer += '_' + curPeriFV
    nomeLayer += '_std';
    // console.log('globals.serviceA getnomeLayerModRef23_std', nomeLayer)
    return nomeLayer
  }

  //es: CLIMED2:tas_rcp85_mod_eucordex_sce_YEA_2021_2050_vabs
  //    CLIMED2:tas_rcp85_mod_eucordex_sce_YEA_2021_2050_anom
  getnomeLayerFut(variabile: string, ScenEmis: string, ArchivioMods: string,
    curStagFV: string, curPeriFV: string, TipoRepsModFut: string) {
    let nomeLayer = this.workspace + ':' + variabile;
    nomeLayer += '_' + ScenEmis
    nomeLayer += '_mod';
    nomeLayer += '_' + ArchivioMods + '_sce'
    nomeLayer += '_' + curStagFV
    nomeLayer += '_' + curPeriFV
    nomeLayer += '_' + TipoRepsModFut
    // console.log('globals.service getnomeLayerFut', nomeLayer)
    return nomeLayer
  };

  // CLIMED2:tas_rcp85_mod_eucordex_yea_2021_2050_std
  getnomeLayerFut_std(variabile: string, ScenEmis: string, ArchivioMods: string,
    curStagFV: string, curPeriFV: string) {
    let nomeLayer = this.workspace + ':' + variabile.toLowerCase()
    nomeLayer += '_' + ScenEmis
    nomeLayer += '_mod';
    nomeLayer += '_' + ArchivioMods
    nomeLayer += '_sce'
    nomeLayer += '_' + curStagFV.toLowerCase()
    nomeLayer += '_' + curPeriFV
    nomeLayer += '_std'
    // console.log('globals.service getnomeLayerFut_std', nomeLayer)
    return nomeLayer
  };

}


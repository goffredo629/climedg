import { Injectable } from '@angular/core';
import { ISelectData } from '../interfacce';

@Injectable({ providedIn: 'root' })

export class GlobalsServiceOld {
  workspace = 'CLIMEDP'
  urlGeoserver: string = 'http://gisaria.rse-web.it:8080/geoserver/wms'

  sottotitoloObs = 'MAPPE.Observations'
  scenarioObs = 'MAPPE.Reference Scenario'
  sottotitoloMods = 'MAPPE.Climate models'
  scenarioMods = 'MAPPE.Reference Scenario'
  sottotitoloModFut = 'MAPPE.Climate models'
  scenarioModFut = 'MAPPE.Future forecast'

  private ArchiviObs: ISelectData[] = [            //archivi osservazioni
    { value: '1', viewValue: 'E-OBS', fieldValue: 'eobs' },
    { value: '2', viewValue: 'MESAN', fieldValue: 'mesan' }
  ];
  private PeriodiObs: ISelectData[] = [           //periodi x archivi osservazioni (ref)
    { value: '1', viewValue: '1961-1990', fieldValue: '1961_1990' },
    { value: '2', viewValue: '1971-2000', fieldValue: '1971_2000' }
  ];
  private YEAR = { value: '1', viewValue: 'Year', fieldValue: 'YEA' }
  private WINTER = { value: '2', viewValue: 'Winter', fieldValue: 'DJF' }
  private SPRINGTIME = { value: '3', viewValue: 'Springtime', fieldValue: 'MAM' }
  private SUMMER = { value: '4', viewValue: 'Summer', fieldValue: 'JJA' }
  private AUTUMN = { value: '5', viewValue: 'Autumn', fieldValue: 'SON' }
  private Stagioni: ISelectData[] = [             //stagione rappresentata
    this.YEAR, this.WINTER, this.SPRINGTIME, this.SUMMER, this.AUTUMN
  ];

  private REF2 ={ value: '2', name: 'REF2', viewValue: '1986-2005', fieldValue: '1986_2005' }
  private REF3 ={ value: '3', name: 'REF3', viewValue: '2006-2019', fieldValue: '2006_2019' }
  private PeriodiPassato: ISelectData[] = [           //periodi x rianalisi (Ref2/Ref3)
    this.REF2, this.REF3
  ];

  private FUT1 ={ value: '1', name: 'FUT1', viewValue: '2021-2050', fieldValue: '2021_2050' }
  private FUT2 ={ value: '2', name: 'FUT2', viewValue: '2041-2070', fieldValue: '2041_2070' }
  private FUT3 ={ value: '3', name: 'FUT3', viewValue: '2071-2100', fieldValue: '2071_2100' }
  private PeriodiFuturo: ISelectData[] = [           //periodi futuro
    this.FUT1, this.FUT2, this.FUT3
  ];
  
  private ArchiviMods: ISelectData[] = [     //archivi modelli
    { value: '1', viewValue: 'Euro-CORDEX', fieldValue: 'eucordex' },
    { value: '2', viewValue: 'Med-CORDEX', fieldValue: 'mecordex' },
    { value: '3', viewValue: 'ENSEMBLES', fieldValue: 'ensembles' }
  ];
  private ScenEmis: ISelectData[] = [       // Scenario emissivo
    { value: '1', viewValue: 'RCP 8.5', fieldValue: 'rcp85' },
    { value: '2', viewValue: 'RCP 4.5', fieldValue: 'rcp45' },
    { value: '3', viewValue: 'RCP 2.6', fieldValue: 'rcp26' }
  ];
  private TipoRepsMods: ISelectData[] = [       //tipo di rappresentazione Value/Bias
    { value: '1', viewValue: 'Value', fieldValue: 'vabs' }, // x Modelli - periodo ref
    { value: '2', viewValue: 'Bias', fieldValue: 'bias' }
  ];
  private PeriodiFut: ISelectData[] = [             //periodi futuro
    { value: '1', viewValue: '2021-2050', fieldValue: '2021_2050' },
    { value: '2', viewValue: '2041-2070', fieldValue: '2041_2070' },
    { value: '3', viewValue: '2071-2100', fieldValue: '2071_2100' }
  ];
  private TipoRepsModFut: ISelectData[] = [       //tipo di rappresentazione Value/Anomalia
    { value: '1', viewValue: 'Value', fieldValue: 'vabs' },   // x Modelli - futuro
    { value: '2', viewValue: 'Anomalia', fieldValue: 'anom' }
  ];

  getArchiviObs(): ISelectData[] { return this.ArchiviObs; }
  getPeriodiObs(): ISelectData[] { return this.PeriodiObs; }
  getStagioni(): ISelectData[] { return this.Stagioni; }
  getArchiviMods(): ISelectData[] { return this.ArchiviMods; }
  getScenEmis(): ISelectData[] { return this.ScenEmis; }
  getTipoRepsMods(): ISelectData[] { return this.TipoRepsMods; }
  getPeriodiFut(): ISelectData[] { return this.PeriodiFut; }
  getTipoRepsModFut(): ISelectData[] { return this.TipoRepsModFut; }


  //es CLIMEDP:tasmax_obs_eobs_YEA_1971_2000_vabs
  getnomeLayerObs(variabile:string, indArchivioObs:string, indStagione:string, 
                  indPeriObs:string) {
    let nomeLayer = this.workspace + ':' + variabile;
    nomeLayer += '_obs';
    nomeLayer += '_' + this.ArchiviObs[(Number(indArchivioObs) - 1)].fieldValue
    nomeLayer += '_' + this.Stagioni[(Number(indStagione) - 1)].fieldValue
    nomeLayer += '_' + this.PeriodiObs[(Number(indPeriObs) - 1)].fieldValue
    nomeLayer += '_vabs';
    console.log('nomeLayerObs',nomeLayer)
    // this.wmsObs.getSource()?.updateParams({'LAYERS': nomeLayer});
    return nomeLayer
  }
  getnomeLayerObsStag(variabile:string, indArchivioObs:string, Stagione:string, 
                  indPeriObs:string) {
    let nomeLayer = this.workspace + ':' + variabile;
    nomeLayer += '_obs';
    nomeLayer += '_' + this.ArchiviObs[(Number(indArchivioObs) - 1)].fieldValue
    nomeLayer += '_' + Stagione
    nomeLayer += '_' + this.PeriodiObs[(Number(indPeriObs) - 1)].fieldValue
    nomeLayer += '_vabs';
    console.log('getnomeLayerObsStag',nomeLayer)
    // this.wmsObs.getSource()?.updateParams({'LAYERS': nomeLayer});
    return nomeLayer
  }


  //   CLIMEDP:tasmax_rcp85_mod_eucordex_YEA_1971_2000_bias_eobs
  //es CLIMEDP:tasmax_rcp85_mod_eucordex_YEA_1971_2000_vabs
  getnomeLayerMod(variabile:string,indScenEmis:string, indArchivioMods:string, 
                  indStagione:string, indPeriObs:string, indTipoRepsMods:string, 
                  indArchivioObs:string) {
    let nomeLayer = this.workspace + ':' + variabile;
    nomeLayer += '_' + this.ScenEmis[(Number(indScenEmis) - 1)].fieldValue
    nomeLayer += '_mod';
    nomeLayer += '_' + this.ArchiviMods[(Number(indArchivioMods) - 1)].fieldValue
    nomeLayer += '_' + this.Stagioni[(Number(indStagione) - 1)].fieldValue
    nomeLayer += '_' + this.PeriodiObs[(Number(indPeriObs) - 1)].fieldValue
    nomeLayer += '_' + this.TipoRepsMods[(Number(indTipoRepsMods) - 1)].fieldValue
    let curTipoRepsMods= this.TipoRepsMods[(Number(indTipoRepsMods) - 1)].viewValue
    if (curTipoRepsMods == "Bias") {
      nomeLayer += '_' + this.ArchiviObs[(Number(indArchivioObs) - 1)].fieldValue
    }
    console.log('getnomeLayerMod',nomeLayer)
    // this.wmsMod.getSource()?.updateParams({'LAYERS': nomeLayer});
    return nomeLayer
  }

  //es CLIMEDP:tasmax_rcp85_mod_eucordex_yea_1971_2000_std
  getnomeLayerMod_std(variabile:string,indScenEmis:string, indArchivioMods:string, 
                      indStagione:string, indPeriObs:string) {
    let nomeLayer = this.workspace + ':' + variabile;
    nomeLayer += '_' + this.ScenEmis[(Number(indScenEmis) - 1)].fieldValue
    nomeLayer += '_mod';
    nomeLayer += '_' + this.ArchiviMods[(Number(indArchivioMods) - 1)].fieldValue
    nomeLayer += '_' + this.Stagioni[(Number(indStagione) - 1)].fieldValue.toLowerCase()
    nomeLayer += '_' + this.PeriodiObs[(Number(indPeriObs) - 1)].fieldValue
    nomeLayer += '_std';
    console.log('nomeLayerMod_std',nomeLayer)
    return nomeLayer
  }

  //es: CLIMEDP:tasmax_rcp85_mod_eucordex_YEA_2021_2050_vabs
  //    CLIMEDP:tasmax_rcp85_mod_eucordex_YEA_2021_2050_anom
  getnomeLayerFut(variabile:string,indScenEmis:string, indArchivioMods:string, 
                  indStagione:string, indPeriFut:string, indTipoRepsModFut:string) {
    let nomeLayer = this.workspace + ':' + variabile;
    nomeLayer += '_' + this.ScenEmis[(Number(indScenEmis) - 1)].fieldValue
    nomeLayer += '_mod';
    nomeLayer += '_' + this.ArchiviMods[(Number(indArchivioMods) - 1)].fieldValue
    nomeLayer += '_' + this.Stagioni[(Number(indStagione) - 1)].fieldValue
    nomeLayer += '_' + this.PeriodiFut[(Number(indPeriFut) - 1)].fieldValue
    nomeLayer += '_' + this.TipoRepsModFut[(Number(indTipoRepsModFut) - 1)].fieldValue
    console.log('getnomeLayerFut',indPeriFut,nomeLayer)
    return nomeLayer
  };

  // CLIMEDP:tasmax_rcp85_mod_eucordex_yea_2021_2050_std
  getnomeLayerFut_std(variabile: string, indScenEmis: string, indArchivioMods: string,
                      indStagione: string, indPeriFut: string) {
    let nomeLayer = this.workspace + ':' + variabile;
    nomeLayer += '_' + this.ScenEmis[(Number(indScenEmis) - 1)].fieldValue
    nomeLayer += '_mod';
    nomeLayer += '_' + this.ArchiviMods[(Number(indArchivioMods) - 1)].fieldValue
    nomeLayer += '_' + this.Stagioni[(Number(indStagione) - 1)].fieldValue.toLowerCase()
    nomeLayer += '_' + this.PeriodiFut[(Number(indPeriFut) - 1)].fieldValue
    nomeLayer += '_std'
    console.log('getnomeLayerFut_std', nomeLayer)
    return nomeLayer
  };

}


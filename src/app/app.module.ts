import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// import { MyNavComponent } from './my-nav/my-nav.component';
// import { MyTableComponent } from './ex_pagine/my-table/my-table.component';
// import { MyDashComponent } from './ex_pagine/my-dash/my-dash.component';
import { MaterialModule } from './modules/material.module';

// import { PaginaComponent } from './ex_components/pagina/pagina.component'; 
import { MapRef } from './components/map-ref/mapRef.component';
import { ScalelineComponent } from './components/scaleline/scaleline.component';
// import { MappaComponent } from './ex_components/map-cmp/mapCmp.component';
// import { LayoutComponent } from './ex_components/layout/layout.component';

import { GeneraleGridComponent } from './pagine/generale-grid/generale-grid.component';
import { IntroClimedComponent } from './pagine/intro_climed/intro_climed.component';
// import { LayoutComponentTas } from './ex_pagine/layoutTas/layoutTas.component';
// import { LayoutComponentTmin } from './ex_pagine/layoutTmin/layoutTmin.component';
// import { LayoutComponentTmax } from './ex_pagine/layoutTmax/layoutTmax.component';
// import { LayoutComponentPrec } from './ex_pagine/layoutPrec/layoutPrec.component';

import { SidenavComponent } from './components/sidenav/sidenav.component';
// import { MousePositionComponent } from './components/mouse-position/mouse-position.component';
// import { ObsInfoComponent } from './ex_components/Obs-info/obs-info.component'  //da cancellare
// import { PassatoInfoComponent } from './ex_components/Passato-info/passato-info.component'
import { PanelInfoComponent } from './components/Panel-info/panel-info.component'
// import { ModsInfoComponent } from './ex_components/Mods-info/mods-info.component'
// import { ModFutInfoComponent } from './ex_components/ModFut-info/mod-fut-info.component'
// import { FuturoInfoComponent } from './ex_components/Futuro-info/futuro-info.component'

// import { SelectComponent } from './ex_components/select/select.component';
import { SelectGeneralComponent } from './components/selectgeneral/selectgeneral.component';
// import { SelectGeneralNewComponent } from './ex_components/selectgeneralnew/selectgeneralnew.component';
// import { Globals } from './services/globale';
import { DialogGrafici } from './components/dialog-grafici/dialog-grafici';

//PAGINE VARIABILI NETCDF
import { TasAdjNcComponent } from './pagine_nc/tas_adj_nc/tas_adj_nc.component';
import { TasMinAdjNcComponent } from './pagine_nc/tasmin_adj_nc/tasmin_adj_nc.component';
import { TasMaxAdjNcComponent } from './pagine_nc/tasmax_adj_nc/tasmax_adj_nc.component';
import { PrecipitazioneNcComponent } from './pagine_nc/precipitazione_nc/precipitazione_nc.component';
import { WindNcComponent } from './pagine_nc/wind_nc/wind_nc.component';
import { WindmaxNcComponent } from './pagine_nc/windmax_nc/windmax_nc.component';
import { SUNcComponent } from './pagine_nc/su_nc/su_nc.component';
import { TRNcComponent } from './pagine_nc/tr_nc/tr_nc.component';
import { FDNcComponent } from './pagine_nc/fd_nc/fd_nc.component';
import { CDDNcComponent } from './pagine_nc/cdd_nc/cdd_nc.component';
import { CFDNcComponent } from './pagine_nc/cfd_nc/cfd_nc.component';
import { CSUNcComponent } from './pagine_nc/csu_nc/csu_nc.component';
import { HWDINcComponent } from './pagine_nc/hwdi_nc/hwdi_nc.component';
import { HWFINcComponent } from './pagine_nc/hwfi_nc/hwfi_nc.component';
import { R99PNcComponent } from './pagine_nc/r99p_nc/r99p_nc.component';
import { R99PTOTNcComponent } from './pagine_nc/r99ptot_nc/r99ptot_nc.component';
import { DroughtNcComponent } from './pagine_nc/drought_nc/drought_nc.component';
import { StormNcComponent } from './pagine_nc/storm_nc/storm_nc.component';
import { SchedaOldComponent } from './components/schedaOld/scheda.component';

//PAGINE SINGOLE VARIABILI
import { TasComponent } from './pagine/tas/tas.component';
import { TasminComponent } from './pagine/tasmin/tasmin.component';
import { TasmaxComponent } from './pagine/tasmax/tasmax.component';
import { PrecipitazioneComponent } from './pagine/precipitazione/precipitazione.component';
import { WindComponent } from './pagine/wind/wind.component'
import { WindmaxComponent } from './pagine/windmax/windmax.component'
import { SUComponent } from './pagine/su/su.component';
import { TRComponent } from './pagine/tr/tr.component';
import { FDComponent } from './pagine/fd/fd.component';
// import { FwiComponent } from './pagine/fwi/fwi.component';
import { FwiNcComponent } from './pagine_nc/fwi_nc/fwi_nc.component';
import { CDDComponent } from './pagine/cdd/cdd.component';
import { CFDComponent } from './pagine/cfd/cfd.component';
import { CSUComponent } from './pagine/csu/csu.component';
import { DroughtComponent } from './pagine/drought/drought.component';
import { StormComponent } from './pagine/storm/storm.component';
import { HWDIComponent } from './pagine/hwdi/hwdi.component';
import { HWFIComponent } from './pagine/hwfi/hwfi.component';
import { R99PComponent } from './pagine/r99p/r99p.component';
import { R99PTOTComponent } from './pagine/r99ptot/r99ptot.component';
//variabil Adj
import { TasAdjComponent } from './pagine/tas_adj/tas_adj.component';
import { TasmaxAdjComponent } from './pagine/tasmax_adj/tasmax_adj.component';
import { TasminAdjComponent } from './pagine/tasmin_adj/tasmin_adj.component';
//PAGINE OVERVIEW
import { IntroIndEnergComponent } from './pagine/intro_ind_energ/intro_ind_energ.component';
import { IntroIndEtccdiComponent } from './pagine/intro_ind_etccdi/intro_ind_etccdi.component';
import { IntroVarMeteoComponent } from './pagine/intro_var_meteo/intro_var_meteo.component';
import { MuhzComponent } from './pagine/muhz/muhz.component';
import { Wsl95Component } from './pagine/wsl95/wsl95.component';

//TABS GRUPPI DI VARIABILI
import { VarMeteoComponent } from './components/var-meteo/var-meteo.component';
import { IndiciEtccdiComponent } from './components/indici-etccdi/indici-etccdi.component';
import { IndiciEnergeticiComponent } from './components/indici-energetici/indici-energetici.component';
import { VarMeteoSchedeComponent } from './components/var-meteo-schede/var-meteo-schede.component';
import { IndiciEtccdiSchedeComponent } from './components/indici-etccdi-schede/indici-etccdi-schede.component';
import { IndiciEnergeticiSchedeComponent } from './components/indici-energetici-schede/indici-energetici-schede.component';
import { SchedaNewComponent } from './components/schedaNew/schedaNew.component';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    AppComponent,
    // MyNavComponent,
    SidenavComponent,
    GeneraleGridComponent,
    IntroClimedComponent,
    // LayoutComponentTas,
    // LayoutComponentTmin,
    // LayoutComponentTmax,
    // LayoutComponentPrec,

    // MyTableComponent,
    // MyDashComponent,
    // PaginaComponent,
    MapRef,
    ScalelineComponent,
    // MappaComponent,
    // LayoutComponent,

    // ObsInfoComponent,
    // PassatoInfoComponent,
    PanelInfoComponent,
    // ModsInfoComponent,
    // ModFutInfoComponent,
    // FuturoInfoComponent,

    // SelectComponent,
    SelectGeneralComponent,
    // SelectGeneralNewComponent,
    DialogGrafici,
    // MousePositionComponent
    
    SchedaOldComponent,
    SchedaNewComponent,
    //PAGINE VARIABILI NETCDF
    TasAdjNcComponent,
    TasMinAdjNcComponent,
    TasMaxAdjNcComponent,
    PrecipitazioneNcComponent,
    WindNcComponent,
    WindmaxNcComponent,
    SUNcComponent,
    TRNcComponent,
    FDNcComponent,
    CDDNcComponent,
    CFDNcComponent,
    CSUNcComponent,
    HWDINcComponent,
    HWFINcComponent,
    R99PNcComponent,
    R99PTOTNcComponent,
    DroughtNcComponent,
    StormNcComponent,
    //PAGINE SINGOLE VARIABILI
    TasComponent,
    TasminComponent,
    TasmaxComponent,
    PrecipitazioneComponent,
    WindComponent,
    WindmaxComponent,
    SUComponent,
    TRComponent,
    FDComponent,
    // FwiComponent,
    FwiNcComponent,
    CDDComponent,
    CFDComponent,
    CSUComponent,
    DroughtComponent,
    StormComponent,
    HWDIComponent,
    HWFIComponent,
    R99PComponent,
    R99PTOTComponent,
    //variabil Adj
    TasAdjComponent,
    TasmaxAdjComponent,
    TasminAdjComponent,
    //PAGINE OVERVIEW
    IntroIndEnergComponent,
    IntroIndEtccdiComponent,
    IntroVarMeteoComponent,
    //pagine statiche
    MuhzComponent,
    Wsl95Component,
    //TABS GRUPPI DI VARIABILI
    VarMeteoSchedeComponent,
    IndiciEtccdiSchedeComponent,
    IndiciEnergeticiSchedeComponent,
    VarMeteoComponent,
    IndiciEtccdiComponent,
    IndiciEnergeticiComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    TranslateModule.forRoot({
      defaultLanguage: 'en-US',
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

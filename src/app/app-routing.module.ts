import { NgModule } from '@angular/core';
import { RouterModule, Routes, } from '@angular/router';

import { GeneraleGridComponent } from './pagine/generale-grid/generale-grid.component';
import { IntroClimedComponent } from './pagine/intro_climed/intro_climed.component';
// import { GeneraleOldComponent } from './pagine/generale_old/generale_old.component';
import { TasComponent } from './pagine/tas/tas.component';
import { TasminComponent } from './pagine/tasmin/tasmin.component';
import { TasmaxComponent } from './pagine/tasmax/tasmax.component';
import { PrecipitazioneComponent } from './pagine/precipitazione/precipitazione.component';
import { WindComponent } from './pagine/wind/wind.component';
import { WindmaxComponent } from './pagine/windmax/windmax.component';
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

// import { LayoutComponentTas } from './ex_pagine/layoutTas/layoutTas.component';
// import { LayoutComponentTmin } from './ex_pagine/layoutTmin/layoutTmin.component';
// import { LayoutComponentTmax } from './ex_pagine/layoutTmax/layoutTmax.component';
// import { LayoutComponentPrec } from './ex_pagine/layoutPrec/layoutPrec.component';

// import { MyDashComponent } from './ex_pagine/my-dash/my-dash.component';
// import { MyTableComponent} from './ex_pagine/my-table/my-table.component';
// import { PaginaComponent} from './ex_components/pagina/pagina.component';
// import { MappaComponent} from './ex_components/map-cmp/mapCmp.component';
// import { LayoutComponent } from './components/layout/layout.component';

import { VarMeteoComponent } from './components/var-meteo/var-meteo.component';
import { IndiciEtccdiComponent } from './components/indici-etccdi/indici-etccdi.component';
import { IndiciEnergeticiComponent } from './components/indici-energetici/indici-energetici.component';
import { VarMeteoSchedeComponent } from './components/var-meteo-schede/var-meteo-schede.component';
import { IndiciEtccdiSchedeComponent } from './components/indici-etccdi-schede/indici-etccdi-schede.component';
import { IndiciEnergeticiSchedeComponent } from './components/indici-energetici-schede/indici-energetici-schede.component';

const routes: Routes = [
  { path: '', component: GeneraleGridComponent },     //default
  { path: 'home', component: GeneraleGridComponent },
  // {path: 'generaleold', component: GeneraleOldComponent},
  { path: 'tas', component: TasComponent },
  { path: 'tasmin', component: TasminComponent },
  { path: 'tasmax', component: TasmaxComponent },
  { path: 'precipitazione', component: PrecipitazioneComponent },
  { path: 'wind', component: WindComponent },
  { path: 'windmax', component: WindmaxComponent },
  { path: 'su', component: SUComponent },
  { path: 'tr', component: TRComponent },
  { path: 'fd', component: FDComponent },
  // { path: 'fwi', component: FwiComponent },
  { path: 'fwi_nc', component: FwiNcComponent },   //per FWI con servizio wms da store Netcdf con dimensione temporale 
  { path: 'cdd', component: CDDComponent },
  { path: 'cfd', component: CFDComponent },
  { path: 'csu', component: CSUComponent },
  { path: 'drought', component: DroughtComponent },
  { path: 'storm', component: StormComponent },
  { path: 'hwdi', component: HWDIComponent },
  { path: 'hwfi', component: HWFIComponent },
  { path: 'r99p', component: R99PComponent },
  { path: 'r99ptot', component: R99PTOTComponent },

  { path: 'tas_adj', component: TasAdjComponent },
  { path: 'tasmin_adj', component: TasminAdjComponent },
  { path: 'tasmax_adj', component: TasmaxAdjComponent },

  // {path: 'tas_layout', component: LayoutComponentTas},
  // {path: 'tasmin_layout', component: LayoutComponentTmin},
  // {path: 'tasmax_layout', component: LayoutComponentTmax},
  // {path: 'prec_layout', component: LayoutComponentPrec},

  { path: 'climed', component: IntroClimedComponent },
  { path: 'var_meteo_schede', component: VarMeteoSchedeComponent },
  { path: 'indici_etccdi_schede', component: IndiciEtccdiSchedeComponent },
  { path: 'indici_energetici_schede', component: IndiciEnergeticiSchedeComponent },
  { path: 'var_meteo_old', component: VarMeteoComponent },
  { path: 'indici_etccdi_old', component: IndiciEtccdiComponent },
  { path: 'indici_energetici_old', component: IndiciEnergeticiComponent },

  // {path: 'dashboard', component: MyDashComponent, data: { animation: 'dashboard'} },
  // {path: 'table', component: MyTableComponent},
  // {path: 'MappaComponent', component: MappaComponent},
  // {path: 'pagina', component: PaginaComponent},

  // {path: 'LayoutComponent', component: LayoutComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }






// const routes: Routes = [
//   {path: '', component: MyDashComponent},
//   {path: 'dashboard', component: MyDashComponent, data: { animation: 'dashboard'}},
//   {path: 'table', component: MyTableComponent, data: { animation: 'table'}},
//   {path: 'MappaComponent', component: MappaComponent, data: { animation: 'uno'}},
//   {path: 'pagina', component: PaginaComponent, data: { animation: 'due'}},
//   {path: 'temperatura', component: TemperaturaComponent, data: { animation: 'tre'}},
//   {path: 'LayoutComponent', component: LayoutComponent}
// ];

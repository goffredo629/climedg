import { Component } from '@angular/core';
// import {MatTableModule} from '@angular/material/table';
import { GlobalsService } from '../../services/globals.service';

interface rigaTabella {
  nameMod: string;
  id: number;
  rcp85: string;
  rcp45: string;
  rcp26: string;
}

const TAB_Modelli: rigaTabella[] = [
  { id: 1, nameMod: 'ICHEC-EC-EARTH_CLMcom-CCLM4', rcp85: 'X', rcp45: 'X', rcp26: 'X' },
  { id: 2, nameMod: 'ICHEC-EC-EARTH_KNMI-RACMO22E', rcp85: 'X', rcp45: 'X', rcp26: 'X' },
  { id: 3, nameMod: 'ICHEC-EC-EARTH_SMHI-RCA4', rcp85: 'X', rcp45: 'X', rcp26: 'X' },
  { id: 4, nameMod: 'MOHC-HadGEM2-ES_KNMI-RACMO22E', rcp85: 'X', rcp45: 'X', rcp26: 'X' },
  { id: 5, nameMod: 'MOHC-HadGEM2-ES_SMHI-RCA4', rcp85: 'X', rcp45: 'X', rcp26: 'X' },
  { id: 6, nameMod: 'MPI-M-MPI-ESM-LR_SMHI-RCA4 ', rcp85: 'X', rcp45: 'X', rcp26: 'X' },
  { id: 7, nameMod: 'CNRM-CERFACS-CNRM-CM5_KNMI-RACMO22E', rcp85: 'X', rcp45: 'X', rcp26: 'X' },
  { id: 8, nameMod: 'CNRM-CERFACS-CNRM-CM5_CLMcom-CCLM4', rcp85: 'X', rcp45: 'X', rcp26: '' },
  { id: 9, nameMod: 'CNRM-CERFACS-CNRM-CM5_SMHI-RCA4', rcp85: 'X', rcp45: 'X', rcp26: '' },
  { id: 10, nameMod: 'IPSL-IPSL-CM5A-MR_SMHI-RCA4', rcp85: 'X', rcp45: 'X', rcp26: '' },
  { id: 11, nameMod: 'MOHC-HadGEM2-ES_CLMcom-CCLM4', rcp85: 'X', rcp45: 'X', rcp26: '' },
  { id: 12, nameMod: 'MPI-M-MPI-ESM-LR_CLMcom-CCLM4', rcp85: 'X', rcp45: 'X', rcp26: '' },
];

@Component({
  selector: 'intro-climed',
  templateUrl: './intro_climed.component.html',
  styleUrls: ['./intro_climed.component.scss']
})


export class IntroClimedComponent {
  linguacorrente = ''
  linguaItaliano = false;

  downloadPDF(filename: string) {
    // console.log('faccio download')
    let link = document.createElement("a");
    link.download = filename;
    link.href = `assets/pdf/${filename}`;
    link.click();
  }

  constructor(private globale: GlobalsService) {
    // console.log('IntroClimedComponent translateService.currentLang ',this.translateService.currentLang)
    // console.log('IntroClimedComponent this.globale.getLingua',this.globale.getLingua())
    this.linguacorrente = this.globale.getLingua()

    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    console.log('Home constructor', this.linguacorrente, this.linguaItaliano)
  }

  displayedColumns: string[] = ['demo-id', 'demo-name', 'demo-rcp85', 'demo-rcp45', 'demo-rcp26'];
  dataSource = TAB_Modelli;

  ngDoCheck() {
    this.linguacorrente = this.globale.getLingua()
    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    console.log('IntroClimedComponent ngDoCheck2', this.linguacorrente, this.linguaItaliano)
  }

}

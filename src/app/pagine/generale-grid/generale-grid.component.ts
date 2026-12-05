import { Component } from '@angular/core';
import { GlobalsService } from '../../services/globals.service';

@Component({
  selector: 'app-generale-grid',
  templateUrl: './generale-grid.component.html',
  styleUrls: ['./generale-grid.component.scss']
})
export class GeneraleGridComponent {
  linguacorrente = ''
  linguaItaliano = false;

  constructor(private globale: GlobalsService) { 
    // console.log('Home translateService.currentLang ',this.translateService.currentLang)
    // console.log('Home this.globale.getLingua',this.globale.getLingua())
    this.linguacorrente = this.globale.getLingua()

    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    // console.log('GeneraleGridComponent constructor', this.linguacorrente, this.linguaItaliano )
  }

  ngDoCheck() {
    this.linguacorrente = this.globale.getLingua()
    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    // console.log('GeneraleGridComponent ngDoCheck2', this.linguacorrente, this.linguaItaliano )
  }



}

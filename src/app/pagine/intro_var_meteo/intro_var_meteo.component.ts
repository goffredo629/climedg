import { Component } from '@angular/core';
import { GlobalsService } from '../../services/globals.service';

@Component({
  selector: 'intro-var-meteo',
  templateUrl: './intro_var_meteo.component.html',
  styleUrls: ['./intro_var_meteo.component.scss']
})
export class IntroVarMeteoComponent {
  linguacorrente = ''
  linguaItaliano = false;

  constructor(private globale: GlobalsService) {
    this.linguacorrente = this.globale.getLingua()

    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    // console.log('IntroVarMeteoComponent constructor', this.linguacorrente, this.linguaItaliano )
  }

  ngDoCheck() {
    this.linguacorrente = this.globale.getLingua()
    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    // console.log('IntroVarMeteoComponent ngDoCheck2', this.linguacorrente, this.linguaItaliano )
  }

}

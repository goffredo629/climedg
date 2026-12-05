import { Component } from '@angular/core';
import { GlobalsService } from '../../services/globals.service';

@Component({
  selector: 'intro-ind-energetici',
  templateUrl: './intro_ind_energ.component.html',
  styleUrls: ['./intro_ind_energ.component.scss']
})
export class IntroIndEnergComponent {
  linguacorrente = ''
  linguaItaliano = false;

  constructor(private globale: GlobalsService) { 
    this.linguacorrente = this.globale.getLingua()

    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    // console.log('IntroIndEtccdiComponent constructor', this.linguacorrente, this.linguaItaliano )
  }

  ngDoCheck() {
    this.linguacorrente = this.globale.getLingua()
    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    // console.log('IntroIndEtccdiComponent ngDoCheck2', this.linguacorrente, this.linguaItaliano )
  }
  
}

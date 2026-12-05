import { Component } from '@angular/core';
import { GlobalsService } from '../../services/globals.service';

@Component({
  selector: 'wsl95',
  templateUrl: './wsl95.component.html',
  styleUrls: ['./wsl95.component.scss']
})
export class Wsl95Component {
  linguacorrente = ''
  linguaItaliano = false;

  constructor(private globale: GlobalsService) {
    this.linguacorrente = this.globale.getLingua()

    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    // console.log('Wsl95Component', this.linguacorrente, this.linguaItaliano)
  }

  ngDoCheck() {
    this.linguacorrente = this.globale.getLingua()
    this.linguaItaliano = (this.linguacorrente == 'it-IT') ? true : false
    // console.log('Wsl95Component ngDoCheck2', this.linguacorrente, this.linguaItaliano)
  }

}

import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ISelectData } from '../../interfacce';

@Component({
  selector: 'select-general',
  templateUrl: './selectgeneral.component.html',
  styleUrls: ['./selectgeneral.component.css']
})
export class SelectGeneralComponent implements OnInit{
  @Input() traduci: boolean = false;
  @Input() arOpzioni: ISelectData[] = [];
  @Input() iniOpt: string = ''
  @Input() lblTitolo: string = ''
  @Input() disabilitato: boolean = false;
  @Output() selezionato = new EventEmitter<string>();

  selectedOpt = '1'

  ngOnInit(): void { this.selectedOpt = this.iniOpt }

  seleziona() {
    // console.log('this.selectedOpt',this.selectedOpt, this.arOpzioni)
    this.selezionato.emit(this.selectedOpt);
  }
}

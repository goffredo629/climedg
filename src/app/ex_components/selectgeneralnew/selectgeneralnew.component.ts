import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ISelectData } from '../../interfacce';

@Component({
  selector: 'select-general-new',
  templateUrl: './selectgeneralnew.component.html',
  styleUrls: ['./selectgeneralnew.component.css']
})
export class SelectGeneralNewComponent implements OnInit{
  @Input() traduci: boolean = false;
  @Input() arOpzioni: ISelectData[] = [];
  @Input() iniOpt: string = ''
  @Input() lblTitolo: string = ''
  @Output() selezionato = new EventEmitter<string>();

  selectedOpt = '1'

  ngOnInit(): void { 
    this.selectedOpt = this.iniOpt 
    // console.log('ngOnInitngOnInit',this.selectedOpt, this.arOpzioni)
  }

  seleziona() {
    // console.log('this.selectedOpt',this.selectedOpt, this.arOpzioni)
    this.selezionato.emit(this.selectedOpt);
  }
}

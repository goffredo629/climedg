import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

interface Periodi {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'select-periodo',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.css']
})
export class SelectComponent implements OnInit{
  @Input() arOpzioni: Periodi[] = [];
  @Input() iniPref: string= ''
  @Input() lblTitolo: string = ''
  @Output() selezionato = new EventEmitter<string>();

  selectedPer = '1' 

  ngOnInit(): void {
    this.selectedPer = this.iniPref 
  }

  seleziona() {
    console.log(this.selectedPer)
    this.selezionato.emit(this.selectedPer);
  }



}

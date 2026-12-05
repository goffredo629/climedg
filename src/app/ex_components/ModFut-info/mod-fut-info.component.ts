import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ISelectData } from '../../interfacce';

@Component({
  selector: 'mod-fut-info',
  templateUrl: './mod-fut-info.component.html',
  styleUrls: ['./mod-fut-info.component.css']
})
export class ModFutInfoComponent implements OnInit {
  @Input() PeriodiFut: ISelectData[] = []  //periodi futuro
  @Input() indPeriodoFut: string= '1'
  @Input() TipoReps: ISelectData[] = []  //tipo di rappresentazione Value/Anomalia
  @Input() indTipoReps: string= '1'
  
  @Output() selezPeriodo = new EventEmitter<string>();  //selezione periodo futuro
  @Output() selezTipoReps = new EventEmitter<string>();
  
  @Input() archivioMods: string = ''
  @Input() scenEmis: string = ''

  curPeri: string= ''
  curTipoReps: string= ''


  ngOnInit(): void {
    this.curPeri = this.PeriodiFut[Number(this.indPeriodoFut) - 1].viewValue
    this.curTipoReps = this.TipoReps[Number(this.indTipoReps) - 1].viewValue
    // console.log( this.curTipoReps)
  }

  step = -1;
  setStep(index: number) { this.step = index; }
  nextStep() { this.step++; }
  prevStep() { this.step--; }

  onSelezPeriodo(indice: string) {    // window.alert(`You just selected ${indice}!`); 
    this.indPeriodoFut= indice
    this.curPeri = this.PeriodiFut[(Number(this.indPeriodoFut) - 1)].viewValue
    this.selezPeriodo.emit(this.indPeriodoFut);
  }

  onSelezTipoReps(indice: string) {
    this.indTipoReps= indice
    this.curTipoReps = this.TipoReps[(Number(this.indTipoReps) - 1)].viewValue
    this.selezTipoReps.emit(this.indTipoReps);
  }
}



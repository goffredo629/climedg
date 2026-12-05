import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ISelectData } from '../../interfacce';

@Component({
  selector: 'obs-info',
  templateUrl: './obs-info.component.html',
  styleUrls: ['./obs-info.component.css']
})
export class ObsInfoComponent implements OnInit {
  @Input() ArchiviObs: ISelectData[] = []  //archivi osservazioni
  @Input() indArchivio: string= ''
  @Input() PeriodiObs: ISelectData[] = []  //periodi x archivi osservazioni
  @Input() indPeri: string= ''
  @Input() Stagioni: ISelectData[] = []   //stagione rappresentata
  @Input() indStagione: string= ''
  @Output() selezArchivio = new EventEmitter<string>();
  @Output() selezPeriodo = new EventEmitter<string>();
  @Output() selezStagione = new EventEmitter<string>();

  curArch: string= ''
  curPeri: string= ''
  curStag: string= ''
  // curPeriFW: string= ''

  ngOnInit(): void {
    this.curPeri = this.PeriodiObs[Number(this.indPeri) - 1].viewValue
    this.curArch = this.ArchiviObs[Number(this.indArchivio)-1].viewValue
    this.curStag = this.Stagioni[Number(this.indStagione) - 1].viewValue
    console.log('ObsInfoComponent ', this.curPeri, this.curArch, this.indStagione,  this.curStag)
  }
  
  step = -1;
  setStep(index: number) { this.step = index; }
  nextStep() { this.step++; }
  prevStep() { this.step--; }

  onSelezPeriodo(indice: string) {    // window.alert(`You just selected ${indice}!`); 
    this.indPeri= indice
    this.curPeri = this.PeriodiObs[(Number(this.indPeri) - 1)].viewValue
    // this.curPeriFW = this.PeriodiObs[(Number(this.indPeri) - 1)].fieldValue
    // console.log('onSelezPeriodo',this.indPeri,this.curPeri,this.curPeriFW)
    this.selezPeriodo.emit(this.indPeri);
    // this.selezPeriodo.emit(this.curPeriFW);
  }
  // onSelezPeriodo(periodo: string) {    // window.alert(`You just selected ${indice}!`); 
  //   console.log('onSelezPeriodo',periodo,this.PeriodiObs)
  //   // const peri= this.PeriodiObs.filter(viewValue=)
  //   const peri = this.PeriodiObs.filter(p => p.value === periodo);
  //   console.log('peri',peri)
  //   this.curPeriFW = peri[0].fieldValue
  //   // this.selezPeriodo.emit(this.indPeri);
  //   this.selezPeriodo.emit(this.curPeriFW);
  // }

  onSelezArchivio(indice: string) { 
    this.indArchivio= indice
    this.curArch = this.ArchiviObs[(Number(this.indArchivio) - 1)].viewValue
    this.selezArchivio.emit(this.indArchivio);
  }

  // onSelezStagione(indice: string) {
  //   this.indStagione= indice
  //   this.curStag = this.Stagioni[(Number(this.indStagione) - 1)].viewValue
  //   this.selezStagione.emit(this.indStagione);
  // }
  onSelezStagioneNew(indice: string) {
    this.indStagione= indice
    const stag = this.Stagioni.filter(s => s.value === indice);
    this.curStag = stag[0]! && stag[0].viewValue
    // console.log('onSelezStagioneNew',indice,'curStag',this.curStag,this.Stagioni)
    this.selezStagione.emit(this.indStagione);
  }
}


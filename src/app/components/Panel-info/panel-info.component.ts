import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ISelectData } from '../../interfacce';

@Component({
  selector: 'panel-info',
  templateUrl: './panel-info.component.html',
  styleUrls: ['./panel-info.component.css']
})
export class PanelInfoComponent implements OnInit {
  @Input() ArchivioObs: string= ''         // merida

  @Input() PeriodiObs: ISelectData[] = []  //periodi x archivi osservazioni
  @Input() PeriodiPassato: ISelectData[] = []  //periodi passato
  @Input() indPeri: string = ''
  @Input() disabilitaPeriodiPassato: boolean = false;   //disabilita la selezione dei periodi del passato
  @Input() Stagioni: ISelectData[] = []   //stagione rappresentata
  @Input() indStagione: string = ''
  @Input() disabilitaStagioni: boolean = false;   //disabilita la selezione delle stagioni

  @Input() ArchivioMods: string = ''       // eucordex
  @Input() ScenEmis: ISelectData[] = []   // Scenario emissivo
  @Input() indScenEmis: string = ''
  @Input() PeriodoRefModelli: string = ''

  @Input() PeriodiFut: ISelectData[] = []  //periodi futuro
  @Input() indPeriodoFut: string= ''
  @Input() TipoRepsFut: ISelectData[] = []  //tipo di rappresentazione Value/Anomalia
  @Input() indTipoRepsFut: string= ''
  @Input() disabilitaTipoRepsFut: boolean = false;   //disabilita la selezione rappresentazione Value/Anomalia

  @Output() selezPeriodo = new EventEmitter<string>();
  @Output() selezStagione = new EventEmitter<string>();
  @Output() selezScenario = new EventEmitter<string>();      // RCP 8.5 4.5 2.6
  @Output() selezPeriodoFut = new EventEmitter<string>();
  @Output() selezTipoRepsFut = new EventEmitter<string>();     // Value/Anomalia


  curArchRianalisi: string= ''
  curPeriRianalisi: string= ''
  curStag: string= ''
  curScenario: string= ''
  showScenario: boolean = false
  curPeriFut: string= ''
  curTipoRepsFut: string= ''

  ngOnInit(): void {
    // this.curPeriRianalisi = this.PeriodiPassato[Number(this.indPeri) - 1].viewValue
    this.curPeriRianalisi = this.PeriodiPassato.filter(s => s.value === this.indPeri)[0].viewValue;
    this.curArchRianalisi = this.ArchivioObs
    // this.curStag = this.Stagioni[Number(this.indStagione) - 1].viewValue
    this.curStag = this.Stagioni.filter(s => s.value === this.indStagione)[0].viewValue;

    // this.curScenario = this.ScenEmis[Number(this.indScenEmis) - 1].viewValue
    this.curScenario = this.ScenEmis.filter(s => s.value === this.indScenEmis)[0].viewValue;

    this.curPeriFut = this.PeriodiFut.filter(s => s.value === this.indPeriodoFut)[0].viewValue;
    // this.curTipoRepsFut = this.TipoRepsFut[Number(this.indTipoRepsFut) - 1].viewValue
    this.curTipoRepsFut = this.TipoRepsFut.filter(s => s.value === this.indTipoRepsFut)[0].viewValue;
    // console.log('PanelInfoComponent ngOnInit ', this.curPeriRianalisi, this.curArchRianalisi, this.curStag, this.curPeriFut, this.curTipoRepsFut)
  }
  
  step = 0;
  setStep(index: number) { this.step = index; }
  nextStep() { this.step++; }
  prevStep() { this.step--; }


  onSelezPeriodo(indice: string) {    // window.alert(`You just selected ${indice}!`); 
    this.indPeri= indice
    const peri = this.PeriodiPassato.filter(s => s.value === indice);
    this.curPeriRianalisi = peri[0]! && peri[0].viewValue
    this.showScenario = this.curPeriRianalisi == '2006-2019'
    // console.log('onSelezPeriodo ',this.curPeriRianalisi, this.showScenario)

    this.selezPeriodo.emit(this.indPeri);
  }

  onSelezStagioneNew(indice: string) {
    this.indStagione= indice
    const stag = this.Stagioni.filter(s => s.value === indice);
    this.curStag = stag[0]! && stag[0].viewValue
    // console.log('onSelezStagioneNew',indice,'curStag',this.curStag,this.Stagioni)
    this.selezStagione.emit(this.indStagione);
  }

  onSelezScenario(indice: string) {
    this.indScenEmis= indice
    // this.curScenario = this.ScenEmis[(Number(this.indScenEmis) - 1)].viewValue
    const sEmi = this.ScenEmis.filter(s => s.value === indice);
    this.curScenario = sEmi[0]! && sEmi[0].viewValue

    this.selezScenario.emit(this.indScenEmis);
  }

  onSelezPeriodoFut(indice: string) {    // window.alert(`You just selected ${indice}!`); 
    this.indPeriodoFut= indice
    // this.curPeriFut = this.PeriodiFut[(Number(this.indPeriodoFut) - 1)].viewValue
    this.curPeriFut = this.PeriodiFut.filter(s => s.value === this.indPeriodoFut)[0].viewValue;
    this.selezPeriodoFut.emit(this.indPeriodoFut);
  }

  onSelezTipoRepsFut(indice: string) {
    this.indTipoRepsFut= indice
    // this.curTipoRepsFut = this.TipoRepsFut[(Number(this.indTipoRepsFut) - 1)].viewValue
    this.curTipoRepsFut = this.TipoRepsFut.filter(s => s.value === this.indTipoRepsFut)[0].viewValue;
    this.selezTipoRepsFut.emit(this.indTipoRepsFut);
  }

}


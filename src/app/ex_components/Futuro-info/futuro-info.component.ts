import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ISelectData } from '../../interfacce';

@Component({
  selector: 'futuro-info',
  templateUrl: './futuro-info.component.html',
  styleUrls: ['./futuro-info.component.css']
})
export class FuturoInfoComponent implements OnInit {
  @Input() ArchivioMod: string= ''      //Euro-CORDEX

  @Input() ScenEmis: ISelectData[] = []   // Scenario emissivo RCP 8.5 4.5 2.6
  @Input() indScenEmis: string= ''
 
  @Input() TipoRepsHisto: ISelectData[] = []   // tipo di rappresentazione Value/Bias (x histo ref1)
  @Input() indTipoRepsHisto: string= ''
  
  @Input() stagione: string = ''
  @Input() refPeriodo: string = ''         //REF1

  @Input() PeriodiFut: ISelectData[] = []  //periodi futuro  FUT1 2 3
  @Input() indPeriodoFut: string= '1'

  @Input() TipoRepsFut: ISelectData[] = []   // tipo di rappresentazione Value/Anomalia (x FUT1 2 3)
  @Input() indTipoRepsFut: string= ''

  
  // @Output() selezArchivio = new EventEmitter<string>();
  @Output() selezScenario = new EventEmitter<string>();      // RCP 8.5 4.5 2.6
  @Output() slzTipoRepsHisto = new EventEmitter<string>();   // Value/Bias
  @Output() selezPeriodo = new EventEmitter<string>();       // selezione periodo futuro
  @Output() slzTipoRepsFut = new EventEmitter<string>();     // Value/Anomalia

  curArchivio: string= ''
  curScenario: string= ''
  curTipoRepsHisto: string= ''
  curTipoRepsFut: string= ''
  curPeri: string= ''

  ngOnInit(): void {
    this.curArchivio = this.ArchivioMod
    this.curScenario = this.ScenEmis[Number(this.indScenEmis) - 1].viewValue
    this.curTipoRepsHisto = this.TipoRepsHisto[Number(this.indTipoRepsHisto) - 1].viewValue
    this.curTipoRepsFut = this.TipoRepsFut[Number(this.indTipoRepsFut) - 1].viewValue
    // console.log(this.curArchivio, this.curScenario, this.curTipoRepsHisto)
  }

  step = -1;
  setStep(index: number) { this.step = index; }
  nextStep() { this.step++; }
  prevStep() { this.step--; }


  onSelezScenario(indice: string) {
    this.indScenEmis= indice
    this.curScenario = this.ScenEmis[(Number(this.indScenEmis) - 1)].viewValue
    this.selezScenario.emit(this.indScenEmis);
  }

  onslzTipoRepsHisto(indice: string) {
    this.indTipoRepsHisto= indice
    this.curTipoRepsHisto = this.TipoRepsHisto[(Number(this.indTipoRepsHisto) - 1)].viewValue
    this.slzTipoRepsHisto.emit(this.indTipoRepsHisto);
  }

  onslzTipoRepsFut(indice: string) {
    this.indTipoRepsFut= indice
    this.curTipoRepsFut = this.TipoRepsHisto[(Number(this.indTipoRepsFut) - 1)].viewValue
    this.slzTipoRepsFut.emit(this.indTipoRepsFut);
  }

  onSelezPeriodo(indice: string) {    // window.alert(`You just selected ${indice}!`); 
    this.indPeriodoFut= indice
    this.curPeri = this.PeriodiFut[(Number(this.indPeriodoFut) - 1)].viewValue
    this.selezPeriodo.emit(this.indPeriodoFut);
  }
}



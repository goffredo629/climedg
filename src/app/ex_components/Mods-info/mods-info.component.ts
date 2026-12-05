import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ISelectData } from '../../interfacce';

@Component({
  selector: 'mods-info',
  templateUrl: './mods-info.component.html',
  styleUrls: ['./mods-info.component.css']
})
export class ModsInfoComponent implements OnInit {
  @Input() ArchiviMods: ISelectData[] = []    //archivi modelli
  @Input() indArchivio: string= ''

  @Input() ScenEmis: ISelectData[] = []   // Scenario emissivo
  @Input() indScenEmis: string= ''
 
  @Input() TipoReps: ISelectData[] = []   // tipo di rappresentazione Value/Bias
  @Input() indTipoReps: string= ''
  
  @Input() stagione: string = ''
  @Input() refPeriodo: string = ''
  
  @Output() selezArchivio = new EventEmitter<string>();
  @Output() selezScenario = new EventEmitter<string>();
  @Output() selezTipoReps = new EventEmitter<string>();

  curArchivio: string= ''
  curScenario: string= ''
  curTipoReps: string= ''

  ngOnInit(): void {
    this.curArchivio = this.ArchiviMods[Number(this.indArchivio) - 1].viewValue
    this.curScenario = this.ScenEmis[Number(this.indScenEmis) - 1].viewValue
    this.curTipoReps = this.TipoReps[Number(this.indTipoReps) - 1].viewValue
    // console.log(this.curArchivio, this.curScenario, this.curTipoReps)
  }

  step = -1;
  setStep(index: number) { this.step = index; }
  nextStep() { this.step++; }
  prevStep() { this.step--; }

  onSelezArchivio(indice: string) { 
    this.indArchivio= indice
    this.curArchivio = this.ArchiviMods[(Number(this.indArchivio) - 1)].viewValue
    this.selezArchivio.emit(this.indArchivio);
  }

  onSelezScenario(indice: string) {
    this.indScenEmis= indice
    this.curScenario = this.ScenEmis[(Number(this.indScenEmis) - 1)].viewValue
    this.selezScenario.emit(this.indScenEmis);
  }

  onSelezTipoReps(indice: string) {
    this.indTipoReps= indice
    this.curTipoReps = this.TipoReps[(Number(this.indTipoReps) - 1)].viewValue
    this.selezTipoReps.emit(this.indTipoReps);
  }
}



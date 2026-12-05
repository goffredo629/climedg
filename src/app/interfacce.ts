export interface ISelectData {
  value: string;
  viewValue: string;
  fieldValue: string;
}

export interface ISelectData2 {
  name: string,
  value: string;
  viewValue: string;
  fieldValue: string;
}


// export interface IDialogData {
//   grandezza: string; 
//   regione: string; 
//   nomestagione: string;
//   scenario: string;
//   periodo: string;
//   tiporep: string;
//   myunimis: string;
//   nomeArchivioObs: string;
// }

export interface IDialogData {
  grandezza: string;
  regione: string;
  nomestagione: string;
  scenario: string;
  periodo: string;
  tiporep: string;
  myunimis: string;
  nomeArchivioObs: string;
  graphWidth?: number;
  graphHeight?: number;
  legendHeight?: number;
  lblvariabile?: string;
}


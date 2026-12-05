import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { IDialogData } from '../interfacce'

// @Injectable()
@Injectable({ providedIn: 'root' })

export class DbDataService {

  error = new Subject<string>();
  constructor(private http: HttpClient) { }

  public getDBdata(dataPostReq: IDialogData): Observable<any> {
    // public getDBdata(dataPostReq: IDialogData) {
    // const url = 'https://ruapuke.ricerca.lan/climed_gp/dati_climed_modelli_xangular.php';
    // const url = 'https://climed2.rse-web.it/dati_climed_modelli_xangular_manus.php';
    // const url = 'https://climed2.rse-web.it/dati_climed_modelli_xangular_manus_conmerida.php';
    // const url = 'https://climed.rse-web.it/dati_climed_modelli_xangular_ruapuke_conmerida.php';

    // const url = 'http://localhost/climed_ang/dati_climed_ruapuke_wanomalie.php';

    // const url = 'https://climed.rse-web.it/dati_climed_ruapuke_wanomalie.php'; //x build con deploy su ruapuke
    const url = 'https://climed.rse-web.it/dati_climed_guam_wanomalie.php';   //x deploy su guam.cloud
    // const url = 'https://climedg_test.rse-web.it/sdati_climed_guam_wanomalie.php';   //x versione secure test su guam.cloud

    // const url = 'http://localhost/climed_ang/dati_climed_modelli_xangular.php';
    // const url = 'http://localhost/climed_ang/dati_climed_modelli_xangular_prova.php';

    // console.log('getDBdata', dataPostReq)
    // let headers = new HttpHeaders({
    //   'Content-Type': 'application/x-www-form-urlencoded' });
    // let headers= new HttpHeaders()
    // headers=headers.append('content-type','application/json')
    // headers=headers.append('Access-Control-Allow-Origin', '*')    // headers=headers.append('content-type','application/x-www-form-urlencoded')

    const httpOptions = {
      headers: new HttpHeaders({
        // 'Content-Type':  'application/x-www-form-urlencoded',
        // 'Access-Control-Allow-Origin': '*',
        // 'content-type':'application/json',
      }),
    }

    // return this.http.post<any>(url, dataPostReq, httpOptions)
    return this.http.post(url, dataPostReq, { responseType: 'text' })
  }


}

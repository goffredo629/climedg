import { Component, inject } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import { GlobalsService } from '../../services/globals.service';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component_fisso.html',
  styleUrls: ['./sidenav.component.scss']
})
export class SidenavComponent {
  constructor(private globale: GlobalsService, private translateService: TranslateService) {
    this.selectLanguage({value: "it-IT" }) 
  }

  public selectLanguage(event: any) {
    // console.log('sidenav selectLanguage',event.value)
    this.translateService.use(event.value);

    this.globale.lingua = this.translateService.currentLang
    // console.log('sidenav this.globale.lingua ',this.globale.lingua)

    // this.translateService.use(event.target.value);
  }

  private breakpointObserver = inject(BreakpointObserver);

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );
}

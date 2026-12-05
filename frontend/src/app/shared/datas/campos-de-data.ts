import { Directive, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DateAdapter, MAT_DATE_FORMATS } from '@angular/material/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';

import {
  AdaptadorDeDia,
  AdaptadorDeMes,
  FORMATOS_DE_DIA,
  FORMATOS_DE_MES,
} from './adaptador-de-data';

/**
 * Campo de data com o calendário do Material; o valor no formulário continua
 * "AAAA-MM-DD". Vai no `<input [matDatepicker]>` e no `<mat-datepicker>`:
 *
 *   <input matInput [matDatepicker]="dataDaCompra" appDia formControlName="data" />
 *   <mat-datepicker-toggle matIconSuffix [for]="dataDaCompra" />
 *   <mat-datepicker #dataDaCompra appDia />
 */
@Directive({
  selector: 'input[appDia], mat-datepicker[appDia]',
  providers: [
    { provide: DateAdapter, useClass: AdaptadorDeDia },
    { provide: MAT_DATE_FORMATS, useValue: FORMATOS_DE_DIA },
  ],
})
export class CampoDeDiaDirective {}

/**
 * Campo de competência ("AAAA-MM") com o calendário do Material: abre nos meses
 * do ano e fecha ao escolher o mês. Usa-se como o `appDia`, com `appMes`.
 */
@Directive({
  selector: 'input[appMes], mat-datepicker[appMes]',
  providers: [
    { provide: DateAdapter, useClass: AdaptadorDeMes },
    { provide: MAT_DATE_FORMATS, useValue: FORMATOS_DE_MES },
  ],
})
export class CampoDeMesDirective {
  constructor() {
    const calendario = inject<MatDatepicker<string>>(MatDatepicker, { optional: true, self: true });
    if (calendario) {
      calendario.startView = 'year';
      calendario.monthSelected.pipe(takeUntilDestroyed()).subscribe((mes) => {
        calendario.select(mes);
        calendario.close();
      });
    }
  }
}

/** Para o `imports` do componente: o datepicker do Material e os dois campos. */
export const CAMPOS_DE_DATA = [
  MatDatepickerModule,
  CampoDeDiaDirective,
  CampoDeMesDirective,
] as const;

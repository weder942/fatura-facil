import { Component, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDatepicker } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { CAMPOS_DE_DATA } from './campos-de-data';

@Component({
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, CAMPOS_DE_DATA],
  template: `
    <mat-form-field>
      <input class="dia" matInput [matDatepicker]="dia" appDia [formControl]="data" />
      <mat-datepicker #dia appDia />
    </mat-form-field>
    <mat-form-field>
      <input class="mes" matInput [matDatepicker]="mes" appMes [formControl]="competencia" />
      <mat-datepicker #mes appMes />
    </mat-form-field>
  `,
})
class CamposComponent {
  readonly data = new FormControl('');
  readonly competencia = new FormControl('2026-12');
  readonly calendarioDeMes = viewChild.required<MatDatepicker<string>>('mes');
}

describe('Campos de data', () => {
  let fixture: ComponentFixture<CamposComponent>;
  const campo = (classe: string) =>
    fixture.nativeElement.querySelector(`input.${classe}`) as HTMLInputElement;
  const digitar = (classe: string, texto: string) => {
    campo(classe).value = texto;
    campo(classe).dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };

  beforeEach(() => {
    fixture = TestBed.createComponent(CamposComponent);
    fixture.detectChanges();
  });

  it('o valor do formulário continua em texto da API', () => {
    expect(campo('dia').value).toBe('');
    expect(campo('mes').value).toBe('12/2026');

    digitar('dia', '05/12/2026');
    digitar('mes', '01/2027');

    expect(fixture.componentInstance.data.value).toBe('2026-12-05');
    expect(fixture.componentInstance.competencia.value).toBe('2027-01');
  });

  it('data digitada inválida deixa o campo inválido', () => {
    digitar('dia', '31/02/2026');

    expect(fixture.componentInstance.data.value).toBeNull();
    expect(fixture.componentInstance.data.hasError('matDatepickerParse')).toBe(true);
  });

  it('o calendário de mês abre nos meses e escolher um mês fecha', () => {
    const calendario = fixture.componentInstance.calendarioDeMes();
    expect(calendario.startView).toBe('year');
    const fechar = vi.spyOn(calendario, 'close');

    calendario.monthSelected.emit('2027-03');

    expect(fixture.componentInstance.competencia.value).toBe('2027-03');
    expect(fechar).toHaveBeenCalled();
  });
});

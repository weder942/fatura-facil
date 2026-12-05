import { TestBed } from '@angular/core/testing';
import { MAT_DATE_LOCALE } from '@angular/material/core';

import {
  AdaptadorDeDia,
  AdaptadorDeMes,
  FORMATOS_DE_DIA,
  FORMATOS_DE_MES,
} from './adaptador-de-data';

function criar<T>(classe: new () => T): T {
  TestBed.configureTestingModule({
    providers: [classe, { provide: MAT_DATE_LOCALE, useValue: 'pt-BR' }],
  });
  return TestBed.inject(classe);
}

describe('AdaptadorDeDia', () => {
  let adaptador: AdaptadorDeDia;

  beforeEach(() => (adaptador = criar(AdaptadorDeDia)));

  it('lê o que o usuário digita e o texto da API', () => {
    expect(adaptador.parse('05/12/2026')).toBe('2026-12-05');
    expect(adaptador.parse(' 5/1/2027 ')).toBe('2027-01-05');
    expect(adaptador.parse('2026-12-05')).toBe('2026-12-05');
    expect(adaptador.parse('')).toBeNull();
    expect(adaptador.parse(null)).toBeNull();
  });

  it('recusa data que não existe ou fora do formato', () => {
    for (const digitado of ['31/02/2026', '10/13/2026', '00/01/2026', '12/2026', 'ontem']) {
      expect(adaptador.isValid(adaptador.parse(digitado)!)).toBe(false);
    }
    expect(adaptador.isValid('2026-02-30')).toBe(false);
  });

  it('mostra no formato brasileiro', () => {
    expect(adaptador.format('2026-12-05', FORMATOS_DE_DIA.display.dateInput)).toBe('05/12/2026');
    expect(adaptador.format(adaptador.invalid(), FORMATOS_DE_DIA.display.dateInput)).toBe('');
    expect(adaptador.getMonthNames('long')[0]).toBe('janeiro');
  });

  it('faz as contas do calendário sobre o texto', () => {
    expect(adaptador.getYear('2026-12-05')).toBe(2026);
    expect(adaptador.getMonth('2026-12-05')).toBe(11);
    expect(adaptador.getDate('2026-12-05')).toBe(5);
    expect(adaptador.getDayOfWeek('2026-12-05')).toBe(6); // sábado
    expect(adaptador.getNumDaysInMonth('2026-02-01')).toBe(28);
    expect(adaptador.getYearName('2026-12-05')).toBe('2026');
    expect(adaptador.createDate(2026, 0, 31)).toBe('2026-01-31');
    expect(adaptador.addCalendarDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(adaptador.addCalendarMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(adaptador.addCalendarYears('2028-02-29', 1)).toBe('2029-02-28');
    expect(adaptador.compareDate('2026-12-05', '2026-12-06')).toBeLessThan(0);
    expect(adaptador.toIso8601('2026-12-05')).toBe('2026-12-05');
    expect(adaptador.clone('2026-12-05')).toBe('2026-12-05');
    expect(adaptador.today()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(adaptador.getDateNames()).toHaveLength(31);
    expect(adaptador.getDayOfWeekNames('narrow')).toHaveLength(7);
    expect(adaptador.getFirstDayOfWeek()).toBeGreaterThanOrEqual(0);
  });

  it('trata o campo vazio do formulário como sem data', () => {
    expect(adaptador.deserialize('')).toBeNull();
    expect(adaptador.deserialize('2026-12-05')).toBe('2026-12-05');
    expect(adaptador.isDateInstance('2026-12-05')).toBe(true);
    expect(adaptador.isDateInstance(new Date())).toBe(false);
  });
});

describe('AdaptadorDeMes', () => {
  let adaptador: AdaptadorDeMes;

  beforeEach(() => (adaptador = criar(AdaptadorDeMes)));

  it('lê e mostra a competência como mm/aaaa', () => {
    expect(adaptador.parse('12/2026')).toBe('2026-12');
    expect(adaptador.parse('1/2027')).toBe('2027-01');
    expect(adaptador.parse('2026-12')).toBe('2026-12');
    expect(adaptador.isValid(adaptador.parse('13/2026')!)).toBe(false);
    expect(adaptador.format('2026-12', FORMATOS_DE_MES.display.dateInput)).toBe('12/2026');
  });

  it('o calendário de meses gera competências', () => {
    expect(adaptador.createDate(2027, 0, 1)).toBe('2027-01');
    expect(adaptador.addCalendarMonths('2026-12', 1)).toBe('2027-01');
    expect(adaptador.getMonth('2026-12')).toBe(11);
    expect(adaptador.getDate('2026-12')).toBe(1);
    expect(adaptador.compareDate('2026-11', '2026-12')).toBeLessThan(0);
  });
});

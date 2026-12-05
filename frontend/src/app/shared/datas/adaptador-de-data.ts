import { Injectable, inject } from '@angular/core';
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MatDateFormats,
  NativeDateAdapter,
} from '@angular/material/core';

const INVALIDA = 'invalida';

function doisDigitos(numero: number): string {
  return String(numero).padStart(2, '0');
}

/**
 * Deixa o datepicker do Material trabalhar com os textos que os formulários e
 * a API já usam ("AAAA-MM-DD"), em vez de `Date`. O calendário e os nomes de
 * meses e dias vêm do `NativeDateAdapter` (no locale pt-BR); aqui só se
 * converte o texto e se lê o que o usuário digita ("dd/mm/aaaa").
 */
@Injectable()
export class AdaptadorDeDia extends DateAdapter<string> {
  protected readonly nativo = new NativeDateAdapter();
  protected readonly formato = /^(\d{4})-(\d{2})-(\d{2})$/;
  /** O que o usuário digita: "5/12/2026" ou "05/12/2026". */
  protected readonly digitado = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;

  constructor() {
    super();
    this.setLocale(inject(MAT_DATE_LOCALE));
  }

  protected deData(data: Date): string {
    return `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`;
  }

  protected partesDigitadas(partes: RegExpMatchArray): [number, number, number] {
    return [Number(partes[3]), Number(partes[2]), Number(partes[1])];
  }

  private paraData(texto: string): Date {
    if (!this.isValid(texto)) {
      return this.nativo.invalid();
    }
    const [ano, mes, dia] = texto.split('-').map(Number);
    return this.nativo.createDate(ano, mes - 1, dia || 1);
  }

  /** Monta o texto se ano, mês e dia formam uma data que existe (31/02 não existe). */
  private montar(ano: number, mes: number, dia: number): string {
    if (mes < 1 || mes > 12 || dia < 1 || dia > 31) {
      return INVALIDA;
    }
    const data = new Date(2000, 0, 1);
    data.setFullYear(ano, mes - 1, dia);
    return data.getMonth() === mes - 1 ? this.deData(data) : INVALIDA;
  }

  getYear(texto: string): number {
    return this.nativo.getYear(this.paraData(texto));
  }

  getMonth(texto: string): number {
    return this.nativo.getMonth(this.paraData(texto));
  }

  getDate(texto: string): number {
    return this.nativo.getDate(this.paraData(texto));
  }

  getDayOfWeek(texto: string): number {
    return this.nativo.getDayOfWeek(this.paraData(texto));
  }

  getMonthNames(estilo: 'long' | 'short' | 'narrow'): string[] {
    return this.nativo.getMonthNames(estilo);
  }

  getDateNames(): string[] {
    return this.nativo.getDateNames();
  }

  getDayOfWeekNames(estilo: 'long' | 'short' | 'narrow'): string[] {
    return this.nativo.getDayOfWeekNames(estilo);
  }

  getYearName(texto: string): string {
    return this.nativo.getYearName(this.paraData(texto));
  }

  getFirstDayOfWeek(): number {
    return this.nativo.getFirstDayOfWeek();
  }

  getNumDaysInMonth(texto: string): number {
    return this.nativo.getNumDaysInMonth(this.paraData(texto));
  }

  clone(texto: string): string {
    return texto;
  }

  createDate(ano: number, mes: number, dia: number): string {
    return this.deData(this.nativo.createDate(ano, mes, dia));
  }

  today(): string {
    return this.deData(new Date());
  }

  parse(valor: unknown): string | null {
    if (typeof valor !== 'string' || !valor.trim()) {
      return null;
    }
    const texto = valor.trim();
    if (this.isValid(texto)) {
      return texto;
    }
    const partes = texto.match(this.digitado);
    return partes ? this.montar(...this.partesDigitadas(partes)) : INVALIDA;
  }

  format(texto: string, formato: Intl.DateTimeFormatOptions): string {
    return this.isValid(texto) ? this.nativo.format(this.paraData(texto), formato) : '';
  }

  addCalendarYears(texto: string, anos: number): string {
    return this.deData(this.nativo.addCalendarYears(this.paraData(texto), anos));
  }

  addCalendarMonths(texto: string, meses: number): string {
    return this.deData(this.nativo.addCalendarMonths(this.paraData(texto), meses));
  }

  addCalendarDays(texto: string, dias: number): string {
    return this.deData(this.nativo.addCalendarDays(this.paraData(texto), dias));
  }

  toIso8601(texto: string): string {
    return this.nativo.toIso8601(this.paraData(texto));
  }

  isDateInstance(valor: unknown): boolean {
    return typeof valor === 'string';
  }

  isValid(texto: string): boolean {
    const partes = texto.match(this.formato);
    if (!partes) {
      return false;
    }
    const [, ano, mes, dia] = partes.map(Number);
    return this.montar(ano, mes, dia || 1) !== INVALIDA;
  }

  invalid(): string {
    return INVALIDA;
  }

  /** Campo vazio no formulário ('') é "sem data", não data inválida. */
  override deserialize(valor: unknown): string | null {
    return valor === '' ? null : super.deserialize(valor);
  }
}

/** Competência: o mesmo, mas com o texto "AAAA-MM" e "mm/aaaa" digitado. */
@Injectable()
export class AdaptadorDeMes extends AdaptadorDeDia {
  protected override readonly formato = /^(\d{4})-(\d{2})()$/;
  protected override readonly digitado = /^(\d{1,2})\/(\d{4})$/;

  protected override deData(data: Date): string {
    return `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}`;
  }

  protected override partesDigitadas(partes: RegExpMatchArray): [number, number, number] {
    return [Number(partes[2]), Number(partes[1]), 1];
  }
}

export const FORMATOS_DE_DIA: MatDateFormats = {
  parse: { dateInput: null },
  display: {
    dateInput: { day: '2-digit', month: '2-digit', year: 'numeric' },
    monthLabel: { month: 'short' },
    monthYearLabel: { month: 'short', year: 'numeric' },
    dateA11yLabel: { day: 'numeric', month: 'long', year: 'numeric' },
    monthYearA11yLabel: { month: 'long', year: 'numeric' },
  },
};

export const FORMATOS_DE_MES: MatDateFormats = {
  ...FORMATOS_DE_DIA,
  display: { ...FORMATOS_DE_DIA.display, dateInput: { month: '2-digit', year: 'numeric' } },
};

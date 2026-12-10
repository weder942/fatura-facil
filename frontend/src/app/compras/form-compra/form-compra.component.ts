import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Observable, catchError, filter, map, merge, of, switchMap } from 'rxjs';

import { Compra, CompraEntrada, Parcela } from '../../core/models/compra.model';
import { EstornoEntrada } from '../../core/models/estorno.model';
import { Fonte } from '../../core/models/fonte.model';
import { CompraService } from '../../core/services/compra.service';
import { EstornoService } from '../../core/services/estorno.service';
import { FamiliaService } from '../../core/services/familia.service';
import { FonteService } from '../../core/services/fonte.service';
import { MembrosDaFamiliaComponent } from '../../familias/membros-da-familia/membros-da-familia.component';
import {
  criarFormDeMembros,
  membrosDoForm,
} from '../../familias/membros-da-familia/membros-da-familia';
import { ConfirmacaoDialogComponent } from '../../shared/confirmacao-dialog/confirmacao-dialog.component';
import { CompetenciaPipe } from '../../shared/pipes/competencia.pipe';
import { mensagemDeErro } from '../../shared/utils/erro-da-api';
import {
  deCentavos,
  dividirEmParcelas,
  emCentavos,
  paraCampo,
  paraValorDaApi,
} from '../../shared/utils/dinheiro';
import { CAMPOS_DE_DATA } from '../../shared/datas/campos-de-data';

export interface DadosDoFormCompra {
  compraId: number | null;
  /** Nova compra já com a fonte escolhida (o "+" do bloco da fonte). */
  fonteId?: number | null;
  /** Editar um estorno (lançamento de crédito sem compra). */
  estornoId?: number | null;
}

const DATA = /^\d{4}-\d{2}-\d{2}$/;

/** Valor positivo; no estorno o sinal de menos também vale (é gravado negativo de todo jeito). */
function valorEmReais(controle: AbstractControl<string>): ValidationErrors | null {
  const digitado = (controle.value ?? '').trim();
  const estorno = controle.parent?.get('estorno')?.value === true;
  const valor = paraValorDaApi(estorno ? digitado.replace(/^-\s*/, '') : digitado);
  return valor === null || emCentavos(valor) === 0 ? { valor: true } : null;
}

function hoje(): string {
  const agora = new Date();
  const doisDigitos = (numero: number) => String(numero).padStart(2, '0');
  return `${agora.getFullYear()}-${doisDigitos(agora.getMonth() + 1)}-${doisDigitos(agora.getDate())}`;
}

/** A 1ª parcela precisa deixar pelo menos 1 centavo para cada uma das demais. */
const primeiraParcelaValida: ValidatorFn = (grupo) => {
  const { parcelada, valor_total, n_parcelas, valor_primeira } = grupo.getRawValue();
  const total = paraValorDaApi(valor_total ?? '');
  const primeira = paraValorDaApi(valor_primeira ?? '');
  if (!parcelada || total === null || !n_parcelas || n_parcelas < 2) {
    return null;
  }
  if (primeira === null || emCentavos(primeira) === 0) {
    return { primeiraParcela: 'Valor inválido.' };
  }
  return emCentavos(total) - emCentavos(primeira) < n_parcelas - 1
    ? { primeiraParcela: 'Precisa ser menor que o total e sobrar para as demais.' }
    : null;
};

/**
 * Cria ou edita uma compra (e ajusta parcelas). Na criação, "Família" troca a
 * compra por uma mensalidade em rodízio entre os membros. Fecha com `true` se
 * algo mudou. "Estorno" lança um crédito na fatura (sem data nem parcelas),
 * gravado negativo; é o mesmo formulário que abre o estorno para editar.
 */
@Component({
  selector: 'app-form-compra',
  imports: [
    CAMPOS_DE_DATA,
    ReactiveFormsModule,
    CurrencyPipe,
    CompetenciaPipe,
    MembrosDaFamiliaComponent,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
  ],
  templateUrl: './form-compra.component.html',
  styleUrl: './form-compra.component.scss',
})
export class FormCompraComponent {
  private readonly compras = inject(CompraService);
  private readonly familias = inject(FamiliaService);
  private readonly estornos = inject(EstornoService);
  private readonly fonteService = inject(FonteService);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef = inject<MatDialogRef<FormCompraComponent, boolean>>(MatDialogRef);
  private readonly dados = inject<DadosDoFormCompra>(MAT_DIALOG_DATA);
  protected readonly compraId = this.dados.compraId;
  protected readonly estornoId = this.dados.estornoId ?? null;

  protected readonly fontes = signal<Fonte[]>([]);
  protected readonly compra = signal<Compra | null>(null);
  private readonly fonteDoEstorno = signal<number | null>(null);
  protected readonly sugerida = signal<string | null>(null);
  protected readonly salvando = signal(false);
  protected readonly erro = signal<string | null>(null);
  /** Houve mudança salva (ex.: ajuste de parcela) mesmo se o usuário cancelar depois. */
  protected readonly alterado = signal(false);

  protected readonly fontesDisponiveis = computed(() =>
    this.fontes().filter(
      (fonte) => fonte.ativa || fonte.id === (this.compra()?.fonte ?? this.fonteDoEstorno()),
    ),
  );

  protected readonly form = inject(NonNullableFormBuilder).group(
    {
      fonte: [null as number | null, Validators.required],
      data: ['', this.estornoId === null ? Validators.required : []],
      descricao: ['', [Validators.required, Validators.maxLength(200)]],
      parcelada: [false],
      familia: [false],
      estorno: [this.estornoId !== null],
      valor_total: ['', [Validators.required, valorEmReais]],
      n_parcelas: [1, [Validators.required, Validators.min(1), Validators.max(120)]],
      valor_primeira: [''],
      competencia: ['', Validators.required],
    },
    { validators: primeiraParcelaValida },
  );

  protected readonly parcelada = toSignal(this.form.controls.parcelada.valueChanges, {
    initialValue: false,
  });
  protected readonly familia = toSignal(this.form.controls.familia.valueChanges, {
    initialValue: false,
  });
  protected readonly estorno = toSignal(this.form.controls.estorno.valueChanges, {
    initialValue: this.estornoId !== null,
  });
  /** Começa com um membro, você, que administra a família. */
  protected readonly membros = criarFormDeMembros([{ nome: '', administrador: true }]);
  // getRawValue inclui a 1ª parcela mesmo desabilitada (quando já confirmada).
  private readonly valores = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    {
      initialValue: this.form.getRawValue(),
    },
  );

  /** Prévia das parcelas 2..n com a 1ª informada, ex.: "2 × R$ 138,67". */
  protected readonly demaisParcelas = computed(() => {
    const { valor_total, n_parcelas, valor_primeira } = this.valores();
    const total = paraValorDaApi(valor_total ?? '');
    const primeira = paraValorDaApi(valor_primeira ?? '');
    if (!this.parcelada() || total === null || primeira === null || !n_parcelas || n_parcelas < 2) {
      return null;
    }
    const resto = emCentavos(total) - emCentavos(primeira);
    const demais = resto > 0 ? dividirEmParcelas(deCentavos(resto), n_parcelas - 1) : null;
    if (!demais) {
      return null;
    }
    return demais[0] === demais[demais.length - 1]
      ? { quantidade: demais.length, valor: demais[0], segunda: null }
      : { quantidade: demais.length - 1, valor: demais[1], segunda: demais[0] };
  });

  constructor() {
    this.fonteService.listar().subscribe((fontes) => this.fontes.set(fontes));
    if (this.compraId !== null) {
      this.carregarCompra(this.compraId);
    }
    if (this.estornoId !== null) {
      this.carregarEstorno(this.estornoId);
    }

    const {
      fonte,
      data,
      parcelada,
      familia,
      estorno,
      valor_total,
      n_parcelas,
      valor_primeira,
      competencia,
    } = this.form.controls;

    // Competência sugerida pela fonte e pela data (o estorno não tem data: vale
    // a de hoje). Preenche o campo enquanto o usuário não escolher outra à mão.
    merge(fonte.valueChanges, data.valueChanges, estorno.valueChanges)
      .pipe(
        filter(
          () =>
            fonte.value !== null &&
            this.estornoId === null &&
            (DATA.test(data.value) || estorno.value),
        ),
        switchMap(() =>
          this.fonteService
            .competenciaSugerida(fonte.value!, DATA.test(data.value) ? data.value : hoje())
            .pipe(catchError(() => of(null))),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((sugerida) => {
        this.sugerida.set(sugerida);
        if (sugerida && !competencia.dirty) {
          competencia.setValue(sugerida);
        }
      });

    if (this.compraId === null && this.dados.fonteId) {
      fonte.setValue(this.dados.fonteId);
    }

    // Família é uma mensalidade: não tem parcelas.
    familia.valueChanges.pipe(takeUntilDestroyed()).subscribe((sim) => {
      if (sim) {
        parcelada.setValue(false);
        estorno.setValue(false);
      }
    });

    // Estorno: um crédito só, sem parcelas e sem data da compra.
    estorno.valueChanges.pipe(takeUntilDestroyed()).subscribe((sim) => {
      if (sim) {
        parcelada.setValue(false);
        familia.setValue(false);
      }
      data.setValidators(sim ? [] : Validators.required);
      data.updateValueAndValidity();
      valor_total.updateValueAndValidity();
    });

    parcelada.valueChanges.pipe(takeUntilDestroyed()).subscribe((sim) => {
      n_parcelas.setValidators([
        Validators.required,
        Validators.min(sim ? 2 : 1),
        Validators.max(120),
      ]);
      n_parcelas.setValue(sim ? Math.max(2, n_parcelas.value) : 1);
    });

    // A 1ª parcela acompanha o total e o nº de parcelas até o usuário editá-la.
    merge(valor_total.valueChanges, n_parcelas.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        if (valor_primeira.dirty || valor_primeira.disabled) {
          return;
        }
        const total = paraValorDaApi(valor_total.value);
        const parcelas = total ? dividirEmParcelas(total, n_parcelas.value) : null;
        valor_primeira.setValue(parcelas ? paraCampo(parcelas[0]) : '');
      });
  }

  protected salvar(): void {
    const { familia, estorno } = this.form.controls;
    if (estorno.value) {
      this.salvarEstorno();
      return;
    }
    if (this.form.invalid || (familia.value && this.membros.nomes.invalid) || this.salvando()) {
      this.form.markAllAsTouched();
      this.membros.nomes.markAllAsTouched();
      return;
    }
    this.salvando.set(true);
    this.erro.set(null);

    const valores = this.form.getRawValue();
    if (familia.value) {
      this.concluir(
        this.familias.criar({
          fonte: valores.fonte!,
          nome: valores.descricao.trim(),
          valor: paraValorDaApi(valores.valor_total)!,
          inicio: valores.competencia,
          membros: membrosDoForm(this.membros),
        }),
      );
      return;
    }
    const entrada: CompraEntrada = {
      fonte: valores.fonte!,
      data: valores.data,
      descricao: valores.descricao.trim(),
      valor_total: paraValorDaApi(valores.valor_total)!,
      n_parcelas: valores.parcelada ? valores.n_parcelas : 1,
      competencia_inicial: valores.competencia,
    };
    if (valores.parcelada && this.form.controls.valor_primeira.dirty) {
      entrada.valor_primeira_parcela = paraValorDaApi(valores.valor_primeira)!;
    }

    this.concluir(
      this.compraId === null
        ? this.compras.criar(entrada)
        : this.compras.atualizar(this.compraId, entrada),
    );
  }

  private salvarEstorno(): void {
    if (this.form.invalid || this.salvando()) {
      this.form.markAllAsTouched();
      return;
    }
    this.salvando.set(true);
    this.erro.set(null);
    const { fonte, competencia, descricao, valor_total } = this.form.getRawValue();
    const entrada: EstornoEntrada = {
      fonte: fonte!,
      competencia,
      descricao: descricao.trim(),
      valor: `-${paraValorDaApi(valor_total.trim().replace(/^-\s*/, ''))}`,
    };
    this.concluir(
      this.estornoId === null
        ? this.estornos.criar(entrada)
        : this.estornos.atualizar(this.estornoId, entrada),
    );
  }

  private concluir(requisicao: Observable<unknown>): void {
    requisicao.subscribe({
      next: () => this.dialogRef.close(true),
      error: (erro) => {
        this.salvando.set(false);
        this.erro.set(mensagemDeErro(erro));
      },
    });
  }

  protected excluir(): void {
    if (this.estornoId !== null) {
      this.confirmarExclusao(
        `Excluir o estorno "${this.form.controls.descricao.value}"?`,
        'O crédito sai da fatura.',
        this.estornos.excluir(this.estornoId),
      );
      return;
    }
    const compra = this.compra();
    if (!compra) {
      return;
    }
    this.confirmarExclusao(
      `Excluir "${compra.descricao}"?`,
      `As ${compra.n_parcelas} parcela(s) desta compra também serão excluídas.`,
      this.compras.excluir(compra.id),
    );
  }

  /** `exclusao` só é enviada se o usuário confirmar. */
  private confirmarExclusao(titulo: string, mensagem: string, exclusao: Observable<void>): void {
    this.dialog
      .open(ConfirmacaoDialogComponent, { data: { titulo, mensagem, confirmar: 'Excluir' } })
      .afterClosed()
      .pipe(
        filter(Boolean),
        switchMap(() => exclusao),
      )
      .subscribe({
        next: () => this.dialogRef.close(true),
        error: (erro) => this.erro.set(mensagemDeErro(erro)),
      });
  }

  protected ajustarParcela(parcela: Parcela, digitado: string): void {
    const valor = paraValorDaApi(digitado);
    if (valor === null || valor === parcela.valor) {
      return;
    }
    this.compras.ajustarParcela(parcela.id, valor).subscribe({
      next: () => {
        this.alterado.set(true);
        this.carregarCompra(this.compraId!);
      },
      error: (erro) => this.erro.set(mensagemDeErro(erro)),
    });
  }

  protected paraCampo(valor: string): string {
    return paraCampo(valor);
  }

  private carregarEstorno(id: number): void {
    this.estornos.obter(id).subscribe({
      next: (estorno) => {
        this.fonteDoEstorno.set(estorno.fonte);
        this.form.patchValue(
          {
            fonte: estorno.fonte,
            descricao: estorno.descricao,
            valor_total: paraCampo(estorno.valor.replace(/^-/, '')),
            competencia: estorno.competencia,
          },
          { emitEvent: false },
        );
        this.form.updateValueAndValidity();
        this.form.markAsPristine();
      },
      error: (erro) => this.erro.set(mensagemDeErro(erro)),
    });
  }

  private carregarCompra(id: number): void {
    this.compras.obter(id).subscribe({
      next: (compra) => {
        this.compra.set(compra);
        const primeira = compra.parcelas.find((parcela) => parcela.parcela === 1);
        const controles = this.form.controls;
        // emitEvent: false — carregar não conta como mudança do usuário (não
        // recalcula competência nem 1ª parcela).
        controles.parcelada.setValue(compra.n_parcelas > 1);
        controles.n_parcelas.setValidators([
          Validators.required,
          Validators.min(compra.n_parcelas > 1 ? 2 : 1),
        ]);
        this.form.patchValue(
          {
            fonte: compra.fonte,
            data: compra.data,
            descricao: compra.descricao,
            valor_total: paraCampo(compra.valor_total),
            n_parcelas: compra.n_parcelas,
            valor_primeira: primeira ? paraCampo(primeira.valor) : '',
            competencia: compra.competencia_inicial,
          },
          { emitEvent: false },
        );
        if (primeira?.status === 'confirmado') {
          controles.valor_primeira.disable({ emitEvent: false });
        }
        this.form.updateValueAndValidity();
        this.form.markAsPristine();
      },
      error: (erro) => this.erro.set(mensagemDeErro(erro)),
    });
  }
}

/** Crédito na fatura (estorno, devolução): sempre negativo na API. */
export interface Estorno {
  id: number;
  fonte: number;
  competencia: string;
  descricao: string;
  valor: string;
  status: 'previsto' | 'confirmado';
  origem: 'manual' | 'importacao' | 'planilha';
}

/** O valor pode ir sem sinal: a API grava negativo. */
export type EstornoEntrada = Pick<Estorno, 'fonte' | 'competencia' | 'descricao' | 'valor'>;

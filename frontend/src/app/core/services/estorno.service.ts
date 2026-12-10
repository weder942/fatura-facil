import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Estorno, EstornoEntrada } from '../models/estorno.model';

const API = '/api/estornos';

@Injectable({ providedIn: 'root' })
export class EstornoService {
  private readonly http = inject(HttpClient);

  obter(id: number): Observable<Estorno> {
    return this.http.get<Estorno>(`${API}/${id}/`);
  }

  criar(estorno: EstornoEntrada): Observable<Estorno> {
    return this.http.post<Estorno>(`${API}/`, estorno);
  }

  atualizar(id: number, estorno: EstornoEntrada): Observable<Estorno> {
    return this.http.patch<Estorno>(`${API}/${id}/`, estorno);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/${id}/`);
  }
}

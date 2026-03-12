import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TarefasService {
  private readonly baseUrl = environment.apiUrl || 'http://localhost:8400/rest/fwmodel/tarefas';

  constructor(private http: HttpClient) {}

  /** retorna todos os registros da entidade TAREFAS */
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  /** retorna um item específico (caso a API aceite id na URL) */
  get(id: string | number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  /** faz um POST com o objeto recebido */
  create(item: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, item);
  }

  /** atualiza via PUT (ou POST conforme API) */
  update(id: string | number, item: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, item);
  }

  /** exclui um registro */
  delete(id: string | number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`);
  }
}

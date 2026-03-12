import { Component, OnInit } from '@angular/core';
import { TarefasService } from '../services/tarefas.service';

@Component({
  selector: 'app-tarefas-crud',
  templateUrl: './tarefas-crud.component.html',
  styleUrls: ['./tarefas-crud.component.css']
})
export class TarefasCrudComponent implements OnInit {
  tarefas: any[] = [];
  selected: any = {};
  loading = false;
  error: string | null = null;

  constructor(private tarefasService: TarefasService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = null;
    this.tarefasService.getAll().subscribe({
      next: (data) => {
        this.tarefas = Array.isArray(data) ? data : [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar tarefas:', err);
        this.error = 'Erro ao carregar tarefas. Verifique se a API está disponível em http://localhost:8400';
        this.loading = false;
      }
    });
  }

  select(item: any): void {
    this.selected = { ...item };
  }

  save(): void {
    if (!this.selected.descricao) {
      this.error = 'Descrição é obrigatória';
      return;
    }
    this.loading = true;
    this.error = null;
    const operation = this.selected.id
      ? this.tarefasService.update(this.selected.id, this.selected)
      : this.tarefasService.create(this.selected);

    operation.subscribe({
      next: () => {
        this.load();
        this.selected = {};
      },
      error: (err) => {
        console.error('Erro ao salvar tarefa:', err);
        this.error = 'Erro ao salvar tarefa';
        this.loading = false;
      }
    });
  }

  remove(item: any): void {
    if (item && item.id) {
      if (confirm('Deseja realmente excluir esta tarefa?')) {
        this.loading = true;
        this.error = null;
        this.tarefasService.delete(item.id).subscribe({
          next: () => this.load(),
          error: (err) => {
            console.error('Erro ao excluir tarefa:', err);
            this.error = 'Erro ao excluir tarefa';
            this.loading = false;
          }
        });
      }
    }
  }

  novo(): void {
    this.selected = {};
    this.error = null;
  }
}
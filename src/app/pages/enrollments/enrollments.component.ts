import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Game, EnrollmentService } from '../../services/enrollments.service';

@Component({
  selector: 'app-enrollments',
  standalone: false,
  styleUrl: './enrollments.component.css',
  templateUrl: './enrollments.component.html'
})
export class EnrollmentsComponent implements OnInit {
  games: Game[] = [];
  editMode = false;
  editId: number | null = null;

  // FormGroup con FormBuilder y Validators
  gameForm: FormGroup;

  constructor(
    private service: EnrollmentService,
    private fb: FormBuilder
  ) {
    this.gameForm = this.fb.group({
      name:     ['', [Validators.required, Validators.minLength(2)]],
      genre:    ['', [Validators.required, Validators.minLength(3)]],
      price:    [null, [Validators.required, Validators.min(0)]],
      platform: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => this.games = data);
  }

  // Acceso rápido a los controles
  get f() {
    return this.gameForm.controls;
  }

  save() {
    if (this.gameForm.invalid) {
      this.gameForm.markAllAsTouched();
      return;
    }

    const game: Game = this.gameForm.value;

    if (this.editMode && this.editId !== null) {
      this.service.update(this.editId, game).subscribe(() => {
        this.load();
        this.resetForm();
      });
    } else {
      this.service.create(game).subscribe(() => {
        this.load();
        this.resetForm();
      });
    }
  }

  edit(g: Game) {
    this.editMode = true;
    this.editId = g.id!;
    this.gameForm.setValue({
      name:     g.name,
      genre:    g.genre,
      price:    g.price,
      platform: g.platform
    });
  }

  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.editMode = false;
    this.editId = null;
    this.gameForm.reset();
  }

  delete(id: number) {
    if (confirm('¿Estás seguro de eliminar este juego?')) {
      this.service.delete(id).subscribe(() => this.load());
    }
  }
}

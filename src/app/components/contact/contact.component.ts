import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  contactForm: FormGroup;
  enviado = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      nombre:  ['', [Validators.required]],
      correo:  ['', [Validators.required, Validators.email]],
      mensaje: ['', [Validators.required]]
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  enviar() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    console.log(this.contactForm.value);
    this.enviado = true;
    this.contactForm.reset();
    setTimeout(() => this.enviado = false, 3000);
  }
}

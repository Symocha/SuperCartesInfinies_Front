import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, AbstractControl, FormBuilder, FormControlOptions, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { MatCard } from '@angular/material/card';
import { MatFormField, MatError } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

interface RegisterDTO {
  registerEmail: string | null;
  registerPassword: string | null;
  registerPasswordConfirm: string | null;
}
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterOutlet, CommonModule, ReactiveFormsModule, FormsModule, MatCard, MatFormField, MatError, MatInput, MatButtonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  form: FormGroup<any>;
  formData?: RegisterDTO;

  constructor(public authService: AuthService, private fb: FormBuilder, public router: Router) {
    this.form = this.fb.group({
      registerEmail: ["", [Validators.required, Validators.email]],
      registerPassword: ["", [Validators.required, Validators.minLength(8)]],
      registerPasswordConfirm: ["", [Validators.required]]
    },
      { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('registerPassword')?.value;
    const passwordConfirm = control.get('registerPasswordConfirm')?.value;
    if (password !== passwordConfirm) {
      return { passwordMatch: true };
    }

    return null
  }

  async register(): Promise<void> {
    if (this.form.invalid)
      return;
    const { registerEmail, registerPassword, registerPasswordConfirm } = this.form.value;
    const success = await this.authService.register(registerEmail, registerPassword, registerPasswordConfirm)
    if (success?.succes) {
      {
        const successLogin = await this.authService.login(registerEmail, registerPassword);
        if (successLogin?.token) {
          this.router.navigate(['']);
        }
      }

    }
  }
}

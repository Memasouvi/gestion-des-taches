import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './auth-page.component.html',
  styleUrls: ['./auth-page.component.css']
})
export class AuthPageComponent {
  readonly isRegister: boolean;
  loading = false;
  alertMessage = '';
  alertType: 'error' | 'success' = 'error';

  readonly form: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    route: ActivatedRoute
  ) {
    this.isRegister = route.snapshot.data['mode'] === 'register';
    this.form = this.formBuilder.group({
      fullName: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]]
    });
  }

  submit(): void {
    this.alertMessage = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    const { fullName, email, password } = this.form.getRawValue();
    const request = this.isRegister
      ? this.authService.register(fullName!.trim(), email!.trim(), password!)
      : this.authService.login(email!.trim(), password!);

    request.subscribe({
      next: () => {
        this.alertType = 'success';
        this.alertMessage = this.isRegister
          ? 'Your account is ready. Welcome to Taskflow!'
          : 'Welcome back! You are signed in.';
        setTimeout(() => this.router.navigate(['/tasks']), 450);
      },
      error: (error: HttpErrorResponse) => {
        this.alertType = 'error';
        this.alertMessage = error.error?.message
          ?? (this.isRegister ? 'We could not create your account. Please try again.' : 'Email or password is incorrect.');
        this.loading = false;
      }
    });
  }

  get fullNameControl() {
    return this.form.controls['fullName'];
  }

  get emailControl() {
    return this.form.controls['email'];
  }

  get passwordControl() {
    return this.form.controls['password'];
  }
}

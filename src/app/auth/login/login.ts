import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { of } from 'rxjs';

function noWhitespaceValidator(control: AbstractControl) {
  if (typeof control.value !== 'string' || control.value.length === 0) {
    return null;
  }
  const isWhitespace = control.value.trim().length === 0;
  return isWhitespace ? { whitespace: true } : null;
}

function emailMustUnique(control: AbstractControl) {
  if (control.value !== 'test@gmail.com') {
    return of(null);
  }
  return of({ notUnique: true });
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  form = new FormGroup({
    email: new FormControl('', {
      validators: [Validators.email, Validators.required, noWhitespaceValidator],
      // asyncValidators are used in Angular Reactive Forms to perform validation that requires asynchronous operations, such as making HTTP requests to a backend server to check if a username or email is already taken.
      asyncValidators: [emailMustUnique],
    }),
    password: new FormControl('', {
      validators: [Validators.required, Validators.minLength(6)],
    }),
  });

  get emailIsInvalid() {
    return this.form.controls.email.touched && this.form.controls.email.invalid;
  }

  get passwordIsInvalid() {
    return this.form.controls.password.touched && this.form.controls.password.invalid;
  }

  onFormSubmit() {
    console.log(this.form);
  }
}

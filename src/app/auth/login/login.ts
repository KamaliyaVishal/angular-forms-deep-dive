import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { debounceTime, of } from 'rxjs';

let localStorageKey = 'saved-login-form';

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

// Retriving the saved email from browser localstorage
let initialEmailVal = '';
const savedFormData = window.localStorage.getItem(localStorageKey);
if (savedFormData) {
  initialEmailVal = JSON.parse(savedFormData).email;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {
  private destroyRef = inject(DestroyRef);

  form = new FormGroup({
    email: new FormControl(initialEmailVal, {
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

  ngOnInit(): void {
    // Retriving the saved email from browser localstorage
    // const savedFormData = window.localStorage.getItem(this.localStorageKey);
    // if (savedFormData) {
    //   setTimeout(() => {
    //     this.form?.controls['email'].setValue(JSON.parse(savedFormData).email);
    //   }, 1);
    // }

    // Saving the email to browser localstorage
    const subscription = this.form?.valueChanges //debounceTime() is an RxJS filtering operator that delays values from a source Observable and emits only the most recent value after a specified period of inactivity.
      ?.pipe(debounceTime(1000))
      .subscribe({
        next: (val) =>
          window.localStorage.setItem(localStorageKey, JSON.stringify({ email: val.email })),
      });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}

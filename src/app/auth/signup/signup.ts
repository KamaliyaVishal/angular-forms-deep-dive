import { Component, DestroyRef, inject } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { debounceTime } from 'rxjs';

let localStorageKey = 'saved-login-form';

// Retriving the saved email from browser localstorage
let initialEmailVal = '';
const savedFormData = window.localStorage.getItem(localStorageKey);
if (savedFormData) {
  initialEmailVal = JSON.parse(savedFormData).email;
}

function equalValues(controlName1: string, controlName2: string) {
  return (control: AbstractControl) => {
    if (control.get(controlName1)?.value == control.get(controlName2)?.value) {
      return null;
    }
    return { valuesNotEqual: true };
  };
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {
  private destroyRef = inject(DestroyRef);

  form = new FormGroup({
    email: new FormControl(initialEmailVal, {
      validators: [Validators.email, Validators.required],
    }),
    passwords: new FormGroup(
      {
        password: new FormControl('', {
          validators: [Validators.required, Validators.minLength(6)],
        }),
        confirmPassword: new FormControl('', {
          validators: [Validators.required, Validators.minLength(6)],
        }),
      },
      {
        validators: [equalValues('password', 'confirmPassword')],
      },
    ),
    firstName: new FormControl('', { validators: [Validators.required] }),
    lastName: new FormControl('', { validators: [Validators.required] }),
    address: new FormGroup({
      street: new FormControl('', { validators: [Validators.required] }),
      number: new FormControl('', { validators: [Validators.required] }),
      postalCode: new FormControl('', { validators: [Validators.required] }),
      city: new FormControl('', { validators: [Validators.required] }),
    }),
    role: new FormControl<'student' | 'teacher' | 'employee' | 'founder' | 'other'>('student', {
      validators: [Validators.required],
    }),
    source: new FormArray([new FormControl(false), new FormControl(false), new FormControl(false)]),
    aggree: new FormControl('', { validators: [Validators.required] }),
  });

  get emailIsInvalid() {
    return this.form.controls.email.touched && this.form.controls.email.invalid;
  }

  get passwordIsInvalid() {
    return this.form.controls.passwords.touched && this.form.controls.passwords.invalid;
  }

  onFormSubmit() {
    if (this.form.invalid) {
      console.log('Invalid form inputs');
      return;
    }
    console.log(this.form);
  }

  ngOnInit(): void {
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

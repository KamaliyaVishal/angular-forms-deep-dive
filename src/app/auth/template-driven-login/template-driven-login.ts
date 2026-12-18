import { afterNextRender, Component, DestroyRef, inject, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  imports: [FormsModule],
  selector: 'app-template-driven-login',
  styleUrl: './template-driven-login.css',
  templateUrl: './template-driven-login.html',
})
export class TemplateDrivenLogin {
  private form = viewChild<NgForm>('form');
  private destroyRef = inject(DestroyRef);
  localStorageKey = 'saved-login-form';

  constructor() {
    //afterNextRender() is a standalone Angular function that registers a callback to run once after the next DOM render cycle completes, strictly on browser platforms.
    afterNextRender(() => {
      // Retriving the saved email from browser localstorage
      const savedFormData = window.localStorage.getItem(this.localStorageKey);
      if (savedFormData) {
        setTimeout(() => {
          this.form()?.controls['email'].setValue(JSON.parse(savedFormData).email);
        }, 1);
      }

      // Saving the email to browser localstorage
      const subscription = this.form()
        //debounceTime() is an RxJS filtering operator that delays values from a source Observable and emits only the most recent value after a specified period of inactivity.
        ?.valueChanges?.pipe(debounceTime(1000))
        .subscribe({
          next: (val) =>
            window.localStorage.setItem(this.localStorageKey, JSON.stringify({ email: val.email })),
        });

      this.destroyRef.onDestroy(() => subscription?.unsubscribe());
    });
  }

  onFormSubmit(formData: NgForm) {
    if (formData.form.invalid) {
      return;
    }
    const email = formData.form.value.email;
    const password = formData.form.value.password;

    console.log(email, password);
    console.log(formData.form);

    formData.form.reset();
  }
}

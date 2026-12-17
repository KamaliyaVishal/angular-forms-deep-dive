import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  onFormSubmit(formData: NgForm) {
    if (formData.form.invalid) {
      return;
    }
    const email = formData.form.value.email;
    const password = formData.form.value.password;

    console.log(email, password);
    console.log(formData.form);
  }
}

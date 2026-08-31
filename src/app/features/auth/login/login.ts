import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';


import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginForm: FormGroup;

  loginError = '';

  constructor(
  private fb: FormBuilder,
  private router: Router,
  private route: ActivatedRoute,
  private authService: Auth
) {

    this.loginForm = this.fb.group({

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6)
        ]
      ]

    });

  }


  login(): void {

    this.loginError = '';

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;

    }


    const email =
      this.loginForm.value.email;

    const password =
      this.loginForm.value.password;


    const loginSuccessful =
      this.authService.login(
        email,
        password
      );


    if (!loginSuccessful) {

      this.loginError =
        'Invalid email or password.';

      return;

    }


    const returnUrl =
  this.route.snapshot.queryParamMap.get(
    'returnUrl'
  ) || '/admin';

this.router.navigateByUrl(returnUrl);

  }

}
import { type FormEvent, useState } from 'react';
import type { LoginCredentials } from '../types';

const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => Promise<void>;
}

interface LoginFormErrors {
  email?: string;
  password?: string;
}

function validateEmail(email: string): string | undefined {
  if (!email.trim()) {
    return 'Email la bat buoc.';
  }

  if (!emailPattern.test(email)) {
    return 'Email khong dung dinh dang.';
  }

  return undefined;
}

function validatePassword(password: string): string | undefined {
  if (!password) {
    return 'Mat khau la bat buoc.';
  }

  return undefined;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailBlur = () => {
    setErrors((currentErrors) => ({
      ...currentErrors,
      email: validateEmail(email),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: LoginFormErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit({
        email: email.trim(),
        password,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="login-form" noValidate onSubmit={handleSubmit}>
      <label className="form-field">
        <span className="form-field__label">Email</span>
        <input
          aria-describedby={errors.email ? 'login-email-error' : undefined}
          aria-invalid={Boolean(errors.email)}
          aria-label="Email dang nhap"
          autoComplete="email"
          className="form-field__input"
          name="email"
          onBlur={handleEmailBlur}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="patron@gmail.com"
          type="email"
          value={email}
        />
        {errors.email ? (
          <span className="form-field__error" id="login-email-error">
            {errors.email}
          </span>
        ) : null}
      </label>

      <label className="form-field">
        <span className="form-field__label">Mat khau</span>
        <input
          aria-describedby={errors.password ? 'login-password-error' : undefined}
          aria-invalid={Boolean(errors.password)}
          aria-label="Mat khau dang nhap"
          autoComplete="current-password"
          className="form-field__input"
          name="password"
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Nhap mat khau"
          type="password"
          value={password}
        />
        {errors.password ? (
          <span className="form-field__error" id="login-password-error">
            {errors.password}
          </span>
        ) : null}
      </label>

      <button className="primary-button" disabled={isSubmitting} type="submit">
        {isSubmitting ? 'Dang dang nhap...' : 'Dang nhap'}
      </button>
    </form>
  );
}

import { useState } from 'react';
import { FeaturePanel } from '../../../shared/components/FeaturePanel';
import { LoginForm } from './LoginForm';
import type { LoginCredentials } from '../types';

export function AuthOverview() {
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleSubmit = async (credentials: LoginCredentials) => {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 600);
    });

    setSubmittedEmail(credentials.email);
  };

  return (
    <FeaturePanel eyebrow="Module 1" title="Dang nhap va bao ve phien">
      <div className="auth-overview">
        <LoginForm onSubmit={handleSubmit} />
        <div className="auth-overview__status" aria-live="polite">
          {submittedEmail
            ? `Da gui thong tin dang nhap cho: ${submittedEmail}`
            : 'Form dang nhap san sang cho automation mock test.'}
        </div>
        <ul>
          <li>US-01: Dang nhap lop 2 bang email va mat khau noi bo.</li>
          <li>US-02: Khoi phuc session va chan route trai phep.</li>
        </ul>
      </div>
    </FeaturePanel>
  );
}

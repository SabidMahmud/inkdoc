import React from 'react';
import { Account, localized } from 'mailspring-exports';
import { LoadingSpinner } from 'mailspring-component-kit';
import { AppBrand } from '../../../src/components/app-brand';

export default function AccountOnboardingSuccess({ account }: { account: Account }) {
  return (
    <main className="page inkdoc-account-saving" aria-busy="true">
      <AppBrand />
      <div role="status">
        <LoadingSpinner size={22} />
        <h1>{localized('Saving your mailbox')}</h1>
        <p>{account.emailAddress}</p>
      </div>
    </main>
  );
}

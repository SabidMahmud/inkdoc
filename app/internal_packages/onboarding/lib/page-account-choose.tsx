import React from 'react';
import { AccountStore, localized } from 'mailspring-exports';
import { RetinaImg, SVGIcons } from 'mailspring-component-kit';
import { AppBrand } from '../../../src/components/app-brand';
import * as OnboardingActions from './onboarding-actions';
import AccountProviders from './account-providers';

export default function AccountChoosePage() {
  const addingAccount = AccountStore.accounts().length > 0;

  return (
    <main className="page inkdoc-account-picker" aria-labelledby="account-picker-title">
      <div className="account-picker-intro">
        <AppBrand />
        <h1 id="account-picker-title">
          {addingAccount ? localized('Add a mailbox') : localized('Connect your email')}
        </h1>
        <p>
          {addingAccount
            ? localized('Choose the provider for the mailbox you want to add.')
            : localized('Bring your inbox and calendar together to plan your day.')}
        </p>
      </div>
      <ul className="account-picker-providers" aria-label={localized('Email providers')}>
        {AccountProviders.map(({ icon, displayName, displayNameShort, provider }) => {
          const manual = provider === 'imap';
          return (
            <li key={provider} className={manual ? 'account-picker-manual' : undefined}>
              <button
                type="button"
                onClick={() => OnboardingActions.chooseAccountProvider(provider)}
              >
                {manual ? (
                  <SVGIcons.EnvelopeOutline size={20} />
                ) : (
                  <RetinaImg
                    name={icon}
                    mode={RetinaImg.Mode.ContentPreserve}
                    style={{ width: 20, height: 20 }}
                    aria-hidden="true"
                  />
                )}
                <span>
                  {manual
                    ? localized('Other provider · IMAP / SMTP')
                    : displayNameShort || displayName}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

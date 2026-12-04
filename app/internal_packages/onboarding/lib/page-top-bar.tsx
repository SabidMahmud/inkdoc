import React from 'react';
import { AccountStore, isRTL, localized } from 'mailspring-exports';
import { ArrowLeft, ArrowRight } from '../../../src/components/svg-icons';
import * as OnboardingActions from './onboarding-actions';

export default function PageTopBar({
  pageDepth,
  hideAction,
}: {
  pageDepth: number;
  hideAction: boolean;
}) {
  const canGoBack = pageDepth > 1;
  const Back = isRTL ? ArrowRight : ArrowLeft;
  const label = canGoBack ? localized('Back') : localized('Close setup');

  const onClick = () => {
    if (canGoBack) {
      OnboardingActions.moveToPreviousPage();
    } else if (AccountStore.accounts().length === 0) {
      AppEnv.quit();
    } else {
      AppEnv.close();
    }
  };

  return (
    <div className="onboarding-window-bar">
      {!hideAction && (
        <button type="button" onClick={onClick} className="onboarding-window-action">
          {canGoBack && <Back size={16} />}
          {label}
        </button>
      )}
    </div>
  );
}

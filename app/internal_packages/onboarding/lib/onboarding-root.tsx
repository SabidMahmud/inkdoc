import React from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { Account } from 'mailspring-exports';
import OnboardingStore from './onboarding-store';
import PageTopBar from './page-top-bar';

import AccountChoosePage from './page-account-choose';
import AccountSettingsPage from './page-account-settings';
import AccountSettingsPageGmail from './page-account-settings-gmail';
import AccountSettingsPageO365 from './page-account-settings-o365';
import AccountSettingsPageIMAP from './page-account-settings-imap';
import AccountOnboardingSuccess from './page-account-onboarding-success';
import AccountSettingsPageOutlook from './page-account-settings-outlook';
import AccountCertificatePage from './page-account-certificate';
import { RejectedCertificate } from './certificate-review';

const PageComponents = {
  'account-choose': AccountChoosePage,
  'account-settings': AccountSettingsPage,
  'account-settings-gmail': AccountSettingsPageGmail,
  'account-settings-o365': AccountSettingsPageO365,
  'account-settings-outlook': AccountSettingsPageOutlook,
  'account-settings-imap': AccountSettingsPageIMAP,
  'account-certificate': AccountCertificatePage,
  'account-onboarding-success': AccountOnboardingSuccess,
};

interface OnboardingRootState {
  pageDepth: number;
  page: string;
  account: Account;
  confirmServers: boolean;
  rejectedCertificates: RejectedCertificate[];
}

export default class OnboardingRoot extends React.Component<
  Record<string, unknown>,
  OnboardingRootState
> {
  static displayName = 'OnboardingRoot';
  static containerRequired = false;

  unsubscribe?: () => void;

  constructor(props) {
    super(props);
    this.state = this._getStateFromStore();
  }

  componentDidMount() {
    this.unsubscribe = OnboardingStore.listen(this._onStateChanged, this);
    AppEnv.center();
    AppEnv.displayWindow();
  }

  componentWillUnmount() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  _getStateFromStore = () => {
    return {
      page: OnboardingStore.page(),
      pageDepth: OnboardingStore.pageDepth(),
      account: OnboardingStore.account(),
      confirmServers: OnboardingStore.confirmServers(),
      rejectedCertificates: OnboardingStore.rejectedCertificates(),
    };
  };

  _onStateChanged = () => {
    this.setState(this._getStateFromStore());
  };

  _onKeyDown = (event: React.KeyboardEvent) => {
    // Keep the workspace keymap from consuming native button activation.
    if (event.target instanceof HTMLButtonElement && (event.key === 'Enter' || event.key === ' ')) {
      event.stopPropagation();
    }
  };

  render() {
    const Component = PageComponents[this.state.page];
    if (!Component) {
      throw new Error(`Cannot find component for page: ${this.state.page}`);
    }

    const hasInlineBack = [
      'account-settings',
      'account-settings-imap',
      'account-certificate',
    ].includes(this.state.page);

    return (
      <div className="page-frame" onKeyDown={this._onKeyDown}>
        <PageTopBar
          pageDepth={this.state.pageDepth}
          hideAction={hasInlineBack || this.state.page === 'account-onboarding-success'}
        />
        <TransitionGroup component={null}>
          <CSSTransition key={this.state.page} classNames="alpha-fade" timeout={150}>
            <div className="page-container">
              <Component
                account={this.state.account}
                confirmServers={this.state.confirmServers}
                rejectedCertificates={this.state.rejectedCertificates}
              />
            </div>
          </CSSTransition>
        </TransitionGroup>
      </div>
    );
  }
}

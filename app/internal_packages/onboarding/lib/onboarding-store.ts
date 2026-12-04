import { localized, Actions, AccountStore, Account } from 'mailspring-exports';
import { ipcRenderer } from 'electron';
import MailspringStore from 'mailspring-store';

import * as OnboardingActions from './onboarding-actions';
import { RejectedCertificate } from './certificate-review';

export class OnboardingStore extends MailspringStore {
  _account: Account;
  _pageStack: string[];
  // Cleared by any later setAccount, such as submitting the form or going back.
  _confirmServers = false;
  _rejectedCertificates: RejectedCertificate[] = [];

  constructor() {
    super();

    this.listenTo(OnboardingActions.moveToPreviousPage, this._onMoveToPreviousPage);
    this.listenTo(OnboardingActions.moveToPage, this._onMoveToPage);
    this.listenTo(OnboardingActions.setAccount, this._onSetAccount);
    this.listenTo(OnboardingActions.chooseAccountProvider, this._onChooseAccountProvider);
    this.listenTo(OnboardingActions.finishAndAddAccount, this._onFinishAndAddAccount);
    const { existingAccountJSON } = AppEnv.getWindowProps();
    this._account = new Account({ name: '', emailAddress: '', settings: {} });

    if (existingAccountJSON) {
      // Used when re-adding an account after re-connecting, take the user back
      // to the best page with the most details
      this._account = new Account({}).fromJSON(existingAccountJSON);
      if (this._account.provider === 'gmail') {
        this._pageStack = ['account-choose', 'account-settings-gmail'];
      } else if (this._account.provider === 'office365') {
        this._pageStack = ['account-choose', 'account-settings-o365'];
      } else if (this._account.provider === 'outlook') {
        this._pageStack = ['account-choose', 'account-settings-outlook'];
      } else if (this._account.provider === 'imap') {
        this._pageStack = ['account-choose', 'account-settings', 'account-settings-imap'];
      } else {
        this._pageStack = ['account-choose', 'account-settings'];
      }
    } else {
      this._pageStack = ['account-choose'];
    }
  }

  _onChooseAccountProvider = (provider: string) => {
    const nextPage =
      provider === 'gmail'
        ? 'account-settings-gmail'
        : provider === 'office365'
          ? 'account-settings-o365'
          : provider === 'outlook'
            ? 'account-settings-outlook'
            : 'account-settings';

    // Don't carry over any type-specific account information
    this._onSetAccount(
      new Account({
        emailAddress: this._account.emailAddress,
        name: this._account.name,
        settings: {},
        provider,
      })
    );

    this._onMoveToPage(nextPage);
  };

  _onSetAccount = (
    acct: Account,
    {
      confirmServers = false,
      rejectedCertificates = [],
    }: { confirmServers?: boolean; rejectedCertificates?: RejectedCertificate[] } = {}
  ) => {
    if (!(acct instanceof Account)) {
      throw new Error('OnboardingActions.setAccount expects an Account instance.');
    }
    this._account = acct;
    this._confirmServers = confirmServers;
    this._rejectedCertificates = rejectedCertificates;
    this.trigger();
  };

  _onMoveToPreviousPage = () => {
    if (this._pageStack.length <= 1) return;
    this._pageStack.pop();
    this.trigger();
  };

  _onMoveToPage = (page: string) => {
    this._pageStack.push(page);
    this.trigger();
  };

  _onFinishAndAddAccount = async (account: Account) => {
    if (this.page() === 'account-onboarding-success') return;
    // Match the way addAccount matches the account it updates.
    const isReconnect = AccountStore.accounts().some(
      (a) => a.id === account.id || a.emailAddress === account.emailAddress
    );

    const previous = this._account;
    this._account = account;
    this._onMoveToPage('account-onboarding-success');

    let stored: Account;
    try {
      stored = await AccountStore.addAccount(account);
    } catch (e) {
      this._account = previous;
      this._onMoveToPreviousPage();
      AppEnv.reportError(e);
      AppEnv.showErrorDialog({
        title: localized('Unable to save your account'),
        message: localized('Try connecting the account again. %@', e.message || String(e)),
      });
      return;
    }

    if (isReconnect) {
      // The running sync process needs the saved settings.
      Actions.restartAccountSync(stored);
    }
    ipcRenderer.send('account-setup-successful');
  };

  page() {
    return this._pageStack[this._pageStack.length - 1];
  }

  pageDepth() {
    return this._pageStack.length;
  }

  account() {
    return this._account;
  }

  confirmServers() {
    return this._confirmServers;
  }

  rejectedCertificates() {
    return this._rejectedCertificates;
  }
}

export default new OnboardingStore();

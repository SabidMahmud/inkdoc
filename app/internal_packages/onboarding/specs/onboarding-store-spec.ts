import { ipcRenderer } from 'electron';
import { Account, AccountStore, Actions } from 'mailspring-exports';
import { OnboardingStore } from '../lib/onboarding-store';

describe('OnboardingStore', () => {
  const account = new Account({
    id: 'setup-account',
    emailAddress: 'reader@example.test',
    name: 'Reader',
    provider: 'imap',
  });
  let store: OnboardingStore;

  beforeEach(() => {
    spyOn(AppEnv, 'getWindowProps').andReturn({});
    spyOn(AppEnv, 'reportError');
    spyOn(AppEnv, 'showErrorDialog');
    spyOn(AccountStore, 'accounts').andReturn([]);
    spyOn(Actions, 'restartAccountSync');
    spyOn(ipcRenderer, 'send');
  });

  afterEach(() => store?.stopListeningToAll());

  it('starts at the provider picker for a fresh profile', () => {
    store = new OnboardingStore();
    expect(store.page()).toBe('account-choose');
    expect(store.pageDepth()).toBe(1);
  });

  it('waits for the mailbox save before opening the workspace', async () => {
    store = new OnboardingStore();
    let finishSave: (saved: Account) => void;
    const save = new Promise<Account>((resolve) => {
      finishSave = resolve;
    });
    const addAccount = spyOn(AccountStore, 'addAccount').andReturn(save);

    const setup = store._onFinishAndAddAccount(account);
    expect(store.page()).toBe('account-onboarding-success');
    expect(ipcRenderer.send).not.toHaveBeenCalled();
    await store._onFinishAndAddAccount(account);
    expect(addAccount.callCount).toBe(1);

    finishSave(account);
    await setup;
    expect(ipcRenderer.send).toHaveBeenCalledWith('account-setup-successful');
  });

  it('restores the editable account and stays in setup when saving fails', async () => {
    store = new OnboardingStore();
    store._onChooseAccountProvider('imap');
    const editable = store.account();
    spyOn(AccountStore, 'addAccount').andCallFake(async () => {
      throw new Error('Could not save');
    });

    await store._onFinishAndAddAccount(account);

    expect(store.page()).toBe('account-settings');
    expect(store.account()).toBe(editable);
    expect(AppEnv.showErrorDialog).toHaveBeenCalled();
    expect(ipcRenderer.send).not.toHaveBeenCalled();
  });

  it('reopens a reconnect at the existing settings and restarts sync with the saved account', async () => {
    (AppEnv.getWindowProps as jasmine.Spy).andReturn({ existingAccountJSON: account.toJSON() });
    (AccountStore.accounts as jasmine.Spy).andReturn([account]);
    spyOn(AccountStore, 'addAccount').andReturn(Promise.resolve(account));
    store = new OnboardingStore();

    expect(store.page()).toBe('account-settings-imap');
    expect(store.account().emailAddress).toBe(account.emailAddress);
    await store._onFinishAndAddAccount(store.account());

    expect(Actions.restartAccountSync).toHaveBeenCalledWith(account);
    expect(ipcRenderer.send).toHaveBeenCalledWith('account-setup-successful');
  });
});

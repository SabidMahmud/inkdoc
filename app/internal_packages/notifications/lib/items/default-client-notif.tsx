import React from 'react';
import { localized, DefaultClientHelper } from 'mailspring-exports';
import { Notification } from 'mailspring-component-kit';
import { IDisposable } from 'rx-core';
import pkg from '../../../../src/utils/package';

const SETTINGS_KEY = 'mailto.prompted-about-default';

interface State {
  initializing: boolean;
  alreadyPrompted: boolean;
  registered?: boolean;
}

export default class DefaultClientNotification extends React.Component<
  Record<string, unknown>,
  State
> {
  static displayName = 'DefaultClientNotification';

  helper = new DefaultClientHelper();
  state: State = Object.assign(this.getStateFromStores(), { initializing: true });
  mounted = false;
  disposable?: IDisposable;

  componentDidMount() {
    this.mounted = true;
    this.helper.isRegisteredForURLScheme('mailto', (registered) => {
      if (this.mounted) {
        this.setState({
          initializing: false,
          registered: registered instanceof Error ? false : registered,
        });
      }
    });
    this.disposable = AppEnv.config.onDidChange(SETTINGS_KEY, () =>
      this.setState(this.getStateFromStores())
    );
  }

  componentWillUnmount() {
    this.mounted = false;
    this.disposable.dispose();
  }

  getStateFromStores() {
    return {
      alreadyPrompted: AppEnv.config.get(SETTINGS_KEY),
    };
  }

  _onAccept = () => {
    this.helper.registerForURLScheme('mailto', (err) => {
      if (err) {
        if (err.message && err.message.includes('xdg-mime') && err.message.includes('not found')) {
          require('@electron/remote').dialog.showMessageBox({
            type: 'error',
            buttons: [localized('OK')],
            message: localized('Could not set as default mail client'),
            detail: localized(
              'Mailspring could not find the xdg-mime utility. Please install the xdg-utils package using your system package manager (e.g. apt install xdg-utils) and try again from Preferences > General.'
            ),
          });
        } else {
          AppEnv.reportError(err);
        }
      }
    });
    AppEnv.config.set(SETTINGS_KEY, true);
  };

  _onDecline = () => {
    AppEnv.config.set(SETTINGS_KEY, true);
  };

  render() {
    if (this.state.initializing || this.state.alreadyPrompted || this.state.registered) {
      return <span />;
    }
    return (
      <Notification
        className="default-mail-client-notice"
        title={localized('Set %@ as your default mail app?', pkg.productName)}
        priority="1"
        actions={[
          {
            label: localized('Set default'),
            fn: this._onAccept,
          },
          {
            label: localized('Not now'),
            fn: this._onDecline,
          },
        ]}
      />
    );
  }
}

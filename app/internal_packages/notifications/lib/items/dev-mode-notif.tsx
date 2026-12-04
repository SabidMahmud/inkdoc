import { localized, React } from 'mailspring-exports';
import { Notification } from 'mailspring-component-kit';
import pkg from '../../../../src/utils/package';

export default class DevModeNotification extends React.Component<
  Record<string, unknown>,
  { inDevMode: boolean }
> {
  static displayName = 'DevModeNotification';

  constructor(props) {
    super(props);
    // Don't need listeners to update this, since toggling dev mode reloads
    // the entire window anyway
    this.state = {
      inDevMode: AppEnv.inDevMode(),
    };
  }

  render() {
    if (!this.state.inDevMode) {
      return <span />;
    }
    return (
      <Notification
        className="development-mode-notice"
        priority="0"
        title={localized('%@ is running in development mode.', pkg.productName)}
      />
    );
  }
}

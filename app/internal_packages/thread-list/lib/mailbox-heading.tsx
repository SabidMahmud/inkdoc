import React from 'react';
import { FocusedPerspectiveStore, localized } from 'mailspring-exports';
import { ListensToFluxStore } from 'mailspring-component-kit';

const MailboxHeading = ({ name }: { name: string }) => <h1 className="mailbox-heading">{name}</h1>;
MailboxHeading.displayName = 'MailboxHeading';

export default ListensToFluxStore(MailboxHeading, {
  stores: [FocusedPerspectiveStore],
  getStateFromStores: () => ({
    name: FocusedPerspectiveStore.current()?.name || localized('Messages'),
  }),
});

import React from 'react';
import pkg from '../utils/package';

export function Postmark() {
  return <span className="app-postmark" aria-hidden="true" />;
}

export function AppBrand() {
  return (
    <span className="app-brand">
      <Postmark />
      <span className="app-brand-name">{pkg.productName}</span>
    </span>
  );
}

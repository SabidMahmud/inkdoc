import { showLinuxWindowControls } from '../src/browser/linux-window-controls';

describe('Linux window controls', () => {
  it('hides custom buttons automatically in recognized tiling sessions', () => {
    expect(showLinuxWindowControls('automatic', { XDG_CURRENT_DESKTOP: 'sway' })).toBe(false);
    expect(showLinuxWindowControls('automatic', { XDG_SESSION_DESKTOP: 'wlroots:Hyprland' })).toBe(
      false
    );
    expect(showLinuxWindowControls('automatic', { DESKTOP_SESSION: 'i3' })).toBe(false);
  });

  it('recognizes a tiling session when only its compositor variable is exported', () => {
    expect(showLinuxWindowControls('automatic', { SWAYSOCK: '/run/user/sway.sock' })).toBe(false);
    expect(showLinuxWindowControls('automatic', { HYPRLAND_INSTANCE_SIGNATURE: 'session' })).toBe(
      false
    );
    expect(showLinuxWindowControls('automatic', { I3SOCK: '/run/user/i3.sock' })).toBe(false);
  });

  it('shows custom buttons in other sessions and in profiles without the setting', () => {
    expect(showLinuxWindowControls('automatic', { XDG_CURRENT_DESKTOP: 'GNOME' })).toBe(true);
    expect(showLinuxWindowControls(undefined, {})).toBe(true);
  });

  it('honors explicit overrides regardless of detection', () => {
    expect(showLinuxWindowControls('show', { XDG_CURRENT_DESKTOP: 'sway' })).toBe(true);
    expect(showLinuxWindowControls('hide', { XDG_CURRENT_DESKTOP: 'KDE' })).toBe(false);
  });
});

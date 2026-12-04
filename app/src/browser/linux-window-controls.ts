export const LINUX_WINDOW_CONTROLS_KEY = 'core.workspace.windowControls';

const tilingSessions = new Set(['sway', 'hyprland', 'i3']);

export function showLinuxWindowControls(preference: unknown, env = process.env): boolean {
  if (preference === 'show') return true;
  if (preference === 'hide') return false;

  const sessions = [env.XDG_CURRENT_DESKTOP, env.XDG_SESSION_DESKTOP, env.DESKTOP_SESSION]
    .filter(Boolean)
    .flatMap((name) => name.toLowerCase().split(':'));
  const tiling = sessions.some((name) => tilingSessions.has(name.trim()));
  return !tiling && !env.SWAYSOCK && !env.HYPRLAND_INSTANCE_SIGNATURE && !env.I3SOCK;
}

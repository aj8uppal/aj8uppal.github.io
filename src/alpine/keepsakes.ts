// Only explicit visits and plays earn a place in the landscape. No timestamps,
// scores or IDs are needed. Private browsing can still keep a camp in memory.
export const keepsakes = {
  vaelen: 'Sailboat',
  wickward: 'Lantern',
  murmuration: 'Flock',
  deepvein: 'Crystal',
  merovia: 'Crown',
  seventide: 'Island',
  eyeshot: 'Telescope',
  emberwilds: 'Ember',
};
export type ProjectKey = keyof typeof keepsakes;
export const isProject = (key?: string): key is ProjectKey =>
  typeof key === 'string' && Object.hasOwn(keepsakes, key);
const storageKey = 'aj.camp.v1';
const visited = new Set<ProjectKey>();

export function visits() {
  try {
    const items: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    if (Array.isArray(items)) for (const item of items) if (isProject(item)) visited.add(item);
  } catch {
    // Storage is optional.
  }
  return visited;
}
export function remember(key?: string) {
  if (!isProject(key) || visits().has(key)) return;
  visited.add(key);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...visited]));
  } catch {
    // The current document still has the updated set.
  }
  window.dispatchEvent(new Event('campchange'));
}
export function trackProjects() {
  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    visited.clear();
    window.dispatchEvent(new Event('campchange'));
  });
  remember(document.querySelector<HTMLElement>('[data-project]')?.dataset.project);
  function follow(event: MouseEvent) {
    if (event.defaultPrevented || event.button > 1) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a');
    if (!link) return;
    remember(
      link.dataset.launch ??
        link.closest<HTMLElement>('[data-primary-project]')?.dataset.primaryProject ??
        link.closest('.bcard')?.id,
    );
  }
  document.addEventListener('click', follow);
  document.addEventListener('auxclick', follow);
}

import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { componentRoutes, routes } from './app.routes';

describe('application routes', () => {
  it('redirects the root and unknown paths to the dashboard route', () => {
    expect(routes[0]).toEqual({
      path: '',
      redirectTo: 'dashboard',
      pathMatch: 'full',
    });
    expect(routes.at(-1)).toEqual({ path: '**', redirectTo: '' });
  });

  it('lazy-loads the dashboard route with its browser title', async () => {
    expect(componentRoutes[0].path).toBe('dashboard');
    expect(componentRoutes[0].title).toBe('Dashboard - slb OneSubsea');
    await expect(componentRoutes[0].loadComponent?.()).resolves.toBe(Dashboard);
  });
});

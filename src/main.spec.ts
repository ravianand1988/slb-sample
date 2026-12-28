import { expect, it, vi } from 'vitest';

it('logs a bootstrap rejection', async () => {
  vi.resetModules();
  const failure = new Error('bootstrap failed');
  const bootstrapApplication = vi.fn().mockRejectedValue(failure);
  const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.doMock('@angular/platform-browser', () => ({ bootstrapApplication }));

  await import('./main');
  await vi.waitFor(() => expect(errorSpy).toHaveBeenCalledWith(failure));
  expect(bootstrapApplication).toHaveBeenCalledOnce();
});

import path from 'node:path';

let rawInput = '';
for await (const chunk of process.stdin) rawInput += chunk;

let input;
try {
  input = JSON.parse(rawInput);
} catch {
  process.stderr.write(
    'Blocked file operation: Claude hook input was not valid JSON.\n',
  );
  process.exit(2);
}

const root = path.resolve(input.cwd || process.cwd());
const filePath = input.tool_input?.file_path;
if (typeof filePath !== 'string' || filePath.length === 0) {
  process.stderr.write(
    'Blocked file operation: no target path was supplied to the guard.\n',
  );
  process.exit(2);
}

const target = path.resolve(root, filePath);
const relativePath = path.relative(root, target).split(path.sep).join('/');
if (
  relativePath === '..' ||
  relativePath.startsWith('../') ||
  path.isAbsolute(relativePath)
) {
  process.exit(0);
}

const protectedFiles = new Set([
  'angular.json',
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'tsconfig.app.json',
  'tsconfig.spec.json',
  '.github/workflows/release.yml',
  '.claude/settings.json',
]);

const protectedDirectories = [
  '.aws',
  '.codex',
  '.agents',
  '.angular/cache',
  'node_modules',
  'dist',
  'coverage',
  'test-results',
  'playwright-report',
];

const isEnvironmentFile = /(^|\/)\.env(?:\.|$)/.test(relativePath);
const isProtectedDirectory = protectedDirectories.some(
  (directory) =>
    relativePath === directory || relativePath.startsWith(`${directory}/`),
);

if (
  isEnvironmentFile ||
  protectedFiles.has(relativePath) ||
  isProtectedDirectory
) {
  process.stderr.write(
    `Blocked edit to protected path "${relativePath}". Change a permitted source file, or ask the project owner to update the protected configuration.\n`,
  );
  process.exit(2);
}

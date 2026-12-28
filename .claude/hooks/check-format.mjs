import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

let rawInput = '';
for await (const chunk of process.stdin) rawInput += chunk;

let input;
try {
  input = JSON.parse(rawInput);
} catch {
  process.exit(0);
}

const root = path.resolve(input.cwd || process.cwd());
const filePath = input.tool_input?.file_path;
if (typeof filePath !== 'string' || filePath.length === 0) process.exit(0);

const target = path.resolve(root, filePath);
const relativePath = path.relative(root, target);
if (relativePath.startsWith('..') || path.isAbsolute(relativePath))
  process.exit(0);

const checkableExtensions = new Set([
  '.ts',
  '.html',
  '.scss',
  '.json',
  '.md',
  '.yml',
  '.yaml',
]);
if (!checkableExtensions.has(path.extname(target))) process.exit(0);

const requireFromProject = createRequire(path.join(root, 'package.json'));
let prettier;
try {
  prettier = requireFromProject('prettier');
} catch {
  process.stdout.write(
    'Post-edit formatting check skipped: install project dependencies first.\n',
  );
  process.exit(0);
}

try {
  const source = await readFile(target, 'utf8');
  const options = (await prettier.resolveConfig(target)) ?? {};
  const formatted = await prettier.format(source, {
    ...options,
    filepath: target,
  });
  if (formatted === source) process.exit(0);

  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PostToolUse',
        additionalContext: `Post-edit Prettier check found formatting changes in ${relativePath}. Format the completed edit and verify it again.`,
      },
    }),
  );
} catch (error) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PostToolUse',
        additionalContext: `Post-edit Prettier check could not inspect ${relativePath}: ${error.message}`,
      },
    }),
  );
}

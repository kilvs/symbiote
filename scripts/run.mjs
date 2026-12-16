// Runs npm or npx the same way on macOS, Linux and Windows.
// On Windows they are .cmd files, which Node can only start through a shell. The shell splits
// words on spaces, so each argument is quoted (a project name can have spaces).
import {execFileSync, execSync} from 'node:child_process'

export function run(command, args, options = {}) {
  if (process.platform !== 'win32') return execFileSync(command, args, options)
  const line = [command, ...args.map((arg) => `"${String(arg).replaceAll('"', '""')}"`)].join(' ')
  return execSync(line, options)
}

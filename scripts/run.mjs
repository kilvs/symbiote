// Runs npm or npx the same way on macOS, Linux and Windows.
// On Windows they are .cmd files, which Node can only start through a shell. The shell splits
// words on spaces, so each argument is quoted (a project name can have spaces). Inside quotes
// cmd.exe still reads % (variables) and " (end of quote), so those are refused with a clear message.
import {execFileSync, execSync} from 'node:child_process'

export function run(command, args, options = {}) {
  if (process.platform !== 'win32') return execFileSync(command, args, options)
  const unsafe = args.find((arg) => /[%"]/.test(String(arg)))
  if (unsafe) throw new Error(`On Windows, leave % and " out of: ${unsafe}`)
  const line = [command, ...args.map((arg) => `"${arg}"`)].join(' ')
  return execSync(line, options)
}

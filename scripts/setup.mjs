// npm run setup: turn a fresh copy of the starter into its own Sanity project.
//
//   npm run setup                                   asks for the project name
//   npm run setup -- --name "Client name"           no questions
//   npm run setup -- --name "Client name" --org <organization id> --seed
//
// What it does, in order:
//   1. Checks you are logged in to the Sanity CLI (npx sanity login).
//   2. Creates the Sanity project with a public "production" dataset.
//   3. Writes the new project ID into sanity/env.ts.
//   4. Allows http://localhost:4321 to talk to it (CORS, with credentials).
//   5. Makes a Viewer token for previews and writes it into .env (never printed).
//   6. Deploys the schema, so the Sanity MCP and AI agents can see the content model.
//   7. With --seed, imports the demo content.
// It stops if sanity/env.ts already points at a project other than the starter's,
// so it never re-points a site that is already set up. Add --force to run it anyway.

import {existsSync, readFileSync, writeFileSync, copyFileSync} from 'node:fs'
import {hostname} from 'node:os'
import {createInterface} from 'node:readline/promises'

import {run} from './run.mjs'

const STARTER_PROJECT_ID = 'ng5mkpei'
const ENV_TS = 'sanity/env.ts'
const LOCAL_ORIGIN = 'http://localhost:4321'

const args = process.argv.slice(2)
const flag = (name) => args.includes(`--${name}`)
const value = (name) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 ? args[i + 1] : undefined
}

const step = (n, text) => console.log(`\n${n}. ${text}`)
const fail = (text) => {
  console.error(`\nStopped: ${text}`)
  process.exit(1)
}

// Runs the Sanity CLI. quiet: capture output instead of showing it.
function sanity(cliArgs, {quiet = false} = {}) {
  return run('npx', ['sanity', ...cliArgs], {
    encoding: 'utf8',
    stdio: quiet ? ['inherit', 'pipe', 'pipe'] : 'inherit',
  })
}

// The CLI's --json output sometimes has log lines around it: take the JSON part.
function parseJson(text) {
  const start = text.search(/[{[]/)
  if (start < 0) throw new Error('no JSON in the output')
  return JSON.parse(text.slice(start))
}

const envTs = readFileSync(ENV_TS, 'utf8')
const currentId = envTs.match(/projectId = '([^']*)'/)?.[1]
if (currentId && currentId !== STARTER_PROJECT_ID && !flag('force')) {
  fail(`${ENV_TS} already uses project ${currentId}. This copy is set up. Use --force to make a new project anyway.`)
}

let name = value('name')
if (!name) {
  const rl = createInterface({input: process.stdin, output: process.stdout})
  name = (await rl.question('Project name (the client or site name): ')).trim()
  rl.close()
}
if (!name) fail('a project name is needed.')
// Windows runs the CLI through cmd.exe, which reads % and " even inside quotes (scripts/run.mjs).
if (process.platform === 'win32' && /[%"]/.test(name)) fail('leave % and " out of the project name.')

step(1, 'Checking the Sanity login')
// First make sure npx itself starts, so a missing Node.js isn't reported as a login problem.
try {
  run('npx', ['--version'], {stdio: 'pipe'})
} catch {
  fail('could not run npx. Check that Node.js is installed and on the PATH, then open a new terminal.')
}
try {
  const debug = sanity(['debug'], {quiet: true})
  if (!/Email:/.test(debug)) throw new Error()
  console.log('   Logged in.')
} catch {
  fail('not logged in to the Sanity CLI. Run: npx sanity login')
}

step(2, `Creating the Sanity project "${name}"`)
const createArgs = ['projects', 'create', name, '--dataset', 'production', '--dataset-visibility', 'public', '--json']
if (value('org')) createArgs.push('--organization', value('org'))
let projectId
try {
  const out = parseJson(sanity(createArgs, {quiet: true}))
  projectId = out.projectId ?? out.id ?? out.project?.id
} catch (error) {
  fail(`the project was not created (${error.message}).`)
}
if (!projectId) fail('the CLI did not return a project ID.')
console.log(`   Project ID: ${projectId}`)

step(3, `Writing the project ID into ${ENV_TS}`)
writeFileSync(ENV_TS, envTs.replace(/projectId = '[^']*'/, `projectId = '${projectId}'`))
console.log('   Done.')

step(4, `Allowing ${LOCAL_ORIGIN} (CORS)`)
sanity(['cors', 'add', LOCAL_ORIGIN, '--credentials', '--project', projectId], {quiet: true})
console.log('   Done.')

step(5, 'Making a Viewer token for previews and writing it into .env')
const label = `Preview, ${hostname().replace(/\.local$/, '')}`
let token
try {
  const out = parseJson(
    sanity(['tokens', 'add', label, '--project', projectId, '--role', 'viewer', '--json', '--yes'], {quiet: true}),
  )
  token = out.key ?? out.token
} catch (error) {
  console.log(`   Could not make the token (${error.message}). Make one by hand: docs/SETUP.md, section 3.`)
}
if (token) {
  if (!existsSync('.env')) copyFileSync('.env.example', '.env')
  const env = readFileSync('.env', 'utf8')
  const line = `SANITY_API_READ_TOKEN="${token}"`
  writeFileSync(
    '.env',
    /^SANITY_API_READ_TOKEN=.*$/m.test(env)
      ? env.replace(/^SANITY_API_READ_TOKEN=.*$/m, line)
      : `${env.trimEnd()}\n${line}\n`,
  )
  console.log(`   Token "${label}" saved in .env (not shown).`)
}

step(6, 'Deploying the schema')
try {
  run('npm', ['run', 'schema:deploy'], {stdio: 'inherit'})
} catch {
  console.log('   Schema deploy failed. Run it again later: npm run schema:deploy')
}

if (flag('seed')) {
  step(7, 'Importing the demo content')
  run('npm', ['run', 'seed'], {stdio: 'inherit'})
}

console.log(`
Set up. Next:
  npm run dev                  website on ${LOCAL_ORIGIN}, Studio on ${LOCAL_ORIGIN}/admin
  Commit sanity/env.ts         (the project ID is public; .env stays on this computer)
  On Vercel                    add SANITY_API_READ_TOKEN, then: npx sanity cors add https://<live address> --credentials --project ${projectId}
  Manage the project           https://www.sanity.io/manage/project/${projectId}
`)

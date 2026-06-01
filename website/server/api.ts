import fs from 'fs'
import path from 'path'
import os from 'os'
import { execSync } from 'child_process'

const dataDir = path.resolve(import.meta.dirname, '../../data')

function jsonResponse(res: any, data: any, status = 200) {
  res.setHeader('Content-Type', 'application/json')
  res.statusCode = status
  res.end(JSON.stringify(data))
}

function readBody(req: any): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk: string) => { body += chunk })
    req.on('end', () => resolve(body))
    req.on('error', reject)
  })
}

export async function handleZprofile(_req: any, res: any) {
  try {
    const zprofilePath = path.join(os.homedir(), '.zprofile')
    const content = fs.readFileSync(zprofilePath, 'utf-8')
    const lines = content.split('\n')
    const nvmLines: string[] = []
    const goenvLines: string[] = []
    const pyenvLines: string[] = []
    for (const line of lines) {
      const lower = line.toLowerCase()
      if (lower.includes('nvm') || lower.includes('node')) nvmLines.push(line)
      if (lower.includes('goenv') || lower.includes('go_root')) goenvLines.push(line)
      if (lower.includes('pyenv')) pyenvLines.push(line)
    }
    jsonResponse(res, {
      nvm: nvmLines.filter(l => l.trim()),
      goenv: goenvLines.filter(l => l.trim()),
      pyenv: pyenvLines.filter(l => l.trim()),
    })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handleGoVersion(_req: any, res: any) {
  try {
    const output = execSync('go version', { encoding: 'utf-8' }).trim()
    jsonResponse(res, { version: output })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handleGoEnv(req: any, res: any) {
  if (req.method === 'GET') {
    try {
      const output = execSync('go env -json', { encoding: 'utf-8' })
      const env = JSON.parse(output)
      jsonResponse(res, env)
    } catch (e: any) {
      jsonResponse(res, { error: e.message }, 500)
    }
    return
  }

  if (req.method === 'PUT') {
    try {
      const body = await readBody(req)
      const changes: Record<string, string> = JSON.parse(body)
      const args = Object.entries(changes).map(([k, v]) => `${k}=${v}`)
      execSync(`go env -w ${args.join(' ')}`, { encoding: 'utf-8' })
      const output = execSync('go env -json', { encoding: 'utf-8' })
      const env = JSON.parse(output)
      jsonResponse(res, env)
    } catch (e: any) {
      jsonResponse(res, { error: e.message }, 400)
    }
    return
  }

  jsonResponse(res, { error: 'Method not allowed' }, 405)
}

export async function handleHosts(_req: any, res: any) {
  try {
    const content = fs.readFileSync('/etc/hosts', 'utf-8')
    const lines = content.split('\n')
    jsonResponse(res, { content: lines })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handleBrewInstalled(_req: any, res: any) {
  try {
    const output = execSync('which brew', { encoding: 'utf-8' }).trim()
    jsonResponse(res, { path: output })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handleBrewPackages(_req: any, res: any) {
  try {
    const output = execSync('brew list --formula', { encoding: 'utf-8' }).trim()
    const packages = output ? output.split('\n') : []
    jsonResponse(res, { packages })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handleGitConfig(_req: any, res: any) {
  const keys = ['user.name', 'user.email', 'core.editor']
  const config: Record<string, string> = {}
  try {
    for (const key of keys) {
      try {
        const val = execSync(`git config --global ${key}`, { encoding: 'utf-8' }).trim()
        config[key] = val
      } catch {
        config[key] = ''
      }
    }
    jsonResponse(res, { userName: config['user.name'], userEmail: config['user.email'], editor: config['core.editor'] })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handleNpmGlobal(_req: any, res: any) {
  try {
    const output = execSync('npm list -g --depth=0 --json', { encoding: 'utf-8' })
    const parsed = JSON.parse(output)
    const deps = parsed.dependencies || {}
    jsonResponse(res, { packages: Object.keys(deps) })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handleShell(_req: any, res: any) {
  try {
    const output = execSync('echo $SHELL', { encoding: 'utf-8', shell: '/bin/zsh' }).trim()
    jsonResponse(res, { shell: output })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handleSshKeys(_req: any, res: any) {
  try {
    const homeDir = os.homedir()
    const files = fs.readdirSync(path.join(homeDir, '.ssh')).filter(f => f.endsWith('.pub'))
    jsonResponse(res, { keys: files })
  } catch (e: any) {
    jsonResponse(res, { keys: [] })
  }
}

export async function handleXcode(_req: any, res: any) {
  try {
    let version = ''
    let xcodePath = ''
    try {
      version = execSync('xcode-select -v', { encoding: 'utf-8' }).trim()
    } catch { version = '' }
    try {
      xcodePath = execSync('xcode-select -p', { encoding: 'utf-8' }).trim()
    } catch { xcodePath = '' }
    jsonResponse(res, { version, path: xcodePath })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handlePythonVersion(_req: any, res: any) {
  try {
    const output = execSync('python3 --version 2>&1', { encoding: 'utf-8' }).trim()
    jsonResponse(res, { version: output })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handlePythonWhich(_req: any, res: any) {
  try {
    const output = execSync('which python3', { encoding: 'utf-8' }).trim()
    jsonResponse(res, { path: output })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handlePyenvVersions(_req: any, res: any) {
  try {
    const output = execSync('pyenv versions', { encoding: 'utf-8' }).trim()
    const versions = output
      .split('\n')
      .map(line => line.replace(/^\*?\s*/, '').replace(/\s*\(set by .*\)$/, '').trim())
      .filter(v => v.length > 0)
    jsonResponse(res, { versions })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handlePipxList(_req: any, res: any) {
  try {
    const output = execSync('pipx list --short', { encoding: 'utf-8' }).trim()
    const packages = output ? output.split('\n').map(line => line.trim()).filter(l => l.length > 0) : []
    jsonResponse(res, { packages })
  } catch (e: any) {
    jsonResponse(res, { error: e.message }, 500)
  }
}

export async function handleModules(req: any, res: any) {
  if (req.method === 'GET') {
    try {
      const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json'))
      const modules = files.map(f => JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf-8')))
      jsonResponse(res, modules)
    } catch (e: any) {
      jsonResponse(res, { error: e.message }, 500)
    }
    return
  }

  const id = req.url?.split('/')[1]?.replace(/\?.*/, '')
  if (id && req.method === 'PUT') {
    try {
      const body = await readBody(req)
      const data = JSON.parse(body)
      const filePath = path.join(dataDir, `${id}.json`)
      if (!fs.existsSync(filePath)) {
        jsonResponse(res, { error: 'Module not found' }, 404)
        return
      }
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
      jsonResponse(res, { success: true })
    } catch (e: any) {
      jsonResponse(res, { error: e.message }, 400)
    }
    return
  }

  jsonResponse(res, { error: 'Method not allowed' }, 405)
}
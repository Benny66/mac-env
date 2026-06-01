import type { ModuleConfig } from '../types'

const API = {
  modules: '/api/modules',
  zprofile: '/api/zprofile',
  hosts: '/api/hosts',
  goVersion: '/api/go/version',
  goEnv: '/api/go/env',
  brewInstalled: '/api/brew/installed',
  brewPackages: '/api/brew/packages',
  gitConfig: '/api/git-config',
  npmGlobal: '/api/npm/global',
  shell: '/api/shell',
  sshKeys: '/api/ssh/keys',
  xcode: '/api/xcode',
  pythonVersion: '/api/python/version',
  pythonWhich: '/api/python/which',
  pyenvVersions: '/api/pyenv/versions',
  pipxList: '/api/pipx/list',
  moduleById: (id: string) => `/api/modules/${id}`,
} as const

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options)
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

export async function getModules(): Promise<ModuleConfig[]> {
  return fetchJson<ModuleConfig[]>(API.modules)
}

export async function saveModule(id: string, data: ModuleConfig): Promise<void> {
  await fetchJson(API.moduleById(id), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export async function getZprofile(): Promise<Record<string, string[]>> {
  return fetchJson<Record<string, string[]>>(API.zprofile)
}

export async function getHosts(): Promise<{ content: string[] }> {
  return fetchJson<{ content: string[] }>(API.hosts)
}

export async function getGoVersion(): Promise<{ version: string }> {
  return fetchJson<{ version: string }>(API.goVersion)
}

export async function getGoEnv(): Promise<Record<string, string>> {
  return fetchJson<Record<string, string>>(API.goEnv)
}

export async function setGoEnv(changes: Record<string, string>): Promise<Record<string, string>> {
  return fetchJson<Record<string, string>>(API.goEnv, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  })
}

export async function getBrewInstalled(): Promise<{ path: string }> {
  return fetchJson<{ path: string }>(API.brewInstalled)
}

export async function getBrewPackages(): Promise<{ packages: string[] }> {
  return fetchJson<{ packages: string[] }>(API.brewPackages)
}

export async function getGitConfig(): Promise<{ userName: string; userEmail: string; editor: string }> {
  return fetchJson<{ userName: string; userEmail: string; editor: string }>(API.gitConfig)
}

export async function getNpmGlobal(): Promise<{ packages: string[] }> {
  return fetchJson<{ packages: string[] }>(API.npmGlobal)
}

export async function getShell(): Promise<{ shell: string }> {
  return fetchJson<{ shell: string }>(API.shell)
}

export async function getSshKeys(): Promise<{ keys: string[] }> {
  return fetchJson<{ keys: string[] }>(API.sshKeys)
}

export async function getXcode(): Promise<{ version: string; path: string }> {
  return fetchJson<{ version: string; path: string }>(API.xcode)
}

export async function getPythonVersion(): Promise<{ version: string }> {
  return fetchJson<{ version: string }>(API.pythonVersion)
}

export async function getPythonWhich(): Promise<{ path: string }> {
  return fetchJson<{ path: string }>(API.pythonWhich)
}

export async function getPyenvVersions(): Promise<{ versions: string[] }> {
  return fetchJson<{ versions: string[] }>(API.pyenvVersions)
}

export async function getPipxList(): Promise<{ packages: string[] }> {
  return fetchJson<{ packages: string[] }>(API.pipxList)
}
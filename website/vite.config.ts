import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { handleZprofile, handleHosts, handleModules, handleGoVersion, handleGoEnv, handleBrewInstalled, handleBrewPackages, handleGitConfig, handleNpmGlobal, handleShell, handleSshKeys, handleXcode, handlePythonVersion, handlePythonWhich, handlePyenvVersions, handlePipxList } from './server/api'

function apiPlugin() {
  return {
    name: 'api',
    configureServer(server: any) {
      server.middlewares.use('/api/zprofile', handleZprofile)
      server.middlewares.use('/api/hosts', handleHosts)
      server.middlewares.use('/api/go/version', handleGoVersion)
      server.middlewares.use('/api/go/env', handleGoEnv)
      server.middlewares.use('/api/modules', handleModules)
      server.middlewares.use('/api/brew/installed', handleBrewInstalled)
      server.middlewares.use('/api/brew/packages', handleBrewPackages)
      server.middlewares.use('/api/git-config', handleGitConfig)
      server.middlewares.use('/api/npm/global', handleNpmGlobal)
      server.middlewares.use('/api/shell', handleShell)
      server.middlewares.use('/api/ssh/keys', handleSshKeys)
      server.middlewares.use('/api/xcode', handleXcode)
      server.middlewares.use('/api/python/version', handlePythonVersion)
      server.middlewares.use('/api/python/which', handlePythonWhich)
      server.middlewares.use('/api/pyenv/versions', handlePyenvVersions)
      server.middlewares.use('/api/pipx/list', handlePipxList)
    }
  }
}

export default defineConfig({
  plugins: [react(), apiPlugin()],
})
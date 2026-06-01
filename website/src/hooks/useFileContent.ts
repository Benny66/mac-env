import { useState, useEffect } from 'react'
import { getZprofile, getHosts, getGoVersion, getGoEnv, getBrewInstalled, getBrewPackages, getGitConfig, getNpmGlobal, getShell, getSshKeys, getXcode, getPythonVersion, getPythonWhich, getPyenvVersions, getPipxList } from '../api/client'
import type { LiveDataEntry } from '../fields/FieldContext'

export function useFileContent() {
  const [fileContent, setFileContent] = useState<Record<string, string[]> | null>(null)
  const [goVersion, setGoVersion] = useState<string | null>(null)
  const [goEnv, setGoEnv] = useState<Record<string, string> | null>(null)
  const [liveData, setLiveData] = useState<Record<string, LiveDataEntry> | null>(null)

  useEffect(() => {
    Promise.allSettled([getZprofile(), getHosts()]).then(results => {
      const merged: Record<string, string[]> = {}
      if (results[0].status === 'fulfilled') {
        const zp = results[0].value
        if (zp.nvm) merged['zprofile:nvm'] = zp.nvm
        if (zp.goenv) merged['zprofile:goenv'] = zp.goenv
        if (zp.pyenv) merged['zprofile:pyenv'] = zp.pyenv
      }
      if (results[1].status === 'fulfilled') {
        const h = results[1].value
        if (h.content) merged['hosts:content'] = h.content
      }
      setFileContent(merged)
    })

    Promise.allSettled([getGoVersion(), getGoEnv()]).then(results => {
      if (results[0].status === 'fulfilled') {
        setGoVersion(results[0].value.version)
      }
      if (results[1].status === 'fulfilled') {
        setGoEnv(results[1].value)
      }
    })

    Promise.allSettled([
      getBrewInstalled(),
      getBrewPackages(),
      getGitConfig(),
      getNpmGlobal(),
      getShell(),
      getSshKeys(),
      getXcode(),
      getPythonVersion(),
      getPythonWhich(),
      getPyenvVersions(),
      getPipxList(),
    ]).then(results => {
      const data: Record<string, LiveDataEntry> = {}

      if (results[0].status === 'fulfilled') {
        data['brew:installed'] = { value: results[0].value.path, error: false }
      } else {
        data['brew:installed'] = { value: null, error: true }
      }

      if (results[1].status === 'fulfilled') {
        data['brew:packages'] = { value: results[1].value.packages, error: false }
      } else {
        data['brew:packages'] = { value: null, error: true }
      }

      if (results[2].status === 'fulfilled') {
        const gc = results[2].value
        data['git:userName'] = { value: gc.userName, error: false }
        data['git:userEmail'] = { value: gc.userEmail, error: false }
        data['git:editor'] = { value: gc.editor, error: false }
      } else {
        data['git:userName'] = { value: null, error: true }
        data['git:userEmail'] = { value: null, error: true }
        data['git:editor'] = { value: null, error: true }
      }

      if (results[3].status === 'fulfilled') {
        data['npm:global'] = { value: results[3].value.packages, error: false }
      } else {
        data['npm:global'] = { value: null, error: true }
      }

      if (results[4].status === 'fulfilled') {
        data['shell'] = { value: results[4].value.shell, error: false }
      } else {
        data['shell'] = { value: null, error: true }
      }

      if (results[5].status === 'fulfilled') {
        data['ssh:keys'] = { value: results[5].value.keys, error: false }
      } else {
        data['ssh:keys'] = { value: null, error: true }
      }

      if (results[6].status === 'fulfilled') {
        const xc = results[6].value
        data['xcode:version'] = { value: xc.version, error: false }
        data['xcode:path'] = { value: xc.path, error: false }
      } else {
        data['xcode:version'] = { value: null, error: true }
        data['xcode:path'] = { value: null, error: true }
      }

      if (results[7].status === 'fulfilled') {
        data['python:version'] = { value: results[7].value.version, error: false }
      } else {
        data['python:version'] = { value: null, error: true }
      }

      if (results[8].status === 'fulfilled') {
        data['python:which'] = { value: results[8].value.path, error: false }
      } else {
        data['python:which'] = { value: null, error: true }
      }

      if (results[9].status === 'fulfilled') {
        data['pyenv:versions'] = { value: results[9].value.versions, error: false }
      } else {
        data['pyenv:versions'] = { value: null, error: true }
      }

      if (results[10].status === 'fulfilled') {
        data['pipx:list'] = { value: results[10].value.packages, error: false }
      } else {
        data['pipx:list'] = { value: null, error: true }
      }

      setLiveData(data)
    })
  }, [])

  return { fileContent, goVersion, goEnv, liveData }
}

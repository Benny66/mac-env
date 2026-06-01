## ADDED Requirements

### Requirement: Python version is queried in real-time
The system SHALL query the current Python version by executing `python --version` on the server. The `pythonVersion` field in the Python module SHALL use the `live-text` field type.

#### Scenario: Python is installed and accessible
- **WHEN** user views the Python module and `python --version` succeeds
- **THEN** the version string (e.g., `Python 3.12.0`) is displayed with a "实时" badge

#### Scenario: Python command fails
- **WHEN** user views the Python module and `python --version` returns an error
- **THEN** the fallback value from the JSON file is displayed with an "离线" badge

### Requirement: Python executable path is queried in real-time
The system SHALL query the Python executable path by executing `which python` on the server. The `pythonPath` field in the Python module SHALL use the `live-text` field type.

#### Scenario: Python is in PATH
- **WHEN** user views the Python module and `which python` succeeds
- **THEN** the full path to the python executable is displayed

#### Scenario: Python is not in PATH
- **WHEN** user views the Python module and `which python` returns an error
- **THEN** the fallback value is displayed with an "离线" badge

### Requirement: Pyenv versions are queried in real-time
The system SHALL query installed Python versions via pyenv by executing `pyenv versions` on the server. The `pyenvVersions` field SHALL use the `live-list` field type. The `*` marker indicating the current active version SHALL be stripped from the output.

#### Scenario: Pyenv has installed versions
- **WHEN** user views the Python module and `pyenv versions` succeeds
- **THEN** all installed Python versions are displayed as list tags, with the current version distinguishable

#### Scenario: Pyenv command fails
- **WHEN** user views the Python module and `pyenv versions` returns an error
- **THEN** the fallback version list from the JSON file is displayed with an "离线" badge

### Requirement: Pipx packages are queried in real-time
The system SHALL query globally installed pipx packages by executing `pipx list --short` on the server. The `pipxPackages` field SHALL use the `live-list` field type.

#### Scenario: Pipx has installed packages
- **WHEN** user views the Python module and `pipx list --short` succeeds
- **THEN** all installed package names are displayed as list tags

#### Scenario: Pipx command fails
- **WHEN** user views the Python module and `pipx list --short` returns an error
- **THEN** the fallback package list from the JSON file is displayed with an "离线" badge

### Requirement: Pyenv zprofile configuration is displayed
The system SHALL display the pyenv-related configuration lines from `~/.zprofile` using the existing `code` field type with the `zprofile:pyenv` pointer. The `/api/zprofile` endpoint SHALL be extended to extract lines containing `pyenv`.

#### Scenario: Pyenv config exists in zprofile
- **WHEN** user views the Python module
- **THEN** the pyenv-related lines from `~/.zprofile` are displayed in a code block

#### Scenario: No pyenv config in zprofile
- **WHEN** user views the Python module and `~/.zprofile` contains no pyenv lines
- **THEN** an empty code block is displayed

### Requirement: Python module includes common commands
The Python module SHALL include a `commands` field with commonly used commands for pyenv, pipx, and Python.

#### Scenario: User views commands
- **WHEN** user views the Python module
- **THEN** expandable command entries for pyenv, pipx, and Python are displayed

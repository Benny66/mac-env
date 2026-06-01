## ADDED Requirements

### Requirement: Live-text field displays real-time system text
The system SHALL support a `live-text` field type that displays text values queried in real-time from the local system. When the real-time query succeeds, the live value SHALL be displayed with a visual indicator distinguishing it from static text fields. When the query fails, the field SHALL display the fallback value from the module JSON file with an error indicator.

#### Scenario: Real-time query succeeds
- **WHEN** a module contains a `live-text` field and the corresponding API endpoint returns data successfully
- **THEN** the live text value is displayed with a "实时" badge

#### Scenario: Real-time query fails (tool not installed)
- **WHEN** a module contains a `live-text` field and the corresponding API endpoint returns an error
- **THEN** the fallback value from the module JSON file is displayed with an "离线" badge

### Requirement: Live-list field displays real-time system list
The system SHALL support a `live-list` field type that displays list values queried in real-time from the local system. When the real-time query succeeds, the live list SHALL be displayed with each item as a tag and a visual indicator distinguishing it from static list fields. When the query fails, the field SHALL display the fallback list from the module JSON file with an error indicator.

#### Scenario: Real-time list query succeeds
- **WHEN** a module contains a `live-list` field and the corresponding API endpoint returns a list successfully
- **THEN** each list item is displayed as a tag with a "实时" badge

#### Scenario: Real-time list query fails
- **WHEN** a module contains a `live-list` field and the corresponding API endpoint returns an error
- **THEN** the fallback list from the module JSON file is displayed with an "离线" badge

### Requirement: Homebrew installed status is queried in real-time
The system SHALL query Homebrew installation status by executing `which brew` on the server. The `installed` field in the Homebrew module SHALL use the `live-text` field type, displaying the brew path when installed and the fallback value when not installed.

#### Scenario: Homebrew is installed
- **WHEN** user views the Homebrew module and `which brew` returns a valid path
- **THEN** the brew executable path is displayed in the installed field

#### Scenario: Homebrew is not installed
- **WHEN** user views the Homebrew module and `which brew` returns an error
- **THEN** the fallback value is displayed with an "离线" badge

### Requirement: Homebrew packages list is queried in real-time
The system SHALL query installed Homebrew formulae by executing `brew list --formula` on the server. The `packages` field in the Homebrew module SHALL use the `live-list` field type.

#### Scenario: Brew list succeeds
- **WHEN** user views the Homebrew module and `brew list --formula` succeeds
- **THEN** all installed formula names are displayed as list tags

#### Scenario: Brew command fails
- **WHEN** user views the Homebrew module and `brew list --formula` fails
- **THEN** the fallback package list from the JSON file is displayed

### Requirement: Git configuration is queried in real-time
The system SHALL query global Git configuration by executing `git config --global <key>` for userName, userEmail, and editor. The corresponding fields in the Git module SHALL use the `live-text` field type.

#### Scenario: Git config values exist
- **WHEN** user views the Git module and `git config --global user.name` succeeds
- **THEN** the configured user name is displayed as live text

#### Scenario: Git config value is not set
- **WHEN** user views the Git module and `git config --global user.email` returns empty
- **THEN** an empty value is displayed (no error, as empty config is valid)

### Requirement: Node.js global packages are queried in real-time
The system SHALL query globally installed npm packages by executing `npm list -g --depth=0` on the server. The `globalPackages` field in the Node.js module SHALL use the `live-list` field type.

#### Scenario: npm global packages query succeeds
- **WHEN** user views the Node.js module and `npm list -g --depth=0` succeeds
- **THEN** globally installed package names are displayed as list tags

### Requirement: Current shell is queried in real-time
The system SHALL query the current shell by executing `echo $SHELL` on the server. The `shell` field in the Shell module SHALL use the `live-text` field type.

#### Scenario: Shell query succeeds
- **WHEN** user views the Shell module and `echo $SHELL` succeeds
- **THEN** the shell path (e.g., `/bin/zsh`) is displayed as live text

### Requirement: SSH keys are queried in real-time
The system SHALL query SSH public keys by listing `~/.ssh/*.pub` on the server. The `keys` field in the SSH module SHALL use the `live-list` field type.

#### Scenario: SSH keys exist
- **WHEN** user views the SSH module and `~/.ssh/` contains `.pub` files
- **THEN** the filenames of all public keys are displayed as list tags

#### Scenario: No SSH keys found
- **WHEN** user views the SSH module and no `.pub` files exist in `~/.ssh/`
- **THEN** an empty list is displayed (no error)

### Requirement: Xcode CLI tools version and status are queried in real-time
The system SHALL query Xcode CLI tools version by executing `xcode-select -v` and installation status by executing `xcode-select -p`. The `version` and `installed` fields in the Xcode module SHALL use the `live-text` field type.

#### Scenario: Xcode CLI tools are installed
- **WHEN** user views the Xcode module and `xcode-select -p` succeeds
- **THEN** the installation path is displayed in the installed field

#### Scenario: Xcode CLI tools version available
- **WHEN** user views the Xcode module and `xcode-select -v` succeeds
- **THEN** the version string is displayed in the version field

### Requirement: Real-time data is fetched once on application load
The system SHALL fetch all real-time data via parallel API calls when the application first loads. Each data source SHALL be fetched independently; failure of one SHALL NOT block others from loading. The real-time data SHALL be stored in `FieldContext` and available to all field components.

#### Scenario: Application loads successfully
- **WHEN** the application mounts in the browser
- **THEN** all real-time API endpoints are called in parallel via `Promise.allSettled`, and results are stored in FieldContext

#### Scenario: One API fails
- **WHEN** one of the real-time API endpoints fails (e.g., tool not installed)
- **THEN** other API results are still loaded and displayed, failed fields show fallback values

### Requirement: Real-time field values are read-only in the UI
Live-text and live-list fields SHALL be display-only in the UI. They SHALL NOT provide inline editing controls. Users modify the underlying system state through external tools (brew, git, npm, etc.), then refresh the page to see updated values.

#### Scenario: User views a live-text field
- **WHEN** a live-text field is rendered
- **THEN** the value is displayed as text without an input or edit button

#### Scenario: User views a live-list field
- **WHEN** a live-list field is rendered
- **THEN** the list items are displayed as tags without add/remove controls

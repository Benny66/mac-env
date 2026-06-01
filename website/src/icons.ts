const icons: Record<string, string> = {
  apple: '\u{1F34E}',
  package: '\u{1F4E6}',
  code: '\u{1F4BB}',
  terminal: '\u{1F4BB}',
  'file-text': '\u{1F4C4}',
  'git-branch': '\u{1F4E6}',
  key: '\u{1F511}',
  shield: '\u{1F6E1}',
}

const FALLBACK_ICON = '\u{1F4C1}'

export function getIcon(name: string): string {
  return icons[name] ?? FALLBACK_ICON
}
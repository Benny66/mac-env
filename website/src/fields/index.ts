import { registerField } from './registry'
import { CheckboxField } from './CheckboxField'
import { TextField } from './TextField'
import { TextareaField } from './TextareaField'
import { ListField } from './ListField'
import { CodeField } from './CodeField'
import { CommandsField } from './CommandsField'
import { GoEnvField } from './GoEnvField'
import { LiveTextField } from './LiveTextField'
import { LiveListField } from './LiveListField'

export { FieldRenderer } from './FieldRenderer'
export { FieldProvider } from './FieldContext'
export { registerField, getFieldRenderer } from './registry'

registerField('checkbox', CheckboxField)
registerField('text', TextField)
registerField('textarea', TextareaField)
registerField('list', ListField)
registerField('code', CodeField)
registerField('commands', CommandsField)
registerField('go-env', GoEnvField)
registerField('live-text', LiveTextField)
registerField('live-list', LiveListField)

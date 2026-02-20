import { Descendant } from 'slate'
import { extractTextFromNode } from 'components/common/form/dialog-form/utils/extract-text-from-node'

export const extractTextFromSlate = (value: Descendant[]): string => {
  return value.map(extractTextFromNode).join('\n')
}

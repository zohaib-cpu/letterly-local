import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useToasts } from '@/context/toast-provider'
import { Copy } from 'lucide-react'

export const AccessCodeCell = ({ code }: { code?: string }) => {
  const { addSuccessToast, addErrorToast } = useToasts()

  const truncateCode = (code: string, startLength = 8, endLength = 8) => {
    if (!code || code.length <= startLength + endLength + 3) return code
    return `${code.substring(0, startLength)}...${code.substring(code.length - endLength)}`
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      addSuccessToast('Access code copied to clipboard!')
    } catch (err) {
      addErrorToast('Failed to copy access code')
    }
  }

  if (!code) return <span className="text-gray-400">-</span>

  return (
    <div className="flex items-center gap-2">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <code
              className="text-xs bg-gray-100 px-2 py-1 rounded cursor-help select-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
              tabIndex={0}
              role="button"
              aria-label={`Access code: ${code}`}
            >
              {truncateCode(code)}
            </code>
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-md break-all text-xs">{code}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <Button
        variant="ghost"
        className="h-6 w-6 p-0"
        onClick={() => copyToClipboard(code)}
        aria-label="Copy access code to clipboard"
      >
        <Copy className="h-3 w-3" />
      </Button>
    </div>
  )
}

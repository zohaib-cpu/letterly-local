import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface SliderNavButtonProps {
  direction: 'prev' | 'next'
  onClick: () => void
}

export const SliderNavButton: React.FC<SliderNavButtonProps> = ({ direction, onClick }) => (
  <Button
    variant="ghost"
    onClick={onClick}
    className="h-auto absolute top-1/2 -translate-y-1/2 p-2 rounded-full bg-white shadow-md hover:bg-gray-50"
    style={{ [direction === 'prev' ? 'left' : 'right']: '-48px' }}
  >
    {direction === 'prev' ? (
      <ChevronLeft className="w-5 h-5" />
    ) : (
      <ChevronRight className="w-5 h-5" />
    )}
  </Button>
)

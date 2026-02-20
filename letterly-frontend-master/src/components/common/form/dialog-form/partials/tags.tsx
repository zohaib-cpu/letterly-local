import { Badge } from '@/components/ui/badge'

export interface KnowledgePoint {
  knowledgePointName: string
}

export interface TagsProps {
  title: string
  items: KnowledgePoint[]
}

export default function Tags({ title, items }: TagsProps) {
  if (items.length === 0) return null

  return (
    <div className="space-y-3">
      <p className="text-sm font-bold text-gray-500">{title}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <li key={index}>
            <Badge size="menu" variant="default" className="normal-case">
              {item.knowledgePointName}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  )
}

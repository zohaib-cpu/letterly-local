import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { KnowledgePointsTab } from '@/components/common/student-assignments-dialogs/partials/knowledge-points-tab'
import { SubmissionDto } from '@/services/LetterlyApi'

interface KnowledgePointsSidebarProps {
  data: SubmissionDto
}

export const KnowledgePointsSidebar: React.FC<KnowledgePointsSidebarProps> = ({ data }) => {
  return (
    <Card className="border bg-white shadow-sm h-full rounded-md border-l col-span-12 lg:col-span-4 flex flex-col">
      <CardHeader className="space-y-1.5 p-6 rounded-t-md px-3 py-6 flex flex-row items-center justify-between bg-secondary-950">
        <CardTitle className="tracking-tight text-white text-base font-black">
          Knowledge Points
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 pt-0 px-3 flex-1 flex flex-col">
        <ScrollArea className="h-full pr-2">
          <p className="text-sm py-3 text-gray-500">
            Please find the knowledge points addressed by this assignment.
          </p>
          <div className="space-y-4">
            <KnowledgePointsTab feedbackKnowledgePoints={data?.feedbackKnowledgePoints} />
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

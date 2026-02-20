'use client'

import React, { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useOrganization } from '@/hooks/useOrganization'
import { useGetAllSubmissions } from '@/services/query/useGetAllSubmissions'
import { ViewLoadingTable } from '@/components/common/view-loading/view-loading-table'
import { ViewError } from '@/components/common/view-error/view-error'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import {
  ArrowLeft,
  Search,
  Filter,
  Eye,
  Calendar,
  User,
  FileText,
  MessageSquare,
  Target,
  Hash
} from 'lucide-react'
import { AdminAssignmentOverviewModal } from '@/components/common/admin-assignment-overview-modal'
import { cn } from 'utils/cn'

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Extracts count metrics from submission data for display
 *
 * @param rawSubmission - Raw submission data from API
 * @returns Object containing various count metrics
 */
const extractSubmissionCounts = (rawSubmission: any) => {
  // Debug: Let's see what data structure we're working with
  console.log('📊 Raw submission data:', JSON.stringify(rawSubmission, null, 2))

  const submissionsOverview = rawSubmission.submissionsOverview || {}
  const allSubmissions = submissionsOverview.allSubmissions || []

  // For admin views, we need to access feedback data from the correct structure
  // The current submission's feedback data (if it exists)
  let currentFeedback = null
  let knowledgePointsCount = 0
  let feedbackItemsCount = 0

  // Try different locations for feedback data
  if (rawSubmission.feedback) {
    currentFeedback = rawSubmission.feedback
  } else if (allSubmissions.length > 0) {
    // Find the latest submission with feedback data
    const submissionWithFeedback = allSubmissions
      .filter((sub: any) => sub.feedback)
      .sort(
        (a: any, b: any) => new Date(b.submissionAt).getTime() - new Date(a.submissionAt).getTime()
      )[0]
    if (submissionWithFeedback) {
      currentFeedback = submissionWithFeedback.feedback
    }
  }

  // Try to extract knowledge points count from various possible locations
  if (currentFeedback) {
    knowledgePointsCount =
      currentFeedback.knowledgePointsCount || currentFeedback.knowledgePoints?.length || 0
    feedbackItemsCount =
      currentFeedback.gradesCount ||
      currentFeedback.feedbackItems?.length ||
      currentFeedback.grades?.length ||
      0
  }

  // Also check if feedback data exists at the submission level directly
  if (!knowledgePointsCount && !feedbackItemsCount) {
    // Check for direct feedback arrays
    if (rawSubmission.knowledgePoints?.length) {
      knowledgePointsCount = rawSubmission.knowledgePoints.length
    }
    if (rawSubmission.feedbackItems?.length) {
      feedbackItemsCount = rawSubmission.feedbackItems.length
    }
    if (rawSubmission.grades?.length) {
      feedbackItemsCount = Math.max(feedbackItemsCount, rawSubmission.grades.length)
    }
  }

  // Calculate total feedback items across all submissions
  let totalFeedbackItems = 0
  if (allSubmissions.length > 0) {
    totalFeedbackItems = allSubmissions.reduce((total: number, sub: any) => {
      const subFeedback =
        sub.feedback?.gradesCount ||
        sub.feedback?.feedbackItems?.length ||
        sub.feedback?.grades?.length ||
        0
      return total + subFeedback
    }, 0)
  } else {
    totalFeedbackItems = feedbackItemsCount
  }

  // Extract word count from the latest submission
  let wordCount = rawSubmission.wordCount || 0

  // If no word count at root level, check in submissions array for the latest submission
  if (!wordCount && allSubmissions.length > 0) {
    // Find the latest submission with word count data
    const latestSubmissionWithWordCount = allSubmissions
      .filter((sub: any) => sub.wordCount && sub.wordCount > 0)
      .sort(
        (a: any, b: any) => new Date(b.submissionAt).getTime() - new Date(a.submissionAt).getTime()
      )[0]

    if (latestSubmissionWithWordCount) {
      wordCount = latestSubmissionWithWordCount.wordCount
    }
  }

  // If still no word count, check other possible nested locations
  if (!wordCount) {
    // Check if word count is in the submission content
    if (rawSubmission.submissionContent?.wordCount) {
      wordCount = rawSubmission.submissionContent.wordCount
    }
    // Check if it's in the document or content field
    else if (rawSubmission.document?.wordCount) {
      wordCount = rawSubmission.document.wordCount
    }
    // Check nested submission data
    else if (rawSubmission.submission?.wordCount) {
      wordCount = rawSubmission.submission.wordCount
    }
    // Check if there's a contentWordCount field
    else if (rawSubmission.contentWordCount) {
      wordCount = rawSubmission.contentWordCount
    }
    // Check if word count exists in submission text analysis
    else if (rawSubmission.textAnalysis?.wordCount) {
      wordCount = rawSubmission.textAnalysis.wordCount
    }
  }

  const result = {
    wordCount,
    knowledgePointsCount,
    feedbackItemsCount,
    totalFeedbackItems
  }

  console.log('📊 Extracted counts:', result)
  if (result.wordCount === 0) {
    console.log('⚠️ Word count is 0, checking possible locations:')
    console.log('- rawSubmission.wordCount:', rawSubmission.wordCount)
    console.log(
      '- allSubmissions with wordCount:',
      allSubmissions.filter((sub: any) => sub.wordCount > 0)
    )
    console.log(
      '- rawSubmission.submissionContent?.wordCount:',
      rawSubmission.submissionContent?.wordCount
    )
    console.log('- rawSubmission.document?.wordCount:', rawSubmission.document?.wordCount)
    console.log('- rawSubmission.submission?.wordCount:', rawSubmission.submission?.wordCount)
    console.log('- rawSubmission.contentWordCount:', rawSubmission.contentWordCount)
    console.log('- rawSubmission.textAnalysis?.wordCount:', rawSubmission.textAnalysis?.wordCount)
  }

  return result
}

export function AdminRichContent() {
  const params = useParams<{ organization: string }>()
  const { organization } = useOrganization()
  const [searchTerm, setSearchTerm] = useState('')
  const [submissionTypeFilter, setSubmissionTypeFilter] = useState<string>('all')
  const [highlightsFilter, setHighlightsFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [showNonZeroOnly, setShowNonZeroOnly] = useState<boolean>(false)
  const [showZeroValues, setShowZeroValues] = useState<boolean>(true)

  // Fetch real submission data from API with error boundary
  const {
    data: submissionsData,
    error,
    isError,
    isPending
  } = useGetAllSubmissions([
    organization,
    {
      page: 1,
      take: 100, // Get a reasonable number for this finder page
      search: searchTerm || undefined
    }
  ])

  // Filter data based on search and filters
  const filteredData = useMemo(() => {
    // More defensive data checking
    if (!submissionsData?.rawData?.data) {
      console.log('⚠️ No submissions data available')
      return []
    }

    if (!Array.isArray(submissionsData.rawData.data)) {
      console.log('⚠️ Submissions data is not an array:', submissionsData.rawData.data)
      return []
    }

    return submissionsData.rawData.data.filter((item: any) => {
      const matchesSearch =
        searchTerm === '' ||
        item.assignment?.assignmentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.student?.fullUserName?.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesType =
        submissionTypeFilter === 'all' ||
        item.submissionType?.submissionTypeUsageType?.submissionTypeUsageName
          ?.toUpperCase()
          .includes(submissionTypeFilter.toUpperCase())

      // For highlights filter, we'll assume assignments with rich content have highlights
      // This could be enhanced with actual rich content detection from the API
      const hasRichContent = true // TODO: Add proper rich content detection
      const matchesHighlights =
        highlightsFilter === 'all' ||
        (highlightsFilter === 'with-highlights' && hasRichContent) ||
        (highlightsFilter === 'without-highlights' && !hasRichContent)

      // Map assignment status to closed/open
      const assignmentStatus =
        item.assignment?.assignmentStatus?.assignmentOverallStatusType?.assignmentOverallStatus
      const isClosed = ['COMPLETED', 'PUBLISHED', 'PLAGIARIZED'].includes(assignmentStatus)
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'open' && !isClosed) ||
        (statusFilter === 'closed' && isClosed)

      // Apply feedback/knowledge points filters
      const counts = extractSubmissionCounts(item)
      const hasNonZeroValues = counts.knowledgePointsCount > 0 || counts.feedbackItemsCount > 0
      const matchesValueFilter = !showNonZeroOnly || hasNonZeroValues
      const matchesZeroFilter = showZeroValues || hasNonZeroValues

      return (
        matchesSearch &&
        matchesType &&
        matchesHighlights &&
        matchesStatus &&
        matchesValueFilter &&
        matchesZeroFilter
      )
    })
  }, [
    submissionsData?.rawData?.data,
    searchTerm,
    submissionTypeFilter,
    highlightsFilter,
    statusFilter,
    showNonZeroOnly,
    showZeroValues
  ])

  // Early return if params are missing to prevent crashes
  if (!params.organization) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-2">Invalid Organization</h1>
          <p className="text-gray-600 mb-4">Organization parameter is missing from the URL.</p>
          <Button variant="outlined" onClick={() => (window.location.href = '/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Home
          </Button>
        </div>
      </div>
    )
  }

  // Add debugging logs for admin page
  console.log('🔍 Rich Content Page Debug:', {
    params,
    organization,
    organizationFromParams: params.organization
  })

  // Add debugging for data structure
  console.log('📊 Submissions Data Structure:', {
    submissionsData,
    rawData: submissionsData?.rawData,
    rawDataData: submissionsData?.rawData?.data,
    isArray: Array.isArray(submissionsData?.rawData?.data)
  })

  const getSubmissionTypeColor = (type: string) => {
    if (type?.includes('DRAFT')) return 'blue'
    if (type?.includes('FEEDBACK')) return 'green'
    return 'gray'
  }

  // Add error logging for admin page
  if (isError) {
    console.error('❌ Rich Content Page Error:', error)
  }

  // Loading state
  if (isPending) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Rich Content Assignments</h1>
                <p className="text-sm text-gray-500">
                  Find assignments with rich content for testing admin modal functionality
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6">
          <ViewLoadingTable />
        </div>
      </div>
    )
  }

  // Error state
  if (isError) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href={`/${params.organization}/admin/assignments`}>
                <Button variant="outlined">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Assignments
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Rich Content Assignments</h1>
                <p className="text-sm text-gray-500">
                  Find assignments with rich content for testing admin modal functionality
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6">
          <ViewError error={error} />
        </div>
      </div>
    )
  }

  // Wrap the entire render in try-catch to prevent white screen
  try {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href={`/${params.organization}/admin/assignments`}>
                <Button variant="outlined">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Assignments
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Rich Content Assignments</h1>
                <p className="text-sm text-gray-500">
                  Find assignments with rich content for testing admin modal functionality
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="p-6">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Search & Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search assignments or students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Submission Type Filter */}
                <Select value={submissionTypeFilter} onValueChange={setSubmissionTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Submission Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="feedback">Feedback</SelectItem>
                  </SelectContent>
                </Select>

                {/* Highlights Filter */}
                <Select value={highlightsFilter} onValueChange={setHighlightsFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Rich Content" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Content</SelectItem>
                    <SelectItem value="with-highlights">With Highlights</SelectItem>
                    <SelectItem value="without-highlights">Plain Content</SelectItem>
                  </SelectContent>
                </Select>

                {/* Status Filter */}
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Feedback/Knowledge Points Toggle Filters */}
              <div className="border-t pt-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-sm font-medium text-gray-700">Quick Filters:</span>
                  <Button
                    variant={showNonZeroOnly ? 'default' : 'outlined'}
                    onClick={() => setShowNonZeroOnly(!showNonZeroOnly)}
                    className="flex items-center gap-2 text-sm px-3 py-1"
                  >
                    <Target className="w-4 h-4" />
                    {showNonZeroOnly ? 'Showing Non-Zero Only' : 'Show Non-Zero Only'}
                  </Button>
                  <Button
                    variant={!showZeroValues ? 'default' : 'outlined'}
                    onClick={() => setShowZeroValues(!showZeroValues)}
                    className={cn(
                      'flex items-center gap-2 text-sm px-3 py-1',
                      !showZeroValues && 'bg-red-600 hover:bg-red-700'
                    )}
                  >
                    <MessageSquare className="w-4 h-4" />
                    {!showZeroValues ? 'Hiding Zero Values' : 'Hide Zero Values'}
                  </Button>
                  {(showNonZeroOnly || !showZeroValues) && (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setShowNonZeroOnly(false)
                        setShowZeroValues(true)
                      }}
                      className="text-gray-500 hover:text-gray-700 text-sm px-3 py-1"
                    >
                      Reset Filters
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">
              Found {filteredData.length} assignments with rich content
            </p>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredData.map((item: any) => {
              const assignmentStatus =
                item.assignment?.assignmentStatus?.assignmentOverallStatusType
                  ?.assignmentOverallStatus
              const isClosed = ['COMPLETED', 'PUBLISHED', 'PLAGIARIZED'].includes(assignmentStatus)
              const isPlagiarized = assignmentStatus === 'PLAGIARIZED'
              const isComplete = ['COMPLETED', 'PUBLISHED'].includes(assignmentStatus)
              const submissionTypeName =
                item.submissionType?.submissionTypeUsageType?.submissionTypeUsageName || 'Unknown'
              const submissionDate = new Date(item.submissionAt)
              const counts = extractSubmissionCounts(item)

              return (
                <Card
                  key={`${item.id}-${item.assignment?.id}`}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg line-clamp-2">
                        {item.assignment?.assignmentName || 'Unnamed Assignment'}
                      </CardTitle>
                      <Badge
                        variant={getSubmissionTypeColor(submissionTypeName) as any}
                        className="ml-2 flex-shrink-0"
                      >
                        {submissionTypeName}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    {/* Student Info */}
                    <div className="flex items-center text-sm text-gray-600">
                      <User className="w-4 h-4 mr-2" />
                      {item.student?.fullUserName || 'Unknown Student'} (ID: {item.student?.id})
                    </div>

                    {/* Class Info */}
                    {item.assignment?.classTopic?.class?.className && (
                      <div className="flex items-center text-sm text-gray-600">
                        <FileText className="w-4 h-4 mr-2" />
                        Class: {item.assignment.classTopic.class.className}
                      </div>
                    )}

                    {/* Lesson Info */}
                    {item.assignment?.classTopic?.title && (
                      <div className="flex items-center text-sm text-gray-600">
                        <FileText className="w-4 h-4 mr-2" />
                        Lesson: {item.assignment.classTopic.title}
                      </div>
                    )}

                    {/* Submission Date */}
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      {submissionDate.toLocaleDateString()} {submissionDate.toLocaleTimeString()}
                    </div>

                    {/* Content Info - TODO: Add actual rich content detection */}
                    <div className="flex items-center text-sm text-gray-600">
                      <FileText className="w-4 h-4 mr-2" />
                      Rich content assignment
                      <Badge variant="default" className="ml-2 text-xs">
                        🎨 Rich Content
                      </Badge>
                    </div>

                    {/* Count Metrics */}
                    <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      {/* Word Count */}
                      <div className="flex items-center space-x-2">
                        <div className="p-1 bg-green-100 dark:bg-green-900 rounded">
                          <FileText className="h-3 w-3 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <div className="text-xs font-medium text-gray-900 dark:text-gray-100">
                            {counts.wordCount > 0 ? counts.wordCount : 'N/A'} words
                          </div>
                        </div>
                      </div>

                      {/* Knowledge Points */}
                      <div className="flex items-center space-x-2">
                        <div className="p-1 bg-purple-100 dark:bg-purple-900 rounded">
                          <Target className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <div className="text-xs font-medium text-gray-900 dark:text-gray-100">
                            {counts.knowledgePointsCount} points
                          </div>
                        </div>
                      </div>

                      {/* Feedback Comments */}
                      <div className="flex items-center space-x-2">
                        <div className="p-1 bg-orange-100 dark:bg-orange-900 rounded">
                          <MessageSquare className="h-3 w-3 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div>
                          <div className="text-xs font-medium text-gray-900 dark:text-gray-100">
                            {counts.feedbackItemsCount} comments
                          </div>
                        </div>
                      </div>

                      {/* Total Feedback Comments - Only show for feedback submissions */}
                      {submissionTypeName.includes('FEEDBACK') && (
                        <div className="flex items-center space-x-2">
                          <div className="p-1 bg-orange-100 dark:bg-orange-900 rounded">
                            <Hash className="h-3 w-3 text-orange-600 dark:text-orange-400" />
                          </div>
                          <div>
                            <div className="text-xs font-medium text-gray-900 dark:text-gray-100">
                              {counts.totalFeedbackItems} total comments
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Status Indicators */}
                    <div className="flex gap-2 flex-wrap">
                      <Badge variant={isClosed ? 'secondary' : 'default'}>
                        {isClosed ? '🔒 Closed' : '🔓 Open'}
                      </Badge>
                      <Badge variant={isPlagiarized ? 'destructive' : 'default'}>
                        {isPlagiarized ? '⚠️ Flagged' : '✅ Clean'}
                      </Badge>
                      <Badge variant={isComplete ? 'published' : 'default'}>
                        {isComplete ? '💯 Complete' : '⏳ Pending'}
                      </Badge>
                    </div>

                    {/* Coach Info */}
                    {item.coachFullName && (
                      <div className="flex items-center text-sm text-gray-600">
                        <User className="w-4 h-4 mr-2" />
                        Coach: {item.coachFullName}
                      </div>
                    )}

                    {/* Action Button */}
                    <div className="pt-2 border-t">
                      {item.assignment?.id ? (
                        <AdminAssignmentOverviewModal
                          data={item.assignment}
                          studentId={item.student?.id}
                        >
                          <Button variant="default" className="w-full">
                            <Eye className="w-4 h-4 mr-2" />
                            Open in Modal
                          </Button>
                        </AdminAssignmentOverviewModal>
                      ) : (
                        <Button variant="outlined" className="w-full" disabled>
                          <Eye className="w-4 h-4 mr-2" />
                          Assignment Data Missing
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredData.length === 0 && (
            <Card className="p-8 text-center">
              <MessageSquare className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No rich content found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your filters or check if there are assignments with highlighting data
                in your database.
              </p>
              <Link href={`/${params.organization}/admin/assignments`}>
                <Button variant="outlined">Browse All Assignments</Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    )
  } catch (renderError) {
    // Log the error and provide fallback UI
    console.error('💥 Rich Content Page Render Error:', renderError)

    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-red-600 mb-2">Page Error</h1>
          <p className="text-gray-600 mb-4">
            Something went wrong while loading the rich content assignments page.
          </p>
          <div className="space-y-2">
            <Link href={`/${params.organization}/admin/assignments`}>
              <Button variant="outlined" className="w-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Assignments
              </Button>
            </Link>
            <Button variant="ghost" className="w-full" onClick={() => window.location.reload()}>
              Reload Page
            </Button>
          </div>
          <details className="mt-4 text-left">
            <summary className="cursor-pointer text-sm text-gray-500">Error Details</summary>
            <pre className="mt-2 p-2 bg-gray-100 text-xs rounded text-red-600 overflow-auto">
              {renderError instanceof Error ? renderError.message : String(renderError)}
            </pre>
          </details>
        </div>
      </div>
    )
  }
}

import { OrganizationDto } from '@/services/LetterlyApi'
import { useDialogContext } from '../../../../../../common/form/dialog-form/dialog-provider'

export const OrganizationDetails: React.FC = () => {
  const { dialogData } = useDialogContext<OrganizationDto>()

  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Name of organization</p>
          <p className="text-lg">{dialogData.organizationName}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Short Name</p>
          <p className="text-lg">{dialogData.organizationShortName}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Meeting portal</p>
          <p className="text-lg">{dialogData.meetingPortal}</p>
        </div>
      </div>

      <div>
        <p className="text-gray-600 mb-1">Category</p>
        <p className="text-lg">
          {dialogData.organizationCategory?.organizationCategoryName ?? '-'}
        </p>
      </div>

      <div>
        <p className="text-gray-600 mb-1">Point of Contact</p>
        <p className="text-lg">{dialogData.pointOfContactName}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Point of Contact Email Address</p>
          <p className="text-lg">{dialogData.pointOfContactEmailAddress}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Point of Contact Phone Number</p>
          <p className="text-lg">{dialogData.pointOfContactPhoneNumber}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Logo</p>
          {/* <img
            src={organization.logo.documentUrl || ''}
            alt="Organization logo"
            className="rounded-full w-12 h-12 border border-gray-300"
          /> */}
        </div>
        <div>
          {/* TODO: co z kolor tu ?? */}
          <p className="text-gray-600 mb-1">Color</p>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6" style={{ backgroundColor: dialogData.colors?.body }}></div>
            <span>{dialogData.colors?.body}</span>
          </div>
        </div>
      </div>

      <div>
        <p className="text-gray-600 mb-1">Notes</p>
        <p className="text-lg">{dialogData.notes}</p>
      </div>

      <div>
        <p className="text-gray-600 mb-1">Order</p>
        <p className="text-lg">{dialogData.order}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Students</p>
          <p className="text-lg">{dialogData.studentCount}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Coaches</p>
          <p className="text-lg">{dialogData.coachCount}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Document max file size</p>
          {dialogData.documentMaxFileSize ? (
            <p className="text-lg">{dialogData.documentMaxFileSize / (1000 * 1000)}</p>
          ) : (
            '-'
          )}
        </div>
        <div>
          <p className="text-gray-600 mb-1">Video max file size</p>
          {dialogData.videoMaxFileSize ? (
            <p className="text-lg">{dialogData.videoMaxFileSize / (1000 * 1000)}</p>
          ) : (
            '-'
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Active</p>
          <p className="text-lg">{dialogData.active && 'true'}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Meeting portal</p>
          <p className="text-lg">{dialogData.meetingPortal && 'true'}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-gray-600 mb-1">Template</p>
          <p className="text-lg">{dialogData.isTemplate && 'true'}</p>
        </div>
      </div>
    </div>
  )
}

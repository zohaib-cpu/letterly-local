import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { AdminCoachDto } from '@/services/LetterlyApi'
import { cn } from '@/utils/cn'

export const CoachDetails = () => {
  const { dialogData } = useDialogContext<AdminCoachDto>()

  const {
    firstName,
    middleName,
    lastName,
    dateOfBirth,
    userEducationalBackground,
    userEmail,
    userPhone,
    country,
    stateProvince,
    city,
    postalCode,
    address1
  } = dialogData

  return (
    <div>
      <Accordion
        className="space-y-4 mb-4"
        type="multiple"
        defaultValue={['coach-personal-information']}
      >
        <Card className="p-4">
          <AccordionItem value="coach-personal-information">
            <AccordionTrigger className="py-0 text-base">Personal information</AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">First Name</div>
                  <div className="font-medium">{firstName}</div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">Last Name</div>
                  <div className="font-medium">{lastName}</div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">Middle Name</div>
                  <div className="font-medium">
                    <div className="flex items-center gap-2">{middleName}</div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">Date of Birth</div>
                  <div className="font-medium">{dateOfBirth}</div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">Phone Number</div>
                  <div className="font-medium flex flex-col">
                    <div>{userPhone?.phoneNumber}</div>
                    {/* TODO: handle verification link */}
                    <Button
                      variant="link"
                      className="h-auto p-0 text-sm justify-start"
                      disabled={userPhone?.validated}
                    >
                      {userPhone?.validated ? 'Verified' : 'Send verification link'}
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">Email</div>
                  <div className="font-medium flex flex-col">
                    <div>{userEmail?.email}</div>
                    {/* TODO: handle verification link */}
                    <Button
                      variant="link"
                      className={cn('h-auto p-0 text-sm justify-start', {
                        'no-underline': userEmail.validated
                      })}
                      disabled={userEmail?.validated}
                    >
                      {userEmail?.validated ? 'Verified' : 'Send verification link'}
                    </Button>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Card>
        <Card className="p-4">
          <AccordionItem value="coach-address-information">
            <AccordionTrigger className="py-0 text-base">Address information</AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">Country</div>
                  <div className="font-medium">{country?.countryName}</div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">State Province</div>
                  <div className="font-medium">{stateProvince?.stateName}</div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">City</div>
                  <div className="font-medium">
                    <div className="flex items-center gap-2">{city?.cityName}</div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">Postal Code</div>
                  <div className="font-medium">{postalCode?.postalCode}</div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-gray-500">Address</div>
                  <div className="font-medium flex flex-col">
                    <div>{address1}</div>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Card>
      </Accordion>
      <div className="flex flex-col">
        <p className="text-base">Education Background</p>
        <p className="text-xs mb-4">List your previous schools, beginning with the most recent</p>
      </div>
      <Accordion type="multiple" className="space-y-4 mb-4">
        {userEducationalBackground.map((edu, index) => (
          <Card className="p-4" key={edu.id}>
            <AccordionItem value={`education-${index}`}>
              <AccordionTrigger className="py-0 text-base">Education #{index + 1}</AccordionTrigger>
              <AccordionContent className="pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="text-sm font-medium text-gray-500">School Name</div>
                    <div className="font-medium">{edu?.educationalSchool}</div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="text-sm font-medium text-gray-500">Graduation Year</div>
                    <div className="font-medium">{edu?.graduationYear}</div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Card>
        ))}
      </Accordion>
    </div>
  )
}

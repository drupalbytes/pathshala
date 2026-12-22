import React, { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import AdmissionsBanner from '../components/admissions/AdmissionsBanner'
import AdmissionSteps from '../components/admissions/AdmissionSteps'
import AgeEligibility from '../components/admissions/AgeEligibility'
import RequiredDocuments from '../components/admissions/RequiredDocuments'
import FeeStructure from '../components/admissions/FeeStructure'
import AdmissionEnquiryForm from '../components/admissions/AdmissionEnquiryForm'
import AdmissionsHelpDesk from '../components/admissions/AdmissionsHelpDesk'

export default function AdmissionsPage() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(
        `*[_type == "admissionsPage"][0]{
          bannerTitle,
          bannerSubtitle,
          steps[]{ stepNumber, title, description },
          eligibilityHeading,
          eligibilityRows[]{ classWing, ageBracket },
          documentsHeading,
          requiredDocuments,
          feeHeading,
          feeRows[]{ classWing, admissionFee, tuitionFee, annualCharges },
          formHeading,
          formSubtitle,
          classOptions,
          helpHeading,
          helpTimings,
          helpAddress,
          helpPhone
        }`
      )
      .then((res) => setData(res))
      .catch((err) => console.error('AdmissionsPage fetch error:', err))
  }, [])

  if (!data) return null

  const steps = data.steps || []
  const eligibilityRows = data.eligibilityRows || []
  const requiredDocuments = data.requiredDocuments || []
  const feeRows = data.feeRows || []
  const classOptions = data.classOptions || []

  return (
    <div className="bg-[#F8FAFC]">
      <AdmissionsBanner title={data.bannerTitle} subtitle={data.bannerSubtitle} />

      {steps.length > 0 && <AdmissionSteps steps={steps} />}

      {/* Main 2-Column Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Eligibility, Documents, Fee Structure */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {eligibilityRows.length > 0 && (
              <AgeEligibility
                heading={data.eligibilityHeading}
                rows={eligibilityRows}
              />
            )}

            {requiredDocuments.length > 0 && (
              <RequiredDocuments
                heading={data.documentsHeading}
                documents={requiredDocuments}
              />
            )}

            {feeRows.length > 0 && (
              <FeeStructure heading={data.feeHeading} rows={feeRows} />
            )}
          </div>

          {/* Right Column: Sticky Enquiry Form */}
          <div className="lg:col-span-5">
            <AdmissionEnquiryForm
              heading={data.formHeading}
              subtitle={data.formSubtitle}
              classOptions={classOptions}
            />
          </div>
        </div>
      </section>

      <AdmissionsHelpDesk
        heading={data.helpHeading}
        timings={data.helpTimings}
        address={data.helpAddress}
        phone={data.helpPhone}
      />
    </div>
  )
}
import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9329 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBookingIntake = defineObject({
  apiName: "BookingIntake",
  displayName: "Booking Intake",
  pluralDisplayName: "Booking Intakes",
  description: "A patron booking or admission record for a recreation venue activity session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patronName: str(),
    sessionDate: ts(),
    capacityAllocated: int(),
    paymentConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A per-jurisdiction recreation-venue-safety regulatory assessment record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmergencyEgressScreening = defineObject({
  apiName: "EmergencyEgressScreening",
  displayName: "Emergency Egress Screening",
  pluralDisplayName: "Emergency Egress Screenings",
  description: "A screening record evaluating emergency exit routes and capacity for a venue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exitRouteCount: int(),
    maxOccupancy: int(),
    screeningDate: ts(),
    screeningPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationHold = defineObject({
  apiName: "OperationHold",
  displayName: "Operation Hold",
  pluralDisplayName: "Operation Holds",
  description: "A regulatory hold placed on venue operations pending remediation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    holdReason: str(),
    issuedAt: ts(),
    remediationDeadline: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationResumption = defineObject({
  apiName: "OperationResumption",
  displayName: "Operation Resumption",
  pluralDisplayName: "Operation Resumptions",
  description: "A record finalizing the resumption of venue operations after a hold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resumedAt: ts(),
    verifiedBy: str(),
    allClearancesMet: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVenueProfile = defineObject({
  apiName: "VenueProfile",
  displayName: "Venue Profile",
  pluralDisplayName: "Venue Profiles",
  description: "A registered recreation venue profile under ISIC 9329 classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    venueName: str(),
    isicCode: str(),
    registrationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVenueHasBooking = defineLink({
  apiName: "venueHasBooking",
  one: {
    object: objVenueProfile,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingIntake,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVenueHasAssessment = defineLink({
  apiName: "venueHasAssessment",
  one: {
    object: objVenueProfile,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVenueHasEgressScreening = defineLink({
  apiName: "venueHasEgressScreening",
  one: {
    object: objVenueProfile,
    metadata: {
      apiName: "egressScreenings",
      displayName: "egressScreenings",
      pluralDisplayName: "egressScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmergencyEgressScreening,
    metadata: {
      apiName: "venue",
      displayName: "venue",
      pluralDisplayName: "venue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentTriggeredHold = defineLink({
  apiName: "assessmentTriggeredHold",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "holds",
      displayName: "holds",
      pluralDisplayName: "holds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationHold,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoldResolvedByResumption = defineLink({
  apiName: "holdResolvedByResumption",
  one: {
    object: objOperationHold,
    metadata: {
      apiName: "resumptions",
      displayName: "resumptions",
      pluralDisplayName: "resumptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationResumption,
    metadata: {
      apiName: "hold",
      displayName: "hold",
      pluralDisplayName: "hold",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVenueProfile = defineCreateObjectAction({
  objectType: objVenueProfile,
  apiName: "register-venue-profile",
  displayName: "Register Venue Profile",
  description: "Registers a new recreation venue under ISIC 9329 classification with initial active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    venueName: reqStr(),
    isicCode: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "submit-regulatory-assessment",
  displayName: "Submit Regulatory Assessment",
  description: "Records a new per-jurisdiction safety assessment for a venue with compliance scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentDate: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueOperationHold = defineCreateObjectAction({
  objectType: objOperationHold,
  apiName: "issue-operation-hold",
  displayName: "Issue Operation Hold",
  description: "Places a regulatory hold on venue operations when a compliance deficiency is identified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    holdReason: reqStr(),
    issuedAt: reqTs(),
    remediationDeadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeOperationResumption = defineCreateObjectAction({
  objectType: objOperationResumption,
  apiName: "finalize-operation-resumption",
  displayName: "Finalize Operation Resumption",
  description: "Finalizes the resumption of venue operations after all hold conditions have been remediated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resumedAt: reqTs(),
    verifiedBy: reqStr(),
    allClearancesMet: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEgressScreening = defineCreateObjectAction({
  objectType: objEmergencyEgressScreening,
  apiName: "record-egress-screening",
  displayName: "Record Egress Screening",
  description: "Logs an emergency egress route and capacity screening result for a venue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exitRouteCount: reqInt(),
    maxOccupancy: reqInt(),
    screeningDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

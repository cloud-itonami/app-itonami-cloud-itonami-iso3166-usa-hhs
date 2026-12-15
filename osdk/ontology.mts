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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-hhs under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryAnchor = defineObject({
  apiName: "RegulatoryAnchor",
  displayName: "Regulatory Anchor",
  pluralDisplayName: "Regulatory Anchors",
  description: "A single verified regulatory citation from the HHS compliance catalog, anchored to a specific CFR title, part, or section.",
  primaryKeyPropertyApiName: "anchorId",
  titlePropertyApiName: "anchorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    anchorId: str(),
    cfrTitle: str(),
    cfrPart: str(),
    cfrSection: str(),
    labelDescription: str(),
    officialUrl: str(),
    verifiedAt: ts(),
    domainId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceDomain = defineObject({
  apiName: "ComplianceDomain",
  displayName: "Compliance Domain",
  pluralDisplayName: "Compliance Domains",
  description: "A distinct regulatory domain within HHS that must not be collapsed into a single paperwork story (e.g., HIPAA Privacy/Security, CMS program rules, SUD confidentiality, Uniform Guid",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  implementsInterfaces: interfaceMapping,
  properties: {
    domainId: str(),
    domainName: str(),
    domainDescription: str(),
    anchorCount: int(),
    isDistinct: bool(),
    ooyakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationQuote = defineObject({
  apiName: "CitationQuote",
  displayName: "Citation Quote",
  pluralDisplayName: "Citation Quotes",
  description: "A byte-exact quote of live regulation text extracted from a regulatory anchor for verification purposes.",
  primaryKeyPropertyApiName: "quoteId",
  titlePropertyApiName: "quoteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    quoteId: str(),
    quotedText: str(),
    sourceAnchorId: str(),
    verifiedAt: ts(),
    isByteExact: bool(),
    anchorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAbsenceCheck = defineObject({
  apiName: "AbsenceCheck",
  displayName: "Absence Check",
  pluralDisplayName: "Absence Checks",
  description: "A verified record that a specific regulatory provision does NOT exist in the cited source, preventing false assumptions.",
  primaryKeyPropertyApiName: "absenceId",
  titlePropertyApiName: "absenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    absenceId: str(),
    expectedProvision: str(),
    checkedAt: ts(),
    isConfirmedAbsent: bool(),
    checkedSourceUrl: str(),
    domainId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceOoyake = defineObject({
  apiName: "ComplianceOoyake",
  displayName: "Compliance Organization",
  pluralDisplayName: "Compliance Organizations",
  description: "An organization entity within the HHS compliance navigation blueprint, representing the official agency or a forkable OSS operator.",
  primaryKeyPropertyApiName: "ooyakeId",
  titlePropertyApiName: "ooyakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ooyakeId: str(),
    officialName: str(),
    officialUrl: str(),
    headRole: str(),
    contactPage: str(),
    iso3166Code: str(),
    parentIso3166Code: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceArtifact = defineObject({
  apiName: "ComplianceArtifact",
  displayName: "Compliance Artifact",
  pluralDisplayName: "Compliance Artifacts",
  description: "A navigable artifact within the compliance blueprint, such as a citation catalog, verification script, or governance document.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactPath: str(),
    artifactType: str(),
    license: str(),
    maturity: str(),
    lastModified: ts(),
    domainId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDomainContainsAnchor = defineLink({
  apiName: "domainContainsAnchor",
  one: {
    object: objComplianceDomain,
    metadata: {
      apiName: "anchors",
      displayName: "anchors",
      pluralDisplayName: "anchors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "domain",
      displayName: "domain",
      pluralDisplayName: "domain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "domainId",
});

export const linkAnchorHasQuote = defineLink({
  apiName: "anchorHasQuote",
  one: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "quotes",
      displayName: "quotes",
      pluralDisplayName: "quotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationQuote,
    metadata: {
      apiName: "anchor",
      displayName: "anchor",
      pluralDisplayName: "anchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "anchorId",
});

export const linkDomainHasAbsenceCheck = defineLink({
  apiName: "domainHasAbsenceCheck",
  one: {
    object: objComplianceDomain,
    metadata: {
      apiName: "absenceChecks",
      displayName: "absenceChecks",
      pluralDisplayName: "absenceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAbsenceCheck,
    metadata: {
      apiName: "domain",
      displayName: "domain",
      pluralDisplayName: "domain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "domainId",
});

export const linkOoyakeGovernsDomain = defineLink({
  apiName: "ooyakeGovernsDomain",
  one: {
    object: objComplianceOoyake,
    metadata: {
      apiName: "governedDomains",
      displayName: "governedDomains",
      pluralDisplayName: "governedDomains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceDomain,
    metadata: {
      apiName: "governingOoyake",
      displayName: "governingOoyake",
      pluralDisplayName: "governingOoyake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ooyakeId",
});

export const linkArtifactBelongsToDomain = defineLink({
  apiName: "artifactBelongsToDomain",
  one: {
    object: objComplianceDomain,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceArtifact,
    metadata: {
      apiName: "domain",
      displayName: "domain",
      pluralDisplayName: "domain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "domainId",
});

export const actionVerifyRegulatoryAnchor = defineCreateObjectAction({
  objectType: objRegulatoryAnchor,
  apiName: "verify-regulatory-anchor",
  displayName: "Verify Regulatory Anchor",
  description: "Re-verify a regulatory anchor against the official source, updating the verifiedAt timestamp and isLive status.",
  status: "active",
  parameterConfiguration: {
    anchorId: reqStr(),
    cfrTitle: reqStr(),
    cfrPart: reqStr(),
    cfrSection: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmCitationQuote = defineCreateObjectAction({
  objectType: objCitationQuote,
  apiName: "confirm-citation-quote",
  displayName: "Confirm Citation Quote",
  description: "Confirm that a citation quote matches the official source byte-for-byte, updating isByteExact and verifiedAt.",
  status: "active",
  parameterConfiguration: {
    quoteId: reqStr(),
    quotedText: reqStr(),
    sourceAnchorId: reqStr(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAbsenceCheck = defineCreateObjectAction({
  objectType: objAbsenceCheck,
  apiName: "record-absence-check",
  displayName: "Record Absence Check",
  description: "Record a new verification that a specific regulatory provision does not exist in the cited source.",
  status: "active",
  parameterConfiguration: {
    absenceId: reqStr(),
    expectedProvision: reqStr(),
    checkedAt: reqTs(),
    isConfirmedAbsent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterComplianceDomain = defineCreateObjectAction({
  objectType: objComplianceDomain,
  apiName: "register-compliance-domain",
  displayName: "Register Compliance Domain",
  description: "Register a new distinct compliance domain within the HHS regulatory catalog, ensuring it is not collapsed with adjacent domains.",
  status: "active",
  parameterConfiguration: {
    domainId: reqStr(),
    domainName: reqStr(),
    domainDescription: reqStr(),
    anchorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateOoyakeMetadata = defineCreateObjectAction({
  objectType: objComplianceOoyake,
  apiName: "update-ooyake-metadata",
  displayName: "Update Organization Metadata",
  description: "Update metadata for a compliance organization entity, including official URL, head role, and contact page.",
  status: "active",
  parameterConfiguration: {
    ooyakeId: reqStr(),
    officialName: reqStr(),
    officialUrl: reqStr(),
    headRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

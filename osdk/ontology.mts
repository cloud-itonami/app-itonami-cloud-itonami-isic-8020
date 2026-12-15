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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8020 under ADR-2608130100 and ADR-0093.",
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

export const objMonitoredSystem = defineObject({
  apiName: "MonitoredSystem",
  displayName: "Monitored Security System",
  pluralDisplayName: "Monitored Security Systems",
  description: "An installed electronic security system (alarm panel, CCTV network, or access-control unit) under ongoing monitoring or maintenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    systemType: str(),
    equipmentModel: str(),
    installationDate: ts(),
    monitoringActive: bool(),
    lastMaintenanceDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnicianDispatch = defineObject({
  apiName: "TechnicianDispatch",
  displayName: "Technician Dispatch Record",
  pluralDisplayName: "Technician Dispatch Records",
  description: "A dispatched work order assigning a qualified technician to an installation or maintenance mission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchCode: str(),
    technicianId: str(),
    missionType: str(),
    scheduledStart: ts(),
    completed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentSupplyRecord = defineObject({
  apiName: "EquipmentSupplyRecord",
  displayName: "Equipment Supply Record",
  pluralDisplayName: "Equipment Supply Records",
  description: "A procurement or supply-chain record tracking security hardware ordered or delivered for a project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyOrderCode: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    delivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMonitoringLog = defineObject({
  apiName: "MonitoringLog",
  displayName: "Monitoring Log Entry",
  pluralDisplayName: "Monitoring Log Entrys",
  description: "A single event or reading captured by a monitored security system during its operational lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    sensorZone: str(),
    eventTimestamp: ts(),
    verified: bool(),
    responseDurationSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstallationSchedule = defineObject({
  apiName: "InstallationSchedule",
  displayName: "Installation Schedule",
  pluralDisplayName: "Installation Schedules",
  description: "A planned timeline for deploying and commissioning a security system at a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleCode: str(),
    plannedStartDate: ts(),
    plannedEndDate: ts(),
    roboticsAssisted: bool(),
    phaseCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecurityConcernFlag = defineObject({
  apiName: "SecurityConcernFlag",
  displayName: "Security Concern Flag",
  pluralDisplayName: "Security Concern Flags",
  description: "A flagged concern or anomaly raised during monitoring, installation, or maintenance operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCode: str(),
    severityLevel: int(),
    raisedAt: ts(),
    resolved: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSystemHasMonitoringLog = defineLink({
  apiName: "systemHasMonitoringLog",
  one: {
    object: objMonitoredSystem,
    metadata: {
      apiName: "monitoringLogs",
      displayName: "monitoringLogs",
      pluralDisplayName: "monitoringLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoringLog,
    metadata: {
      apiName: "monitoredSystem",
      displayName: "monitoredSystem",
      pluralDisplayName: "monitoredSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchAssignedToSystem = defineLink({
  apiName: "dispatchAssignedToSystem",
  one: {
    object: objTechnicianDispatch,
    metadata: {
      apiName: "assignedSystems",
      displayName: "assignedSystems",
      pluralDisplayName: "assignedSystems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoredSystem,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleCoversSystem = defineLink({
  apiName: "scheduleCoversSystem",
  one: {
    object: objInstallationSchedule,
    metadata: {
      apiName: "coveredSystems",
      displayName: "coveredSystems",
      pluralDisplayName: "coveredSystems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoredSystem,
    metadata: {
      apiName: "installationSchedules",
      displayName: "installationSchedules",
      pluralDisplayName: "installationSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyRecordForSchedule = defineLink({
  apiName: "supplyRecordForSchedule",
  one: {
    object: objEquipmentSupplyRecord,
    metadata: {
      apiName: "supplyRecords",
      displayName: "supplyRecords",
      pluralDisplayName: "supplyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstallationSchedule,
    metadata: {
      apiName: "installationSchedule",
      displayName: "installationSchedule",
      pluralDisplayName: "installationSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConcernRaisedOnSystem = defineLink({
  apiName: "concernRaisedOnSystem",
  one: {
    object: objSecurityConcernFlag,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoredSystem,
    metadata: {
      apiName: "monitoredSystem",
      displayName: "monitoredSystem",
      pluralDisplayName: "monitoredSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDispatchTechnician = defineCreateObjectAction({
  objectType: objTechnicianDispatch,
  apiName: "dispatch-technician",
  displayName: "Dispatch Technician",
  description: "Create or update a technician dispatch record assigning a technician to an installation or maintenance mission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchCode: reqStr(),
    technicianId: reqStr(),
    missionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSecurityConcern = defineCreateObjectAction({
  objectType: objSecurityConcernFlag,
  apiName: "flag-security-concern",
  displayName: "Flag Security Concern",
  description: "Raise a new security concern flag against a monitored system with severity and notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCode: reqStr(),
    severityLevel: reqInt(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMonitoringEvent = defineCreateObjectAction({
  objectType: objMonitoringLog,
  apiName: "log-monitoring-event",
  displayName: "Log Monitoring Event",
  description: "Record a new monitoring event captured by a security system including zone, timestamp, and verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    sensorZone: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleInstallation = defineCreateObjectAction({
  objectType: objInstallationSchedule,
  apiName: "schedule-installation",
  displayName: "Schedule Installation",
  description: "Create or modify an installation schedule defining phases, dates, and robotics-assist configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleCode: reqStr(),
    plannedStartDate: reqTs(),
    plannedEndDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateEquipmentSupply = defineCreateObjectAction({
  objectType: objEquipmentSupplyRecord,
  apiName: "coordinate-equipment-supply",
  displayName: "Coordinate Equipment Supply",
  description: "Create or update an equipment supply record linking hardware procurement to an installation schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyOrderCode: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

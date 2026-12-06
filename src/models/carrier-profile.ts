import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accidentsSummarySchema, type AccidentsSummary } from "./accidents-summary.js";
import { fuelConsumptionSchema, type FuelConsumption } from "./fuel-consumption.js";
import { growthSchema, type Growth } from "./growth.js";
import { gvwrClassesSchema, type GvwrClasses } from "./gvwr-classes.js";
import { inspectionsSummarySchema, type InspectionsSummary } from "./inspections-summary.js";
import { insuranceSchema, type Insurance } from "./insurance.js";
import { physicalAddressSchema, type PhysicalAddress } from "./physical-address.js";
import { riskSchema, type Risk } from "./risk.js";
import { technologySchema, type Technology } from "./technology.js";

/**
 * Full carrier profile — 68 top-level fields. Every field is requestable by name via the ?fields=
 * projection parameter; unknown names return 400 with an unknown-fields message.
 */
export type CarrierProfile = {
  dotNumber?: string;
  legalName?: string | null;
  dbaName?: string | null;
  mcNumber?: string | null;
  mxNumber?: string | null;
  ffNumber?: string | null;
  dunsNumber?: string | null;
  domain?: string | null;
  alternativeDomain?: string | null;
  /** Carrier record status, e.g. "Active" */
  status?: string | null;
  /** e.g. ["authorized_for_hire"], ["private_property"] */
  carrierType?: string[] | null;
  /** Active authority classes: common, contract, broker */
  authorityTypes?: string[] | null;
  /** e.g. "Interstate", "Intrastate Hazmat" */
  carrierOperation?: string | null;
  authorityBasedCarrierType?: string | null;
  /** e.g. "AUTHORIZED", "NOT AUTHORIZED" */
  operatingAuthorityStatus?: string | null;
  earliestCommonDate?: string | null;
  earliestContractDate?: string | null;
  earliestBrokerDate?: string | null;
  property?: boolean | null;
  passenger?: boolean | null;
  householdGoods?: boolean | null;
  emailAddress?: string | null;
  phone?: string | null;
  cellPhone?: string | null;
  fax?: string | null;
  timezone?: string | null;
  physicalAddress?: PhysicalAddress | null;
  latitude?: number | null;
  longitude?: number | null;
  powerUnits?: number | null;
  drivers?: number | null;
  truckUnits?: number | null;
  dayCabs?: number | null;
  sleeperCabs?: number | null;
  ownedTrucks?: number | null;
  totalTrailers?: number | null;
  busUnits?: number | null;
  avgTruckAgeYears?: number | null;
  growth?: Growth | null;
  /** Predicted fleet by make and model: { MAKE: { MODEL: count } } */
  fleetComposition?: Record<string, number> | null;
  gvwrClasses?: GvwrClasses | null;
  avgGvwrClass?: number | null;
  lightTrucks?: number | null;
  heavyTrucks?: number | null;
  fuelConsumption?: FuelConsumption | null;
  cargo?: string[] | null;
  cargoType?: string[] | null;
  hazmatThreshold?: boolean | null;
  /** Annual mileage from the carrier’s MCS-150 filing */
  mcsMileage?: number | null;
  recentMileage?: number | null;
  distinctStatesServed?: number | null;
  radius90PctMiles?: number | null;
  dateAdded?: string | null;
  companyDescription?: string | null;
  businessType?: string | null;
  services?: string[] | null;
  /** Officer names */
  companyOfficers?: string[] | null;
  estimatedEmployees?: number | null;
  annualRevenue?: number | null;
  foundedYear?: number | null;
  linkedinUrl?: string | null;
  technology?: Technology | null;
  topTruckstopBrand?: string | null;
  /** FMCSA safety rating, e.g. "Satisfactory" */
  safetyRating?: string | null;
  risk?: Risk | null;
  accidentsSummary?: AccidentsSummary | null;
  /** Out-of-service and violation counts live here (nested), not at the top level. */
  inspectionsSummary?: InspectionsSummary | null;
  insurance?: Insurance | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierProfileSchema: Schema<CarrierProfile> = s.object<CarrierProfile>(
  {
    dotNumber: s.optional(s.string()),
    legalName: s.optionalNullable(s.string()),
    dbaName: s.optionalNullable(s.string()),
    mcNumber: s.optionalNullable(s.string()),
    mxNumber: s.optionalNullable(s.string()),
    ffNumber: s.optionalNullable(s.string()),
    dunsNumber: s.optionalNullable(s.string()),
    domain: s.optionalNullable(s.string()),
    alternativeDomain: s.optionalNullable(s.string()),
    status: s.optionalNullable(s.string()),
    carrierType: s.optionalNullable(s.array(s.string())),
    authorityTypes: s.optionalNullable(s.array(s.string())),
    carrierOperation: s.optionalNullable(s.string()),
    authorityBasedCarrierType: s.optionalNullable(s.string()),
    operatingAuthorityStatus: s.optionalNullable(s.string()),
    earliestCommonDate: s.optionalNullable(s.string()),
    earliestContractDate: s.optionalNullable(s.string()),
    earliestBrokerDate: s.optionalNullable(s.string()),
    property: s.optionalNullable(s.boolean()),
    passenger: s.optionalNullable(s.boolean()),
    householdGoods: s.optionalNullable(s.boolean()),
    emailAddress: s.optionalNullable(s.string()),
    phone: s.optionalNullable(s.string()),
    cellPhone: s.optionalNullable(s.string()),
    fax: s.optionalNullable(s.string()),
    timezone: s.optionalNullable(s.string()),
    physicalAddress: s.optionalNullable(s.lazy(() => physicalAddressSchema)),
    latitude: s.optionalNullable(s.float64()),
    longitude: s.optionalNullable(s.float64()),
    powerUnits: s.optionalNullable(s.int()),
    drivers: s.optionalNullable(s.int()),
    truckUnits: s.optionalNullable(s.int()),
    dayCabs: s.optionalNullable(s.int()),
    sleeperCabs: s.optionalNullable(s.int()),
    ownedTrucks: s.optionalNullable(s.int()),
    totalTrailers: s.optionalNullable(s.int()),
    busUnits: s.optionalNullable(s.int()),
    avgTruckAgeYears: s.optionalNullable(s.float64()),
    growth: s.optionalNullable(s.lazy(() => growthSchema)),
    fleetComposition: s.optionalNullable(s.record(s.string(), s.int())),
    gvwrClasses: s.optionalNullable(s.lazy(() => gvwrClassesSchema)),
    avgGvwrClass: s.optionalNullable(s.float64()),
    lightTrucks: s.optionalNullable(s.int()),
    heavyTrucks: s.optionalNullable(s.int()),
    fuelConsumption: s.optionalNullable(s.lazy(() => fuelConsumptionSchema)),
    cargo: s.optionalNullable(s.array(s.string())),
    cargoType: s.optionalNullable(s.array(s.string())),
    hazmatThreshold: s.optionalNullable(s.boolean()),
    mcsMileage: s.optionalNullable(s.float64()),
    recentMileage: s.optionalNullable(s.float64()),
    distinctStatesServed: s.optionalNullable(s.int()),
    radius90PctMiles: s.optionalNullable(s.float64()),
    dateAdded: s.optionalNullable(s.string()),
    companyDescription: s.optionalNullable(s.string()),
    businessType: s.optionalNullable(s.string()),
    services: s.optionalNullable(s.array(s.string())),
    companyOfficers: s.optionalNullable(s.array(s.string())),
    estimatedEmployees: s.optionalNullable(s.int()),
    annualRevenue: s.optionalNullable(s.float64()),
    foundedYear: s.optionalNullable(s.int()),
    linkedinUrl: s.optionalNullable(s.string()),
    technology: s.optionalNullable(s.lazy(() => technologySchema)),
    topTruckstopBrand: s.optionalNullable(s.string()),
    safetyRating: s.optionalNullable(s.string()),
    risk: s.optionalNullable(s.lazy(() => riskSchema)),
    accidentsSummary: s.optionalNullable(s.lazy(() => accidentsSummarySchema)),
    inspectionsSummary: s.optionalNullable(s.lazy(() => inspectionsSummarySchema)),
    insurance: s.optionalNullable(s.lazy(() => insuranceSchema)),
    _keysMap: {
      dotNumber: "dot_number",
      legalName: "legal_name",
      dbaName: "dba_name",
      mcNumber: "mc_number",
      mxNumber: "mx_number",
      ffNumber: "ff_number",
      dunsNumber: "duns_number",
      alternativeDomain: "alternative_domain",
      carrierType: "carrier_type",
      authorityTypes: "authority_types",
      carrierOperation: "carrier_operation",
      authorityBasedCarrierType: "authority_based_carrier_type",
      operatingAuthorityStatus: "operating_authority_status",
      earliestCommonDate: "earliest_common_date",
      earliestContractDate: "earliest_contract_date",
      earliestBrokerDate: "earliest_broker_date",
      householdGoods: "household_goods",
      emailAddress: "email_address",
      cellPhone: "cell_phone",
      physicalAddress: "physical_address",
      powerUnits: "power_units",
      truckUnits: "truck_units",
      dayCabs: "day_cabs",
      sleeperCabs: "sleeper_cabs",
      ownedTrucks: "owned_trucks",
      totalTrailers: "total_trailers",
      busUnits: "bus_units",
      avgTruckAgeYears: "avg_truck_age_years",
      fleetComposition: "fleet_composition",
      gvwrClasses: "gvwr_classes",
      avgGvwrClass: "avg_gvwr_class",
      lightTrucks: "light_trucks",
      heavyTrucks: "heavy_trucks",
      fuelConsumption: "fuel_consumption",
      cargoType: "cargo_type",
      hazmatThreshold: "hazmat_threshold",
      mcsMileage: "mcs_mileage",
      recentMileage: "recent_mileage",
      distinctStatesServed: "distinct_states_served",
      radius90PctMiles: "radius_90pct_miles",
      dateAdded: "date_added",
      companyDescription: "company_description",
      businessType: "business_type",
      companyOfficers: "company_officers",
      estimatedEmployees: "estimated_employees",
      annualRevenue: "annual_revenue",
      foundedYear: "founded_year",
      linkedinUrl: "linkedin_url",
      topTruckstopBrand: "top_truckstop_brand",
      safetyRating: "safety_rating",
      accidentsSummary: "accidents_summary",
      inspectionsSummary: "inspections_summary",
    },
  },
  { additionalProperties: s.json() },
);

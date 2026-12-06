/**
 * The simulation. Everything outside this folder uses it through this file alone. It has
 * three operations: create a game from a country and a seed, advance one quarter given the
 * player's decisions, and preview a set of decisions without changing the game. Looking
 * further ahead for danger (`risksAhead`) is a preview too: it changes and draws nothing.
 * `saveGame` and `loadSave` turn a game into plain data and back. They store nothing: where
 * a save is kept is the business of whoever calls them.
 */
/**
 * The tuning values, read-only. The interface reads figures from the game itself; the tests
 * read these to check the docs that restate them.
 */
export { balance } from './balance';
export {
  COUNTRY_FORMAT_VERSION,
  CountryFileError,
  loadCountry,
  neighbourName,
  regionName,
  type Country,
  type Crossing,
  type Deposit,
  type Decoration,
  type Neighbour,
  type Point,
  type Region,
  type River,
  type Sea,
  type Settlement,
  type Site,
} from './country';
export {
  approvalStatus,
  describeUnrest,
  nationalApproval,
  type ApprovalEffects,
  type ApprovalStatus,
  type RegionUnrest,
} from './approval';
export {
  armyLoyaltyStatus,
  armyStageAt,
  nationalLoyalty,
  type ArmyLoyaltyEffects,
  type ArmyLoyaltyStatus,
  type RegionArmyLoyalty,
} from './army';
export { revenueOf, type Budget } from './budget';
export { missedPaymentMeans } from './bailout';
export {
  austerityStatus,
  borrowingBarred,
  budgetBounds,
  buildingBarred,
  withinAusterity,
  type Austerity,
  type AusterityStatus,
  type BudgetBounds,
} from './austerity';
export {
  pendingDilemma,
  type AnsweredDilemma,
  type DilemmaOptionView,
  type DilemmaView,
  type PendingDilemma,
} from './dilemmas';
export {
  creditRules,
  creditStatus,
  bondRateSpan,
  loanRateSpan,
  ratedAtLeast,
  ratingRank,
  type Credit,
  type CreditStatus,
  type CreditStep,
} from './credit';
export {
  bondOffers,
  bondsClosedBecause,
  bondsOpenTo,
  debtName,
  debtStatus,
  formatRate,
  loanOffers,
  maturityOf,
  maturityOfTaking,
  paysAtMaturity,
  type Borrowing,
  type Debt,
  type DebtStatus,
  type LoanOffer,
  type LoanTerms,
  type StartingLoan,
} from './debt';
export { electionStatus, type ElectionStatus } from './election';
export { damageTo, describeEvent, type ActiveEvent } from './events';
export {
  foodStatus,
  monthsOfFood,
  type FoodStatus,
  type Harvest,
  type RegionHarvest,
} from './food';
export { dateOfQuarter, quarterNumber, seasonOf } from './calendar';
export { drawAt } from './rng';
export { type VitalSigns } from './history';
export { type ReportEntry } from './report';
export {
  chainOf,
  chains,
  chainsThrough,
  oreEarnings,
  type Chain,
  type ChainLink,
  type OreEarnings,
} from './chains';
export { percentOff } from './arithmetic';
export { oreTonnesOf, powerGain, technologiesNeeded } from './sites';
export { weatherHold, type WeatherHold, type WeatherHoldLine } from './weatherHold';
export {
  leftIn,
  onSite,
  onSurvey,
  onTechnology,
  planFault,
  projectStartFault,
  siteOf,
  siteEffects,
  siteStatus,
  startFault,
  type Project,
  type ProjectPlan,
  type ProjectTarget,
  type SiteStatus,
} from './projects';
export {
  researchFault,
  researchStatuses,
  technologyGains,
  type ChainGain,
  type RegionGain,
  type SiteGain,
  type SiteUnlock,
  type TechnologyGains,
  type TechnologyStatus,
} from './research';
export {
  capacityOfTonnes,
  depositFind,
  depositIn,
  surveyedRegions,
  surveyFindings,
  surveyTerms,
  type SurveyTerms,
} from './deposits';
export { surveyStatus, surveyStatuses, type SurveyStatus } from './surveys';
export {
  knownTechnologies,
  technologyName,
  technologyTerms,
  type TechnologyTerms,
} from './technology';
export { regionPower, type RegionPower } from './power';
export {
  livingStandards,
  prosperityStatus,
  serviceLevels,
  type LivingStandard,
  type ProsperityScores,
  type ProsperityStatus,
  type ServiceLevel,
} from './prosperity';
export { settlementLook, settlementLooks, type SettlementLook } from './settlements';
export { expectationsIn, nextTier, tierAt, tierFrom, tierStatus, type TierStatus } from './tiers';
export { termRecords, type TermRecord } from './terms';
export { victoryStatus, type DebtTest, type VictoryStatus } from './victory';
export { borderRegions, neighbourBorder, type BorderEdge } from './borders';
export {
  borderIncidentStatuses,
  borderIncidentTerms,
  quartersLeftWords,
  type BorderIncident,
  type CrossingClosure,
  type IncidentCost,
  type IncidentStatus,
} from './borderIncidents';
export { coupAfterPlottingQuarters, coupStatus, type Coup, type CoupStatus } from './coup';
export {
  deterrenceStatus,
  intentionIn,
  type DeterrenceStatus,
  type NeighbourOutlook,
  type NeighbourStatus,
} from './deterrence';
export {
  bestStanding,
  factionsNoticeablePermille,
  moodAt,
  type FactionEffects,
  type FactionLevels,
  type FactionMix,
  type FactionStanding,
  type FactionStandings,
} from './factions';
export {
  factionsStatus,
  regionFactions,
  type FactionOutlook,
  type FactionsStatus,
  type FactionStatus,
  type RegionFactions,
} from './factionStatus';
export { riskHorizonQuarters, risksAhead, type Risk } from './risks';
export { incidentTaxCost } from './threatRisks';
export { SAVE_FORMAT_VERSION, type SaveMigration } from './migrations';
export { loadSave, saveGame, type RestoredGame, type SavedGame } from './save';
export { SaveError } from './saveChecks';
export { siteTerms, type SiteTerms } from './sites';
export { DECAYING_SHARE, isInUseState, UPKEEP_ORDER_RULE } from './upkeep';
export {
  bondMaturities,
  siteSchedule,
  termCalendar,
  type Maturity,
  type SiteSchedule,
  type TermCalendar,
  type TermQuarter,
} from './timeline';
export {
  belowSafeAfterExport,
  costOf,
  EXPORT_MARGIN_PERMILLE,
  exportTerms,
  forecastSpan,
  formatPrice,
  importTerms,
  ORDER_STEP_TONNES,
  plannedExport,
  plannedImport,
  priceStatus,
  type ExportTerms,
  type ImportTerms,
  type PriceStatus,
  type TradeOrder,
  type WorldPrices,
} from './trade';
export { portTonnesOf, tradeCapacity, type TradeCapacity, type TradeLink } from './tradeLinks';
export { tradeRoutes, type Carriage, type RouteCarriage, type TradeRoute } from './tradeRoutes';
export {
  shockName,
  type PriceShock,
  type PriceShockDefinition,
  type ShockStatus,
} from './priceShocks';
export { contains } from './geometry';
export { advanceQuarter, budgetLimits, previewQuarter } from './game';
export { createGame } from './newGame';
export {
  type Decisions,
  type ElectionResult,
  type GameState,
  type Outcome,
  type Preview,
  type RegionShortfall,
  type RegionState,
  type ReliefDelivery,
  type TradePreview,
  type TurnReport,
  type TurnResult,
  type UpkeepPreview,
} from './state';
export {
  formatCount,
  formatIndex,
  formatSignedIndex,
  formatMoney,
  formatPercent,
  formatPoints,
  formatQuarters,
  formatSignedPoints,
  formatTonnes,
  listed,
  quartersWord,
} from './text';
export {
  DOLLARS_PER_MONEY,
  exactly,
  MONEY_PER_MILLION,
  type Contribution,
  type Figure,
  type GameDate,
  type Money,
  type Quarter,
  type Range,
} from './types';
export {
  ARMY_STAGE_NAMES,
  ARMY_STAGES,
  CHAIN_ROLES,
  CIVIL_FACTIONS,
  CREDIT_RATING_NAMES,
  CREDIT_RATINGS,
  DEBT_KIND_NAMES,
  DEBT_KINDS,
  DEBT_SCHEDULES,
  DEMANDS,
  DILEMMA_TYPES,
  FACTION_LEVER_NAMES,
  FACTION_LEVERS,
  FACTION_MOOD_NAMES,
  FACTION_MOODS,
  FACTION_NAMES,
  FACTIONS,
  FOOD_STAGE_NAMES,
  FOOD_STAGES,
  GOOD_NAMES,
  GOODS,
  BORDER_INCIDENT_NAME,
  INTENTION_NAMES,
  INTENTIONS,
  ORDERED_GOODS,
  LASTING_SERVICE_NAMES,
  LIKELIHOOD_NAMES,
  LIKELIHOODS,
  LOYALTY_DRIVER_NAMES,
  LOYALTY_DRIVERS,
  MAP_FRAME,
  PROSPERITY_PART_NAMES,
  PROSPERITY_PARTS,
  REPORT_KINDS,
  SERIOUSNESS_LEVELS,
  SERIOUSNESS_NAMES,
  SITE_CHAIN_ROLES,
  SITE_POWER_ROLES,
  SITE_STATE_NAMES,
  SITE_TYPE_NAMES,
  SPENDING_AREA_NAMES,
  SPENDING_AREAS,
  SURVEY_STATE_NAMES,
  SURVEY_STATES,
  TECHNOLOGIES,
  TECHNOLOGY_DEFINITIONS,
  TECHNOLOGY_STATE_NAMES,
  TIER_NAMES,
  TIERS,
  UNREST_KINDS,
  UNREST_NAMES,
  WEATHER_HELD_BY,
  type ApprovalDriver,
  type ArmyStage,
  type ChainRole,
  type CivilFaction,
  type CreditRating,
  type DebtKind,
  type DebtSchedule,
  type DecorationKind,
  type Faction,
  type FactionLever,
  type FactionMood,
  type DilemmaType,
  type EventType,
  type FoodStage,
  type Good,
  type Intention,
  type LabelSide,
  type LastingService,
  type Likelihood,
  type LoyaltyDriver,
  type PowerRole,
  type ProjectStatus,
  type ProjectTargetKind,
  type ProsperityPart,
  type ReportKind,
  type RiskKind,
  type Seriousness,
  type SettlementSize,
  type SiteForm,
  type SiteState,
  type SiteType,
  type SpendingArea,
  type SurveyState,
  type Technology,
  type TechnologyState,
  type Terrain,
  type Tier,
  type TradeDirection,
  type Unrest,
} from './vocabulary';

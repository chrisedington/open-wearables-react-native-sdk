export type OpenWearablesModuleEvents = {
  onLog: (params: LogEventPayload) => void;
  onAuthError: (params: AuthErrorEventPayload) => void;
};

export type LogEventPayload = {
  message: string;
};

export type AuthErrorEventPayload = {
  statusCode: number;
  message: string;
};

export enum OWLogLevel {
  None = 0,
  Always = 1,
  Debug = 2,
}

export enum HealthDataType {
  // Activity & Mobility
  Steps = "steps",
  DistanceWalkingRunning = "distanceWalkingRunning",
  DistanceCycling = "distanceCycling",
  FlightsClimbed = "flightsClimbed",
  WalkingSpeed = "walkingSpeed",
  WalkingStepLength = "walkingStepLength",
  WalkingAsymmetryPercentage = "walkingAsymmetryPercentage",
  WalkingDoubleSupportPercentage = "walkingDoubleSupportPercentage",
  SixMinuteWalkTestDistance = "sixMinuteWalkTestDistance",
  ActiveEnergy = "activeEnergy",
  BasalEnergy = "basalEnergy",
  AppleStandTime = "appleStandTime",
  AppleExerciseTime = "appleExerciseTime",
  AppleMoveTime = "appleMoveTime",
  PhysicalEffort = "physicalEffort",

  // Heart & Cardiovascular
  HeartRate = "heartRate",
  RestingHeartRate = "restingHeartRate",
  HeartRateVariabilitySDNN = "heartRateVariabilitySDNN",
  HeartRateRecoveryOneMinute = "heartRateRecoveryOneMinute",
  WalkingHeartRateAverage = "walkingHeartRateAverage",
  Vo2Max = "vo2Max",
  OxygenSaturation = "oxygenSaturation",
  RespiratoryRate = "respiratoryRate",

  // Body Measurements
  BodyMass = "bodyMass",
  Height = "height",
  Bmi = "bmi",
  BodyFatPercentage = "bodyFatPercentage",
  LeanBodyMass = "leanBodyMass",
  WaistCircumference = "waistCircumference",
  BodyTemperature = "bodyTemperature",
  AppleSleepingWristTemperature = "appleSleepingWristTemperature",

  // Blood & Metabolic
  BloodGlucose = "bloodGlucose",
  InsulinDelivery = "insulinDelivery",
  BloodPressureSystolic = "bloodPressureSystolic",
  BloodPressureDiastolic = "bloodPressureDiastolic",
  BloodPressure = "bloodPressure",
  BloodAlcoholContent = "bloodAlcoholContent",
  PeripheralPerfusionIndex = "peripheralPerfusionIndex",
  ForcedVitalCapacity = "forcedVitalCapacity",
  ForcedExpiratoryVolume1 = "forcedExpiratoryVolume1",
  PeakExpiratoryFlowRate = "peakExpiratoryFlowRate",
  BasalBodyTemperature = "basalBodyTemperature",
  AppleSleepingBreathingDisturbances = "appleSleepingBreathingDisturbances",

  // Behavioral & Environmental
  NumberOfTimesFallen = "numberOfTimesFallen",
  InhalerUsage = "inhalerUsage",
  NumberOfAlcoholicBeverages = "numberOfAlcoholicBeverages",
  ElectrodermalActivity = "electrodermalActivity",
  UvExposure = "uvExposure",
  PushCount = "pushCount",
  AtrialFibrillationBurden = "atrialFibrillationBurden",
  UnderwaterDepth = "underwaterDepth",
  WaterTemperature = "waterTemperature",

  // Sleep & Mindfulness
  Sleep = "sleep",
  MindfulSession = "mindfulSession",

  // Reproductive Health
  MenstrualFlow = "menstrualFlow",
  CervicalMucusQuality = "cervicalMucusQuality",
  OvulationTestResult = "ovulationTestResult",
  SexualActivity = "sexualActivity",

  // Nutrition
  DietaryEnergyConsumed = "dietaryEnergyConsumed",
  DietaryCarbohydrates = "dietaryCarbohydrates",
  DietaryProtein = "dietaryProtein",
  DietaryFatTotal = "dietaryFatTotal",
  DietaryWater = "dietaryWater",

  // Workout
  Workout = "workout",
  DistanceSwimming = "distanceSwimming",
  DistanceDownhillSnowSports = "distanceDownhillSnowSports",
  DistancePaddleSports = "distancePaddleSports",
  DistanceRowing = "distanceRowing",
  DistanceSkatingSports = "distanceSkatingSports",
  DistanceWheelchair = "distanceWheelchair",
  DistanceCrossCountrySkiing = "distanceCrossCountrySkiing",
  AppleWalkingSteadiness = "appleWalkingSteadiness",
  StairDescentSpeed = "stairDescentSpeed",
  StairAscentSpeed = "stairAscentSpeed",
  RunningPower = "runningPower",
  RunningSpeed = "runningSpeed",
  RunningVerticalOscillation = "runningVerticalOscillation",
  RunningGroundContactTime = "runningGroundContactTime",
  RunningStrideLength = "runningStrideLength",
  SwimmingStrokeCount = "swimmingStrokeCount",
  CyclingCadence = "cyclingCadence",
  CyclingFunctionalThresholdPower = "cyclingFunctionalThresholdPower",
  CyclingPower = "cyclingPower",
  CyclingSpeed = "cyclingSpeed",
  CrossCountrySkiingSpeed = "crossCountrySkiingSpeed",
  PaddleSportsSpeed = "paddleSportsSpeed",
  RowingSpeed = "rowingSpeed",
  NikeFuel = "nikeFuel",
  EnvironmentalAudioExposure = "environmentalAudioExposure",
  HeadphoneAudioExposure = "headphoneAudioExposure",
  EnvironmentalSoundReduction = "environmentalSoundReduction",
  TimeInDaylight = "timeInDaylight",
  WorkoutEffortScore = "workoutEffortScore",
  EstimatedWorkoutEffortScore = "estimatedWorkoutEffortScore",

  // Aliases
  RestingEnergy = "restingEnergy",
  BloodOxygen = "bloodOxygen",
}

export type HealthDataProvider = {
  id: string;
  displayName: string;
  isAvailable: boolean;
};

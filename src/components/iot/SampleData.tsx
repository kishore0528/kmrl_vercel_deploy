/**
 * Sample IoT Data Structure for KMRL TIPS IoT Insights & Alerts Module
 * 
 * This file contains mock data structures that match the expected real-time IoT data feeds
 * from various train systems. In production, this data would come from:
 * - CBTC (Communication Based Train Control) system
 * - TCMS (Train Control and Monitoring System) 
 * - Vibration monitoring sensors
 * - Energy monitoring systems
 * - AFC (Automatic Fare Collection) passenger counting
 * - Event logging and alert systems
 */

// CBTC System Data (Real-time train positioning and movement)
export const cbtcSampleData = [
  {
    train_id: "T014",
    timestamp: "2024-09-16T20:55:00Z",
    line: "Line1",
    node_id: "N124",
    km_position: 12.4,
    speed_kmph: 65,
    movement_authority: "PROCEED",
    door_status: "CLOSED",
    comm_health: 95
  },
  {
    train_id: "T007", 
    timestamp: "2024-09-16T20:55:00Z",
    line: "Line1",
    node_id: "N081",
    km_position: 8.1,
    speed_kmph: 72,
    movement_authority: "PROCEED",
    door_status: "CLOSED",
    comm_health: 98
  },
  {
    train_id: "T021",
    timestamp: "2024-09-16T20:54:30Z", 
    line: "Line2",
    node_id: "N157",
    km_position: 15.7,
    speed_kmph: 0,
    movement_authority: "STOP",
    door_status: "OPEN",
    comm_health: 87
  }
];

// TCMS Data (Train subsystem monitoring)
export const tcmsSampleData = [
  {
    train_id: "T014",
    timestamp: "2024-09-16T20:55:00Z",
    motor_temp_C: 78,
    inverter_faults: ["INV_TEMP_HIGH", "INV_COMM_WARN"],
    brake_pad_mm: 8.5,
    door_status: "CLOSED",
    hvac_temp_C: 24
  },
  {
    train_id: "T007",
    timestamp: "2024-09-16T20:55:00Z", 
    motor_temp_C: 72,
    inverter_faults: [],
    brake_pad_mm: 9.2,
    door_status: "CLOSED",
    hvac_temp_C: 23
  },
  {
    train_id: "T021",
    timestamp: "2024-09-16T20:54:30Z",
    motor_temp_C: 45,
    inverter_faults: [],
    brake_pad_mm: 7.8,
    door_status: "OPEN", 
    hvac_temp_C: 25
  }
];

// Vibration Monitoring Data
export const vibrationSampleData = [
  {
    train_id: "T014",
    timestamp: "2024-09-16T20:55:00Z",
    vibration_rms_g: 0.12,
    frequency_hz: 47.2,
    axis: "vertical",
    sensor_location: "bogie_1_front"
  },
  {
    train_id: "T007", 
    timestamp: "2024-09-16T20:55:00Z",
    vibration_rms_g: 0.08,
    frequency_hz: 42.1,
    axis: "vertical", 
    sensor_location: "bogie_1_front"
  },
  {
    train_id: "T021",
    timestamp: "2024-09-16T20:54:30Z",
    vibration_rms_g: 0.05,
    frequency_hz: 38.9,
    axis: "vertical",
    sensor_location: "bogie_1_front" 
  }
];

// Energy Monitoring Data
export const energySampleData = [
  {
    train_id: "T014",
    timestamp: "2024-09-16T20:55:00Z",
    main_draw_kW: 285,
    regen_kW: 45,
    efficiency_percent: 87,
    power_factor: 0.92
  },
  {
    train_id: "T007",
    timestamp: "2024-09-16T20:55:00Z", 
    main_draw_kW: 320,
    regen_kW: 62,
    efficiency_percent: 91,
    power_factor: 0.95
  },
  {
    train_id: "T021",
    timestamp: "2024-09-16T20:54:30Z",
    main_draw_kW: 12,
    regen_kW: 0,
    efficiency_percent: 95,
    power_factor: 0.98
  }
];

// AFC Passenger Counting Data
export const afcSampleData = [
  {
    train_id: "T014",
    timestamp: "2024-09-16T20:55:00Z",
    onboard_count: 156,
    boarded: 12,
    alighted: 8,
    station_id: "ST_ALUVA",
    car_1_count: 52,
    car_2_count: 54,
    car_3_count: 50
  },
  {
    train_id: "T007",
    timestamp: "2024-09-16T20:55:00Z",
    onboard_count: 178,
    boarded: 15,
    alighted: 6, 
    station_id: "ST_COMPANYPADY",
    car_1_count: 61,
    car_2_count: 59,
    car_3_count: 58
  },
  {
    train_id: "T021", 
    timestamp: "2024-09-16T20:54:30Z",
    onboard_count: 89,
    boarded: 23,
    alighted: 18,
    station_id: "ST_AMBATTUKAVU",
    car_1_count: 28,
    car_2_count: 32,
    car_3_count: 29
  }
];

// Event and Alert Data
export const eventSampleData = [
  {
    event_id: "EVT_001",
    train_id: "T014", 
    timestamp: "2024-09-16T20:31:12Z",
    type: "vibration_threshold_exceeded",
    severity: "critical",
    details: "Vibration RMS exceeded threshold: 0.12g (limit: 0.10g). Bogie 1 front sensor.",
    snapshot_hash: "sha256:abc123def456...",
    data_confidence: 94,
    correlated_events: ["EVT_002"],
    auto_actions_taken: ["reduce_speed", "alert_control_center"]
  },
  {
    event_id: "EVT_002",
    train_id: "T014",
    timestamp: "2024-09-16T20:31:00Z", 
    type: "motor_temperature_elevated",
    severity: "warning",
    details: "Motor temperature reached warning threshold: 78°C (warning: 75°C, critical: 85°C).",
    snapshot_hash: "sha256:def456ghi789...",
    data_confidence: 89,
    correlated_events: ["EVT_001"],
    auto_actions_taken: ["increase_cooling"]
  },
  {
    event_id: "EVT_003",
    train_id: "T021",
    timestamp: "2024-09-16T20:28:45Z",
    type: "brake_pad_wear_warning", 
    severity: "warning",
    details: "Brake pad thickness below warning threshold: 7.8mm (warning: 8.0mm, critical: 6.0mm).",
    snapshot_hash: "sha256:ghi789jkl012...",
    data_confidence: 96,
    correlated_events: [],
    auto_actions_taken: ["schedule_maintenance"]
  },
  {
    event_id: "EVT_004",
    train_id: "T007",
    timestamp: "2024-09-16T20:15:23Z",
    type: "door_cycle_milestone",
    severity: "info", 
    details: "Door cycle count reached milestone: 15,240 cycles (milestone: 15,000). Preventive maintenance recommended.",
    snapshot_hash: "sha256:jkl012mno345...",
    data_confidence: 99,
    correlated_events: [],
    auto_actions_taken: ["log_milestone"]
  }
];

// Train Master Mapping (for canonical train IDs)
export const trainMasterMapping = {
  "T014": {
    canonical_id: "KMRL_3CAR_014",
    fleet_number: "014",
    manufacturer: "CRRC",
    commissioning_date: "2023-02-15",
    last_major_overhaul: "2024-06-01",
    certification_expiry: "2025-02-15"
  },
  "T007": {
    canonical_id: "KMRL_3CAR_007", 
    fleet_number: "007",
    manufacturer: "CRRC",
    commissioning_date: "2023-01-20",
    last_major_overhaul: "2024-07-15",
    certification_expiry: "2025-01-20"
  },
  "T021": {
    canonical_id: "KMRL_3CAR_021",
    fleet_number: "021", 
    manufacturer: "CRRC",
    commissioning_date: "2023-03-10",
    last_major_overhaul: "2024-05-20",
    certification_expiry: "2025-03-10"
  }
};

// Threshold Configuration (for threshold picker)
export const thresholdConfig = {
  vibration_rms_g: {
    warning: 0.08,
    critical: 0.10,
    unit: "g",
    sensor_type: "accelerometer"
  },
  motor_temp_C: {
    warning: 75,
    critical: 85, 
    unit: "°C",
    sensor_type: "thermocouple"
  },
  brake_pad_mm: {
    warning: 8.0,
    critical: 6.0,
    unit: "mm", 
    sensor_type: "ultrasonic"
  },
  door_cycle_count: {
    warning: 10000,
    critical: 15000,
    unit: "cycles",
    sensor_type: "encoder"
  }
};

// API Topic Names (for integration handoff)
export const apiTopics = {
  cbtc: "kmrl/cbtc/trains",
  tcms: "kmrl/tcms/telemetry", 
  vibration: "kmrl/sensors/vibration",
  energy: "kmrl/energy/draw",
  afc: "kmrl/afc/passenger_counts", 
  events: "kmrl/events/alerts"
};

// Expected update frequencies
export const updateFrequencies = {
  cbtc: "1Hz",
  tcms: "0.5Hz", 
  vibration: "10Hz", 
  energy: "1Hz",
  afc: "On event",
  events: "On event"
};

// Spline 3D Model Configuration
export const splineConfig = {
  embed_url: "https://my.spline.design/kmrl3cartraincopy-1234567890abcdef",
  fallback_gif: "/assets/train_3d_fallback.gif",
  fallback_poster: "/assets/train_3d_poster.jpg",
  hotspot_mapping: {
    bogie_1: "hotspot_bogie1",
    bogie_2: "hotspot_bogie2", 
    doors: "hotspot_doors",
    hvac: "hotspot_hvac"
  }
};
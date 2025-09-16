# IoT Insights & Alerts Module - Development Handoff

## Overview
The IoT Insights & Alerts module provides real-time monitoring and predictive analytics for KMRL's 25 three-car train sets. This document contains implementation details, API specifications, and acceptance criteria for development teams.

## API Integration Requirements

### Expected MQTT/WebSocket Topics
```
kmrl/cbtc/trains          - Real-time train positioning and movement data
kmrl/tcms/telemetry       - Train subsystem monitoring data  
kmrl/sensors/vibration    - Vibration sensor data from all trains
kmrl/energy/draw          - Energy consumption and regeneration data
kmrl/afc/passenger_counts - Passenger boarding/alighting counts
kmrl/events/alerts        - System alerts and events
```

### Data Update Frequencies
- **CBTC**: 1Hz (every second)
- **TCMS**: 0.5Hz (every 2 seconds)  
- **Vibration**: 10Hz (10 times per second, downsampled for display)
- **Energy**: 1Hz (every second)
- **AFC**: On event (boarding/alighting events)
- **Events**: On event (alerts and anomalies)

### Sample Data Payloads

#### CBTC Train Data
```json
{
  "train_id": "T014",
  "timestamp": "2024-09-16T20:55:00Z",
  "line": "Line1", 
  "node_id": "N124",
  "km_position": 12.4,
  "speed_kmph": 65,
  "movement_authority": "PROCEED",
  "door_status": "CLOSED",
  "comm_health": 95
}
```

#### TCMS Telemetry Data
```json
{
  "train_id": "T014",
  "timestamp": "2024-09-16T20:55:00Z",
  "motor_temp_C": 78,
  "inverter_faults": ["INV_TEMP_HIGH"],
  "brake_pad_mm": 8.5,
  "door_status": "CLOSED", 
  "hvac_temp_C": 24
}
```

#### Vibration Sensor Data
```json
{
  "train_id": "T014",
  "timestamp": "2024-09-16T20:55:00Z", 
  "vibration_rms_g": 0.12,
  "frequency_hz": 47.2,
  "axis": "vertical",
  "sensor_location": "bogie_1_front"
}
```

#### Energy Monitoring Data  
```json
{
  "train_id": "T014",
  "timestamp": "2024-09-16T20:55:00Z",
  "main_draw_kW": 285,
  "regen_kW": 45,
  "efficiency_percent": 87,
  "power_factor": 0.92
}
```

#### AFC Passenger Data
```json
{
  "train_id": "T014", 
  "timestamp": "2024-09-16T20:55:00Z",
  "onboard_count": 156,
  "boarded": 12,
  "alighted": 8,
  "station_id": "ST_ALUVA",
  "car_1_count": 52,
  "car_2_count": 54,
  "car_3_count": 50
}
```

#### Event/Alert Data
```json
{
  "event_id": "EVT_001",
  "train_id": "T014",
  "timestamp": "2024-09-16T20:31:12Z", 
  "type": "vibration_threshold_exceeded",
  "severity": "critical",
  "details": "Vibration RMS exceeded threshold: 0.12g (limit: 0.10g)",
  "snapshot_hash": "sha256:abc123def456...",
  "data_confidence": 94,
  "correlated_events": ["EVT_002"]
}
```

## 3D Digital Twin Integration

### Spline Configuration
- **Primary Embed URL**: `https://my.spline.design/kmrl3cartraincopy-1234567890abcdef`
- **Fallback GIF**: `/assets/train_3d_fallback.gif`
- **Fallback Poster**: `/assets/train_3d_poster.jpg`

### Hotspot Mapping
```json
{
  "bogie_1": "hotspot_bogie1",
  "bogie_2": "hotspot_bogie2", 
  "doors": "hotspot_doors",
  "hvac": "hotspot_hvac"
}
```

### 3D Model Requirements
- Interactive hotspots for major train subsystems
- Real-time status color coding (green/amber/red)
- Click handlers to scroll right panel to relevant sensor data
- Fallback handling for connection failures

## Train Master Canonical ID Mapping

```json
{
  "T014": {
    "canonical_id": "KMRL_3CAR_014",
    "fleet_number": "014", 
    "manufacturer": "CRRC",
    "commissioning_date": "2023-02-15",
    "certification_expiry": "2025-02-15"
  }
}
```

## Alert Threshold Configuration

### Default Thresholds
```json
{
  "vibration_rms_g": { "warning": 0.08, "critical": 0.10 },
  "motor_temp_C": { "warning": 75, "critical": 85 },
  "brake_pad_mm": { "warning": 8.0, "critical": 6.0 },
  "door_cycle_count": { "warning": 10000, "critical": 15000 }
}
```

## Components Architecture

### Core Components
- `IoTInsightsAlerts.tsx` - Main landing page with 3-column layout
- `TrainIoTDrilldownModal.tsx` - Detailed train analysis overlay
- `IoTTrainTile.tsx` - Individual train summary cards
- `SparklineChart.tsx` - Mini time-series visualizations  
- `GaugeWidget.tsx` - Circular progress indicators
- `AlertRow.tsx` - Alert list items with severity indicators
- `HeatmapRow.tsx` - Station passenger load visualization

### Utility Components
- `SampleData.tsx` - Mock data structures and API examples
- `HandoffREADME.md` - This integration guide

## User Role Permissions

### Admin (Full Access)
- View all trains and data sources
- Modify alert thresholds  
- Execute all suggested actions
- Access audit logs and compliance reports

### Depot Manager (Restricted Access)
- View assigned depot trains only
- Execute maintenance-related actions
- Cannot modify thresholds
- Read-only access to system settings

### Station Controller (Read-Only)
- View current status only
- No action execution capabilities
- Limited to operational monitoring
- Cannot access sensitive maintenance data

## State Management Requirements

### Real-time Data Handling
- WebSocket connections for live telemetry feeds
- Automatic reconnection on connection loss  
- Data buffering for offline resilience
- Timestamp validation and stale data detection

### Playback Timeline
- Historical data replay functionality
- Variable playback speed (0.5x to 5x)
- Scrubber control for manual timeline navigation
- Synchronized multi-sensor data visualization

## Acceptance Criteria

### Critical User Flows
1. **Train Tile Opens Drilldown**
   - ✅ Clicking any train tile opens the IoT drilldown modal
   - ✅ Modal displays correct train-specific data
   - ✅ 3D viewer loads with proper hotspots
   - ✅ All telemetry charts render with real data

2. **Playback Scrub Works**  
   - ✅ Timeline scrubber updates all charts synchronously
   - ✅ Play/pause controls function correctly
   - ✅ Speed adjustment affects playback rate
   - ✅ Historical data loads within 2 seconds

3. **Alert Click Opens Related Event**
   - ✅ Clicking "View" on alert opens drilldown to specific event
   - ✅ Right panel auto-scrolls to related event entry
   - ✅ Event details expand to show evidence thumbnails
   - ✅ Correlation links navigate to related alerts

4. **Role Variants Show/Hide Correctly**
   - ✅ Admin sees all controls and actions
   - ✅ Depot Manager has restricted train visibility
   - ✅ Station Controller sees read-only interface
   - ✅ Threshold editing locked for non-admin users

5. **Fallback Embed Displays**
   - ✅ When Spline fails to load, fallback GIF appears
   - ✅ "Open in Spline" button opens external viewer
   - ✅ Hotspots overlay still functional on fallback
   - ✅ No console errors during fallback mode

### Performance Requirements
- Initial page load: < 3 seconds
- Real-time data update latency: < 500ms
- Modal open animation: < 300ms
- Chart rendering: < 1 second
- Memory usage: < 100MB after 1 hour operation

### Data Quality Requirements  
- Handle missing sensor data gracefully
- Display confidence levels for all metrics
- Alert on data staleness (>3 minutes)
- Validate data integrity with checksums

## Security Considerations

### Data Privacy
- No PII collection or storage in IoT telemetry
- Train operational data classified as sensitive
- Audit trail for all threshold modifications
- Session timeout for inactive users

### API Security
- MQTT over TLS for all data feeds
- JWT tokens for API authentication  
- Rate limiting on threshold update endpoints
- IP whitelisting for production deployments

## Deployment Notes

### Environment Variables
```bash
MQTT_BROKER_URL=mqtts://iot.kmrl.in:8883
SPLINE_EMBED_URL=https://my.spline.design/kmrl3cartraincopy-...
API_BASE_URL=https://api.kmrl.in/tips
JWT_SECRET=your-jwt-secret-here
```

### Asset Requirements
- Train 3D fallback GIF (< 2MB)
- Station icons and logos
- Sound files for critical alerts (optional)
- Offline data cache storage (IndexedDB)

## Monitoring & Alerts

### System Health Metrics
- WebSocket connection uptime
- Data ingestion rate per topic
- Alert response times
- User session analytics

### Operational Alerts  
- Data feed interruption > 30 seconds
- Critical train alerts requiring immediate action
- System resource usage > 80%
- Failed authentication attempts

---

**Document Version**: 1.0  
**Last Updated**: September 16, 2024  
**Contact**: KMRL IT Development Team
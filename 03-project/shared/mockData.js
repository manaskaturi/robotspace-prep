export const legatoCells = [
    {
    id: "LEG-01",
    station: "Packing Line A",
    status: "warning",
    temperature: 82,
    vibration: 18,
    faultCount: 3
   },
   {
    id: "LEG-02",
    station: "Assembly Line A",
    status: "critical",
    temperature: 96,
    vibration: 28,
    faultCount: 7
},
{
    id: "LEG-03",
    station: "Inspection Line C",
    status: "normal",
    temperature: 68,
    vibration: 10,
    faultCount: 0
}
];
export const scootFleet = [
    {
    id : "SCOOT-01",
    battery:74 ,
    mission: "Material Transfer",
    status: "active",
    blocked: false

    },
    {
    id : "SCOOT-02",
    battery: 17,
    mission: "Replenishment",
    status: "delayed",
    blocked: true
    },
    {
    id : "SCOOT-03",
    battery:49 ,
    mission: "Idle",
    status: "Idle",
    blocked: false
    }
];
export const gateways = [
    {
    id: "Gw-01",
    online: true,
    lastSyncMinutesAgo: 2,
    connectedMachines: 12 

    },
    {
    id: "Gw-02",
    online: false,
    lastSyncMinutesAgo: 26,
    connectedMachines: 8 
    }
]
export const factoryMetrics =  {
    outputToday: 1240,
    downtimeMinutes: 67,
    efficiency:78,
    qualityScore:92,
    activeAlerts:5

}
console.log(factoryMetrics.efficiency);
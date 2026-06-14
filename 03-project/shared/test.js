import {
  generateLegatoCells,
  generateScootFleet,
  generateGateways,
  getLegatoSeverity,
  getScootSeverity,
  getGatewaySeverity,
  enrichLegatoCells,
  enrichScootFleet,
  enrichGateways,
  generateFactoryMetrics,
  generateDashboardData
} from "./generator.js";

const rawLegatoCells = generateLegatoCells();
const rawScootFleet = generateScootFleet();
const rawGateways = generateGateways();

console.log("RAW LEGATO CELLS");
console.log(rawLegatoCells);

console.log("RAW SCOOT FLEET");
console.log(rawScootFleet);

console.log("RAW GATEWAYS");
console.log(rawGateways);

console.log("FIRST LEGATO SEVERITY");
console.log(getLegatoSeverity(rawLegatoCells[0]));

console.log("FIRST SCOOT SEVERITY");
console.log(getScootSeverity(rawScootFleet[0]));

console.log("FIRST GATEWAY SEVERITY");
console.log(getGatewaySeverity(rawGateways[0]));

const enrichedLegatoCells = enrichLegatoCells(rawLegatoCells);
const enrichedScootFleet = enrichScootFleet(rawScootFleet);
const enrichedGateways = enrichGateways(rawGateways);

console.log("ENRICHED LEGATO CELLS");
console.log(enrichedLegatoCells);

console.log("ENRICHED SCOOT FLEET");
console.log(enrichedScootFleet);

console.log("ENRICHED GATEWAYS");
console.log(enrichedGateways);

const factoryMetrics = generateFactoryMetrics(
  enrichedLegatoCells,
  enrichedScootFleet,
  enrichedGateways
);

console.log("FACTORY METRICS");
console.log(factoryMetrics);

const dashboardData = generateDashboardData();

console.log("FULL DASHBOARD DATA");
console.log(JSON.stringify(dashboardData, null, 2));
import { legatoAssets, scootAssets, gatewayAssets } from "./assets.js";

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomBool(trueChance = 0.5) {
  return Math.random() < trueChance;
}

export function generateLegatoCells() {
  const cells = [];

  for (let i = 0; i < legatoAssets.length; i++) {
    cells.push({
      id: legatoAssets[i].id,
      station: legatoAssets[i].station,
      temperature: randomInt(60, 100),
      vibration: randomInt(8, 30),
      faultCount: randomInt(0, 8)
    });
  }

  return cells;
}

export function generateScootFleet() {
  let fleet = [];

  for (let i = 0; i < scootAssets.length; i++) {
    let battery = randomInt(10, 100);
    let status = "active";

    if (battery < 20) {
      status = "delayed";
    }

    if (scootAssets[i].mission === "Idle") {
      status = "idle";
    }

    let blocked = randomBool(0.25);

    fleet.push({
      id: scootAssets[i].id,
      mission: scootAssets[i].mission,
      battery: battery,
      status: status,
      blocked: blocked
    });
  }

  return fleet;
}

export function generateGateways() {
  let items = [];

  for (let i = 0; i < gatewayAssets.length; i++) {
    let online = randomBool(0.85);
    let lastSyncMinutesAgo = randomInt(1, 30);

    items.push({
      id: gatewayAssets[i].id,
      zone: gatewayAssets[i].zone,
      connectedMachines: gatewayAssets[i].connectedMachines,
      online: online,
      lastSyncMinutesAgo: lastSyncMinutesAgo
    });
  }

  return items;
}

export function getLegatoSeverity(cell) {
  if (
    cell.temperature >= 90 ||
    cell.vibration >= 22 ||
    cell.faultCount >= 4
  ) {
    return "critical";
  }

  if (
    cell.temperature >= 76 ||
    cell.vibration >= 16 ||
    cell.faultCount >= 1
  ) {
    return "warning";
  }

  return "normal";
}

export function getScootSeverity(robot) {
  if (robot.battery < 20 || robot.blocked === true) {
    return "critical";
  }

  if (robot.battery < 40 || robot.status === "delayed") {
    return "warning";
  }

  return "normal";
}

export function getGatewaySeverity(gateway) {
  if (gateway.online === false) {
    return "critical";
  }

  if (gateway.lastSyncMinutesAgo > 5) {
    return "warning";
  }

  return "normal";
}

export function enrichLegatoCells(cells) {
  let enriched = [];

  for (let i = 0; i < cells.length; i++) {
    enriched.push({
      ...cells[i],
      severity: getLegatoSeverity(cells[i])
    });
  }

  return enriched;
}

export function enrichScootFleet(fleet) {
  let enriched = [];

  for (let i = 0; i < fleet.length; i++) {
    enriched.push({
      ...fleet[i],
      severity: getScootSeverity(fleet[i])
    });
  }

  return enriched;
}

export function enrichGateways(items) {
  let enriched = [];

  for (let i = 0; i < items.length; i++) {
    enriched.push({
      ...items[i],
      severity: getGatewaySeverity(items[i])
    });
  }

  return enriched;
}

export function generateFactoryMetrics(legatoCells, scootFleet, gateways) {
  let activeAlerts = 0;

  for (let i = 0; i < legatoCells.length; i++) {
    if (
      legatoCells[i].temperature > 75 ||
      legatoCells[i].vibration > 15 ||
      legatoCells[i].faultCount > 0
    ) {
      activeAlerts++;
    }
  }

  for (let i = 0; i < scootFleet.length; i++) {
    if (scootFleet[i].battery < 40 || scootFleet[i].blocked) {
      activeAlerts++;
    }
  }

  for (let i = 0; i < gateways.length; i++) {
    if (!gateways[i].online || gateways[i].lastSyncMinutesAgo > 5) {
      activeAlerts++;
    }
  }

  return {
    outputToday: randomInt(900, 1500),
    downtimeMinutes: randomInt(20, 120),
    efficiency: randomInt(70, 95),
    qualityScore: randomInt(85, 99),
    activeAlerts: activeAlerts
  };
}

export function generateDashboardData() {
  const rawLegatoCells = generateLegatoCells();
  const rawScootFleet = generateScootFleet();
  const rawGateways = generateGateways();

  const legatoCells = enrichLegatoCells(rawLegatoCells);
  const scootFleet = enrichScootFleet(rawScootFleet);
  const gateways = enrichGateways(rawGateways);

  const factoryMetrics = generateFactoryMetrics(
    legatoCells,
    scootFleet,
    gateways
  );

  return {
    legatoCells: legatoCells,
    scootFleet: scootFleet,
    gateways: gateways,
    factoryMetrics: factoryMetrics
  };
}
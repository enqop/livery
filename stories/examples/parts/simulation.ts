/** A queue, some workers and a bad deploy. One call to `tick` is one second. */

export const LIMIT = 600;
const WORKER_SPEED = 40;

export interface Entry {
  second: number;
  title: string;
  tone?: "signal" | "success" | "warning" | "destructive";
}

export interface Plant {
  second: number;
  queue: number;
  history: number[];
  /** Seconds each worker has been running. The bad version makes them stop after 17. */
  workers: number[];
  /** Seconds until each restarted worker is ready. */
  starting: number[];
  leaking: boolean;
  paused: boolean;
  calm: number;
  outcome?: "fixed" | "lost";
  log: Entry[];
}

export type Action = "restart" | "pause" | "resume" | "rollback";

export const initial: Plant = {
  second: 0,
  queue: 180,
  history: [140, 150, 145, 160, 170, 180],
  workers: [5, 9, 13, 11],
  starting: [],
  leaking: true,
  paused: false,
  calm: 0,
  log: [{ second: 0, title: "Deploy 8f2c1a finished" }],
};

export function rates(plant: Plant) {
  return { arriving: plant.paused ? 55 : 110, leaving: plant.workers.length * WORKER_SPEED };
}

export function tick(plant: Plant): Plant {
  if (plant.outcome) return plant;
  const second = plant.second + 1;
  const log = [...plant.log];
  const add = (title: string, tone?: Entry["tone"]) => log.unshift({ second, title, tone });

  let workers = plant.workers.map((age) => age + 1);
  const alive = workers.length;
  if (plant.leaking) workers = workers.filter((age) => age < 18);
  if (workers.length < alive) add(`Worker ran out of memory. ${workers.length} left`, "destructive");

  const starting = plant.starting.map((left) => left - 1);
  const ready = starting.filter((left) => left <= 0).length;
  workers.push(...Array.from({ length: ready }, () => 0));

  const { arriving, leaving } = rates({ ...plant, workers });
  const queue = Math.max(0, plant.queue + arriving - leaving);
  if (queue >= LIMIT && plant.queue < LIMIT) add("Customers start to notice", "warning");

  const calm = !plant.leaking && queue < 200 ? plant.calm + 1 : 0;
  const outcome = calm >= 3 && !plant.paused ? "fixed" : queue >= 1500 ? "lost" : undefined;
  if (outcome === "fixed") add("The queue is empty and stays that way", "success");
  if (outcome === "lost") add("The queue is full. New orders are refused", "destructive");

  return {
    ...plant,
    second,
    queue,
    workers,
    starting: starting.filter((left) => left > 0),
    calm,
    outcome,
    log,
    history: [...plant.history, queue].slice(-40),
  };
}

export function act(plant: Plant, action: Action): Plant {
  const note = (title: string): Entry[] => [{ second: plant.second, title, tone: "signal" }, ...plant.log];
  switch (action) {
    case "restart": {
      const missing = 4 - plant.workers.length - plant.starting.length;
      if (missing <= 0) return plant;
      return {
        ...plant,
        starting: [...plant.starting, ...Array.from({ length: missing }, () => 2)],
        log: note(`You restart ${missing} ${missing === 1 ? "worker" : "workers"}`),
      };
    }
    case "pause":
      return { ...plant, paused: true, log: note("You pause the imports. Half the work stops coming in") };
    case "resume":
      return { ...plant, paused: false, log: note("You let the imports run again") };
    case "rollback":
      return {
        ...plant,
        leaking: false,
        workers: [],
        starting: [3, 3, 4, 4],
        log: note("You roll back. All workers restart with the old version"),
      };
  }
}

import { FastifyInstance, FastifyPluginCallback } from 'fastify';

export const uptimeRoutes: FastifyPluginCallback<any> = (
  app: FastifyInstance,
) => {
  const startTimestamp = (app as any).startTime || Date.now();
  app.get('/uptime-check', (req, res) => {
    return res.send({
      action: 'check-uptime',
      status: 'UP',
      uptime: calculateUpTime(startTimestamp),
    });
  });
};

/**
 * Calculates the difference between NOW and a given Timestamp,
 * and returns the value as formatted string
 *
 * @param {number} startTimestamps
 * @returns
 */
const calculateUpTime = (startTimestamp: number): string => {
  const now = Date.now();
  const diffMs = +(now - startTimestamp);

  const seconds = Math.floor(diffMs / 1000) % 60;
  const minutes = Math.floor(diffMs / 1000 / 60) % 60;
  const hours = Math.floor(diffMs / (1000 * 60 * 60)) % 24;
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  const uptimeStr = `${days}d ${hours}h ${minutes}m ${seconds}s`;

  return uptimeStr;
};

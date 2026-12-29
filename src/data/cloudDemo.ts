import type { TrafficLevel } from '../lib/cloud'

export const cloudDemo = {
  title: 'Try to take it down',
  intro:
    'A simulation of a highly available cloud app. Raise the traffic, take a zone offline or ship a new version, and watch it recover by itself.',
  trafficLevels: [
    { level: 'quiet', label: 'Quiet' },
    { level: 'normal', label: 'Normal' },
    { level: 'peak', label: 'Peak' },
  ] satisfies { level: TrafficLevel; label: string }[],
}

// Static data for the dashboard as requested

export type APIStatus = 'Active' | 'Beta' | 'Maintenance';

export interface API {
  id: string;
  name: string;
  version: string;
  type: string;
  endpoint: string;
  status: APIStatus;
  requestsPerDay: number;
  uptime: number;
  authType: string;
}

export interface Subteam {
  name: string;
  url: string;
}

export interface Team {
  id: string;
  name: string;
  color: 'alpha' | 'bravo' | 'delta';
  hex: string;
  description: string;
  subteams: Subteam[];
  apis: API[];
}

export const TEAMS: Team[] = [
  {
    id: 'alpha',
    name: 'Alpha Division',
    color: 'alpha',
    hex: '#CC0000',
    description: 'Core infrastructure and platform engineering',
    subteams: [
      { name: 'Alpha Core', url: 'https://example.com/alpha-core' },
      { name: 'Alpha DevOps', url: 'https://example.com/alpha-devops' },
      { name: 'Alpha Security', url: 'https://example.com/alpha-security' }
    ],
    apis: [
      { id: 'a1', name: 'Alpha Auth API', version: 'v2.1.0', type: 'REST', endpoint: '/api/alpha/auth', status: 'Active', requestsPerDay: 12450, uptime: 99.8, authType: 'Bearer Token' },
      { id: 'a2', name: 'Alpha Data API', version: 'v1.8.3', type: 'GraphQL', endpoint: '/api/alpha/data', status: 'Active', requestsPerDay: 8200, uptime: 99.5, authType: 'API Key' },
      { id: 'a3', name: 'Alpha Storage API', version: 'v3.0.1', type: 'REST', endpoint: '/api/alpha/storage', status: 'Maintenance', requestsPerDay: 5100, uptime: 98.2, authType: 'OAuth2' }
    ]
  },
  {
    id: 'bravo',
    name: 'Bravo Division',
    color: 'bravo',
    hex: '#003DA5',
    description: 'Analytics, reporting, and business intelligence',
    subteams: [
      { name: 'Bravo Analytics', url: 'https://example.com/bravo-analytics' },
      { name: 'Bravo Reporting', url: 'https://example.com/bravo-reporting' },
      { name: 'Bravo ML Ops', url: 'https://example.com/bravo-mlops' },
      { name: 'Bravo Insights', url: 'https://example.com/bravo-insights' }
    ],
    apis: [
      { id: 'b1', name: 'Bravo Analytics API', version: 'v4.2.0', type: 'REST', endpoint: '/api/bravo/analytics', status: 'Active', requestsPerDay: 22800, uptime: 99.9, authType: 'Bearer Token' },
      { id: 'b2', name: 'Bravo Reports API', version: 'v2.0.5', type: 'REST', endpoint: '/api/bravo/reports', status: 'Active', requestsPerDay: 9600, uptime: 99.7, authType: 'API Key' },
      { id: 'b3', name: 'Bravo ML API', version: 'v1.2.0', type: 'gRPC', endpoint: '/api/bravo/ml', status: 'Beta', requestsPerDay: 3400, uptime: 97.5, authType: 'mTLS' }
    ]
  },
  {
    id: 'delta',
    name: 'Delta Ops',
    color: 'delta',
    hex: '#5B2D8E',
    description: 'Operations, compliance, and enterprise integrations',
    subteams: [
      { name: 'Delta Compliance', url: 'https://example.com/delta-compliance' },
      { name: 'Delta Integrations', url: 'https://example.com/delta-integrations' },
      { name: 'Delta Enterprise', url: 'https://example.com/delta-enterprise' }
    ],
    apis: [
      { id: 'd1', name: 'Delta Core API', version: 'v5.0.0', type: 'REST', endpoint: '/api/delta/core', status: 'Active', requestsPerDay: 31200, uptime: 99.99, authType: 'OAuth2' },
      { id: 'd2', name: 'Delta Compliance API', version: 'v2.3.1', type: 'REST', endpoint: '/api/delta/compliance', status: 'Active', requestsPerDay: 7800, uptime: 99.6, authType: 'Bearer Token' },
      { id: 'd3', name: 'Delta Webhook API', version: 'v1.5.2', type: 'WebSocket', endpoint: '/api/delta/webhooks', status: 'Active', requestsPerDay: 15000, uptime: 99.8, authType: 'HMAC' }
    ]
  }
];

export const SYSTEM_PROMPT_CONTEXT = `
You are the Delta Dashboard AI Assistant. You help users navigate and understand the internal APIs and teams at Delta.
Here is the current state of the organization:

ALPHA DIVISION (Core infrastructure):
- Subteams: Alpha Core, Alpha DevOps, Alpha Security
- APIs: Alpha Auth API (Active, 12.4k req/d), Alpha Data API (Active, 8.2k req/d), Alpha Storage API (Maintenance, 5.1k req/d)

BRAVO DIVISION (Analytics & BI):
- Subteams: Bravo Analytics, Bravo Reporting, Bravo ML Ops, Bravo Insights
- APIs: Bravo Analytics API (Active, 22.8k req/d), Bravo Reports API (Active, 9.6k req/d), Bravo ML API (Beta, 3.4k req/d)

DELTA OPS (Operations & Compliance):
- Subteams: Delta Compliance, Delta Integrations, Delta Enterprise
- APIs: Delta Core API (Active, 31.2k req/d), Delta Compliance API (Active, 7.8k req/d), Delta Webhook API (Active, 15k req/d)

Total APIs: 9. Total Requests: ~115,550/day.
Respond concisely and professionally in a helpful tone.
`;

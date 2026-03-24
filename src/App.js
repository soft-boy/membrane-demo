import React, { useEffect, useState } from 'react';
import './App.css';

import { SignJWT } from 'jose';
import { MembraneClient } from '@membranehq/sdk';

import { Card, CardHeader, CardTitle, CardContent } from './components/ui/card';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';

async function getToken() {
  const secret = new TextEncoder().encode(
    '0cbda874b92354519cc5a9e1dfe84d6c6517c88f1d3fd13065d21c3517d8c499'
  );

  return await new SignJWT({ id: 'test-customer-id', name: 'Test Customer' })
    .setProtectedHeader({ alg: 'HS512' })
    .setIssuer('e6963af7-4134-4039-b162-b135464760f7')
    .setExpirationTime('2h')
    .sign(secret);
}

function App() {
  const [integrations, setIntegrations] = useState([]);
  const [connections, setConnections] = useState([]);
  const [integrationName, setIntegrationName] = useState('');
  const [connectorId, setConnectorId] = useState('');

  useEffect(() => {
    const membrane = new MembraneClient({ fetchToken: getToken });
    window.membrane = membrane;

    membrane.integrations.find().then((res) => {
      console.log('integrations response:', res);
      setIntegrations(res?.items || []);
    }).catch(console.error);
    membrane.connections.find().then((res) => {
      console.log('connections response:', res);
      setConnections(res?.items || []);
    }).catch(console.error);
  }, []);

  const handleOpenNewConnection = () => {
    if (!integrationName.trim() || !window.membrane) return;
    window.membrane.integration(integrationName.trim()).openNewConnection();
  };

  const handleConnectViaConnector = () => {
    if (!connectorId.trim() || !window.membrane) return;
    window.membrane.ui.connect({ connectorId: connectorId.trim() });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Workspace: EricDevTest</h1>

        <Card>
          <CardHeader>
            <CardTitle>Integrations</CardTitle>
          </CardHeader>
          <CardContent>
            {integrations.length === 0 ? (
              <p className="text-sm text-gray-500">No integrations found.</p>
            ) : (
              <ul className="space-y-1">
                {integrations.map((integration, i) => (
                  <li key={integration.id || i} className="text-sm py-1 border-b last:border-0">
                    {integration.name || JSON.stringify(integration)}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Connections</CardTitle>
          </CardHeader>
          <CardContent>
            {connections.length === 0 ? (
              <p className="text-sm text-gray-500">No connections found.</p>
            ) : (
              <ul className="space-y-1">
                {connections.map((connection, i) => (
                  <li key={connection.id || i} className="text-sm py-1 border-b last:border-0">
                    {connection.name || JSON.stringify(connection)}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Connect via Integration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                value={integrationName}
                onChange={(e) => setIntegrationName(e.target.value)}
                placeholder="integrationName (e.g. zendesk)"
              />
              <Button onClick={handleOpenNewConnection}>
                Connections
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Connect via Connector</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                value={connectorId}
                onChange={(e) => setConnectorId(e.target.value)}
                placeholder="connectorId (e.g. 69bc...58d2)"
              />
              <Button onClick={handleConnectViaConnector}>
                Connect
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;

import { useState, useEffect } from 'react';

export default function Home() {
  const [cadenceJson, setCadenceJson] = useState('');
  const [cadenceId, setCadenceId] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [enrollmentId, setEnrollmentId] = useState('');
  const [newStepsJson, setNewStepsJson] = useState('');
  const [state, setState] = useState(null);
  const [message, setMessage] = useState('');

  const apiUrl = 'http://localhost:3001';

  const createOrUpdateCadence = async (isUpdate = false) => {
    try {
      const cadence = JSON.parse(cadenceJson);
      const endpoint = isUpdate ? `/cadences/${cadence.id}` : '/cadences';
      const method = isUpdate ? 'PUT' : 'POST';
      const res = await fetch(`${apiUrl}${endpoint}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cadence),
      });
      const data = await res.json();
      setMessage(`Cadence ${isUpdate ? 'updated' : 'created'}: ${JSON.stringify(data)}`);
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    }
  };

  const getCadence = async () => {
    try {
      const res = await fetch(`${apiUrl}/cadences/${cadenceId}`);
      const data = await res.json();
      setCadenceJson(JSON.stringify(data, null, 2));
      setMessage('Cadence loaded');
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    }
  };

  const enroll = async () => {
    try {
      const res = await fetch(`${apiUrl}/enrollments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cadenceId, contactEmail }),
      });
      const data = await res.json();
      setEnrollmentId(data.enrollmentId);
      setMessage(`Enrolled: ${data.enrollmentId}`);
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    }
  };

  const updateSteps = async () => {
    try {
      const steps = JSON.parse(newStepsJson);
      const res = await fetch(`${apiUrl}/enrollments/${enrollmentId}/update-cadence`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ steps }),
      });
      await res.json();
      setMessage('Steps updated');
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    }
  };

  const pollState = async () => {
    if (!enrollmentId) return;
    try {
      const res = await fetch(`${apiUrl}/enrollments/${enrollmentId}`);
      const data = await res.json();
      setState(data);
    } catch (err) {
      setMessage(`Poll error: ${err.message}`);
    }
  };

  useEffect(() => {
    const interval = setInterval(pollState, 5000);
    return () => clearInterval(interval);
  }, [enrollmentId]);

  return (
    <div>
      <h1>Email Cadence App</h1>
      <h2>Create/Edit Cadence</h2>
      <textarea value={cadenceJson} onChange={(e) => setCadenceJson(e.target.value)} rows={10} cols={50} />
      <button onClick={() => createOrUpdateCadence(false)}>Create Cadence</button>
      <button onClick={() => createOrUpdateCadence(true)}>Update Cadence</button>
      <br />
      <input placeholder="Cadence ID" value={cadenceId} onChange={(e) => setCadenceId(e.target.value)} />
      <button onClick={getCadence}>Load Cadence</button>
      <h2>Enroll Contact</h2>
      <input placeholder="Cadence ID" value={cadenceId} onChange={(e) => setCadenceId(e.target.value)} />
      <input placeholder="Contact Email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
      <button onClick={enroll}>Enroll</button>
      <h2>Workflow State (Polling)</h2>
      <input placeholder="Enrollment ID" value={enrollmentId} onChange={(e) => setEnrollmentId(e.target.value)} />
      <pre>{state ? JSON.stringify(state, null, 2) : 'No state yet'}</pre>
      <h2>Update Running Cadence</h2>
      <textarea value={newStepsJson} onChange={(e) => setNewStepsJson(e.target.value)} rows={10} cols={50} placeholder='[{"id":"1","type":"SEND_EMAIL","subject":"New","body":"Updated"}]'/>
      <button onClick={updateSteps}>Update Steps</button>
      <p>{message}</p>
    </div>
  );
}

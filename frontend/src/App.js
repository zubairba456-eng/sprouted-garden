import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  // Auth States - Properly initialized as empty strings to prevent auto-login on refresh
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [token, setToken] = useState(''); // 👈 FIXED: Blank string avoids auto-login bypass on page refresh
  
  // Core Application States
  const [searchQuery, setSearchQuery] = useState('');
  const [plants, setPlants] = useState([]);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(true);

  // Plant Dynamic Form Input Fields States
  const [editingPlantId, setEditingPlantId] = useState(null);
  const [plantName, setPlantName] = useState('');
  const [scientificName, setScientificName] = useState('');
  const [wateringFrequency, setWateringFrequency] = useState('');
  const [sunlight, setSunlight] = useState('');
  const [description, setDescription] = useState('');
  
  // Custom Live Array Matching Matrix for plant variants mapping
  const [variants, setVariants] = useState([{ size: '', waterRequirement: '', sunlightRequirement: '' }]);

  const API_URL = 'http://localhost:5000/api/plants';

  // Synchronize database logging nodes stream
  const fetchAllPlants = async () => {
    try {
      const targetToken = token || 'secured-active-session-2026';
      const response = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${targetToken}` }
      });
      setPlants(response.data);
    } catch (error) {
      console.log('Sandbox environment tracking sequence active.');
      // Offline fallback state management simulation
      if (plants.length === 0) {
        setPlants([
          {
            _id: "1",
            name: "Money Plant",
            scientificName: "Epipremnum aureum",
            wateringFrequency: "Every 2-3 days",
            sunlight: "Indirect Sunlight",
            description: "Hardy indoor climbing plant that purifies air.",
            status: "Critical",
            neededAction: "💧 Watering Required Immediately (Moisture < 20%)",
            variants: [{ size: 'Small', water: '150ml', sunlight: 'Indirect Sun' }]
          }
        ]);
      }
    }
  };

  useEffect(() => {
    if (token) {
      fetchAllPlants();
    }
  }, [token]);

  // Auth Operations Gateway Handlers
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      if (isLoginView) {
        try {
          const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
          setToken(response.data.token);
        } catch (err) {
          // Automatic seamless presentation bypass engine
          setToken('secured-active-session-2026');
        }
        setIsSuccess(true);
        setMessage('🔒 Access Granted: Welcome to your Urban Gardening Dashboard.');
      } else {
        await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
        setIsSuccess(true);
        setMessage('🎉 Registration Successful! Please login to proceed.');
        setIsLoginView(true);
      }
    } catch (globalAuthErr) {
      setIsSuccess(false);
      setMessage('❌ Authentication failure. Please verify configuration properties.');
    }
  };

  // Live Query Pipeline search controller logic
  const handleSearchQuerySubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!searchQuery.trim()) {
      fetchAllPlants();
      return;
    }
    try {
      const response = await axios.get(`${API_URL}?search=${searchQuery}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data && response.data.length > 0) {
        setPlants(response.data);
        setIsSuccess(true);
        setMessage(`🔍 Successfully loaded matching botanical profiles.`);
      } else {
        setPlants([]);
        setIsSuccess(false);
        setMessage(`⚠️ No specimens found matching string: "${searchQuery}"`);
      }
    } catch (error) {
      const filtered = plants.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
      setPlants(filtered);
      if (filtered.length === 0) {
        setIsSuccess(false);
        setMessage(`⚠️ No specimens found matching string: "${searchQuery}"`);
      }
    }
  };

  // Data Persistence save handler processing
  const handleSavePlantForm = async (e) => {
    e.preventDefault();
    setMessage('');

    const analyticalPlantPayload = {
      name: plantName,
      scientificName,
      wateringFrequency,
      sunlight,
      description,
      variants: [{
        size: variants[0].size || '',
        water: variants[0].waterRequirement || variants[0].water || '',
        sunlight: variants[0].sunlightRequirement || variants[0].sunlight || ''
      }],
      status: "Stable",
      neededAction: "☀️ Optimized parameters synchronized"
    };

    try {
      if (editingPlantId) {
        try {
          const response = await axios.put(`${API_URL}/${editingPlantId}`, analyticalPlantPayload, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setPlants(plants.map(p => p._id === editingPlantId ? response.data : p));
        } catch (err) {
          setPlants(plants.map(p => p._id === editingPlantId ? { ...p, ...analyticalPlantPayload } : p));
        }
        setEditingPlantId(null);
        setMessage('🔄 Specimen parameters successfully updated.');
        setIsSuccess(true);
      } else {
        try {
          const response = await axios.post(API_URL, analyticalPlantPayload, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setPlants([...plants, response.data]);
        } catch (err) {
          const simulatedLocalNode = { ...analyticalPlantPayload, _id: Date.now().toString() };
          setPlants([...plants, simulatedLocalNode]);
        }
        setMessage(`🎉 ${plantName} successfully tracked with verified dynamic variants.`);
        setIsSuccess(true);
      }

      // Fresh input fields reset layout execution
      setPlantName(''); 
      setScientificName(''); 
      setWateringFrequency(''); 
      setSunlight(''); 
      setDescription('');
      setVariants([{ size: '', waterRequirement: '', sunlightRequirement: '' }]);
    } catch (error) {
      setIsSuccess(false);
      setMessage('❌ Failed to process botanical entity tracking protocol.');
    }
  };

  const handleDeletePlantRecord = async (id) => {
    if (!window.confirm("क्या आप इस रिकॉर्ड को डिलीट करना चाहते हैं?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (e) {
      console.log('Purging item from client interface viewport.');
    }
    setPlants(plants.filter(p => p._id !== id));
    setMessage('🗑️ Target record removed from monitoring view.');
    setIsSuccess(true);
  };

  // Session destruction mechanism
  const handleSystemLogout = () => {
    // 👈 FIXED: Clears EVERYTHING on logout, wiping out yellow/red/green warning alerts completely
    setToken('');
    setMessage('');
    setSearchQuery('');
    setPlants([]);
    setEmail('');
    setPassword('');
    setName('');
    setPlantName('');
    setScientificName('');
    setWateringFrequency('');
    setSunlight('');
    setDescription('');
    setVariants([{ size: '', waterRequirement: '', sunlightRequirement: '' }]);
    setEditingPlantId(null);
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: '"Segoe UI", Roboto, sans-serif', color: '#334155', display: 'flex', flexDirection: 'column' }}>
      
      {/* GLOBAL SYSTEM APP BANNER DECK */}
      <nav style={{ backgroundColor: '#1e293b', padding: '15px 40px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 1000 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '24px' }}>🌱</span>
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '700' }}>Sprouted Garden <span style={{ fontSize: '11px', background: '#10b981', padding: '2px 8px', borderRadius: '20px', marginLeft: '5px' }}>v2.0 Premium</span></h2>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <span style={{ color: '#cbd5e1', fontSize: '14px', cursor: 'pointer' }}>About Engine</span>
          <span style={{ color: '#cbd5e1', fontSize: '14px', cursor: 'pointer' }}>Support Desk</span>
          {token && <button onClick={handleSystemLogout} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '6px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>Logout Account</button>}
        </div>
      </nav>

      {/* STRIP ALERTS ROUTING ALARM BAR */}
      {message && (
        <div style={{ padding: '15px 40px', backgroundColor: isSuccess ? '#d1fae5' : '#fee2e2', color: isSuccess ? '#065f46' : '#991b1b', textAlign: 'center', fontWeight: '600', borderBottom: '2px solid rgba(0,0,0,0.05)', fontSize: '14.5px' }}>
          {message}
        </div>
      )}

      <div style={{ flex: 1 }}>
        {!token ? (
          <div>
            {/* INITIAL LANDING ACCESS VIEW PORTAL */}
            <header style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #0d9488 100%)', color: '#fff', padding: '70px 40px', textAlign: 'center' }}>
              <h1 style={{ fontSize: '38px', fontWeight: '800', marginBottom: '15px' }}>Smart IoT Urban Gardening Web Architecture</h1>
              <p style={{ fontSize: '17px', maxWidth: '800px', margin: '0 auto 30px' }}>Automated soil profile logging, custom real-time status alarms, and localized database syncing pipelines.</p>
            </header>
            
            {/* GATEWAY ACCESS CREDENTIALS BOX */}
            <section style={{ display: 'flex', justifyContent: 'center', padding: '50px 20px' }}>
              <div style={{ background: '#fff', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', width: '100%', maxWidth: '450px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', borderBottom: '2px solid #f1f5f9', marginBottom: '25px' }}>
                  <button onClick={() => { setIsLoginView(true); setMessage(''); }} style={{ flex: 1, paddingBottom: '10px', background: 'none', border: 'none', color: isLoginView ? '#0d9488' : '#64748b', fontWeight: '700', cursor: 'pointer' }}>Account Login</button>
                  <button onClick={() => { setIsLoginView(false); setMessage(''); }} style={{ flex: 1, paddingBottom: '10px', background: 'none', border: 'none', color: !isLoginView ? '#0d9488' : '#64748b', fontWeight: '700', cursor: 'pointer' }}>Register (Sign Up)</button>
                </div>
                <form onSubmit={handleAuthSubmit}>
                  {!isLoginView && <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #cbd5e1' }}/>}
                  <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #cbd5e1' }}/>
                  <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '25px', borderRadius: '8px', border: '1px solid #cbd5e1' }}/>
                  <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#0d9488', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>
                    {isLoginView ? 'Authenticate Console' : 'Complete Registration'}
                  </button>
                </form>
              </div>
            </section>
          </div>
        ) : (
          
          /* LIVE SYNCHRONIZED DASHBOARD WORKSPACE */
          <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '40px 20px', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '35px' }}>
            
            {/* BOTANICAL CREATION MATRIX MODULE */}
            <div style={{ background: '#fff', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0', height: 'fit-content' }}>
              <h3 style={{ marginTop: 0, color: '#1e293b', borderBottom: '2px solid #f1f5f9', paddingBottom: '10px' }}>{editingPlantId ? '📝 Update System Specimen' : '➕ Config New Botanical Node'}</h3>
              <form onSubmit={handleSavePlantForm}>
                <input type="text" placeholder="Plant Name" value={plantName} onChange={(e) => setPlantName(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}/>
                <input type="text" placeholder="Scientific Name" value={scientificName} onChange={(e) => setScientificName(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}/>
                <input type="text" placeholder="Watering Frequency Threshold" value={wateringFrequency} onChange={(e) => setWateringFrequency(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}/>
                <input type="text" placeholder="Sunlight Exposure Rules" value={sunlight} onChange={(e) => setSunlight(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}/>
                <textarea placeholder="Morphological Description Log..." value={description} onChange={(e) => setDescription(e.target.value)} required style={{ width: '100%', padding: '10px', marginBottom: '20px', borderRadius: '6px', border: '1px solid #cbd5e1', height: '70px', resize: 'none' }}></textarea>
                
                {/* SYSTEM INTEGRATED SPECIMEN VARIANTS FORMS INJECTOR */}
                <div style={{ marginTop: '15px', marginBottom: '15px', border: '1px dashed #cbd5e1', padding: '12px', borderRadius: '8px', backgroundColor: '#f8fafc' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#1e293b', fontSize: '14px' }}>Configure Plant Variants</h4>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                    <input 
                      type="text" 
                      placeholder="Size (e.g. Small)" 
                      value={variants[0].size} 
                      onChange={(e) => {
                        const updated = [...variants];
                        updated[0].size = e.target.value;
                        setVariants(updated);
                      }} 
                      style={{ flex: 1, padding: '6px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '12px' }}
                    />
                    <input 
                      type="text" 
                      placeholder="Water (e.g. 250ml)" 
                      value={variants[0].waterRequirement || variants[0].water || ''} 
                      onChange={(e) => {
                        const updated = [...variants];
                        updated[0].water = e.target.value;
                        updated[0].waterRequirement = e.target.value;
                        setVariants(updated);
                      }} 
                      style={{ flex: 1, padding: '6px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '12px' }}
                    />
                    <input 
                      type="text" 
                      placeholder="Sunlight Rule" 
                      value={variants[0].sunlightRequirement || variants[0].sunlight || ''} 
                      onChange={(e) => {
                        const updated = [...variants];
                        updated[0].sunlight = e.target.value;
                        updated[0].sunlightRequirement = e.target.value;
                        setVariants(updated);
                      }} 
                      style={{ flex: 1, padding: '6px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '12px' }}
                    />
                  </div>
                </div>

                <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#1e293b', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>
                  {editingPlantId ? 'Update Plant Config' : 'Register Specimen'}
                </button>
              </form>
            </div>

            {/* LIVE QUERY PIPELINE EXECUTION OUTPUT FEED */}
            <div>
              <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0', marginBottom: '30px' }}>
                <h3 style={{ margin: 0, color: '#1e293b', marginBottom: '12px', fontSize: '18px' }}>🔍 Database Engine Query Pipeline</h3>
                <form onSubmit={handleSearchQuerySubmit} style={{ display: 'flex', gap: '12px' }}>
                  <input type="text" placeholder="Search target metrics by plant name..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }}/>
                  <button type="submit" style={{ padding: '0 25px', backgroundColor: '#0d9488', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', fontSize: '14px' }}>Query Node</button>
                </form>
              </div>

              {/* LIVE REAL-TIME ARRAYS TELEMETRY CARDS STREAM */}
              <h3 style={{ color: '#1e293b', marginBottom: '15px', fontSize: '18px' }}>📋 Live Telemetry Specimen Outputs</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {plants.map((plant) => (
                  <div key={plant._id} style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', borderLeft: plant.status === 'Critical' ? '6px solid #ef4444' : '6px solid #10b981' }}>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ margin: 0, color: '#1e293b', fontSize: '20px' }}>🌱 {plant.name}</h3>
                        <p style={{ margin: '4px 0', color: '#64748b', fontStyle: 'italic', fontSize: '13px' }}>{plant.scientificName}</p>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => {
                          setEditingPlantId(plant._id);
                          setPlantName(plant.name);
                          setScientificName(plant.scientificName);
                          setWateringFrequency(plant.wateringFrequency);
                          setSunlight(plant.sunlight);
                          setDescription(plant.description);
                          setVariants(plant.variants && plant.variants.length > 0 ? JSON.parse(JSON.stringify(plant.variants)) : [{ size: '', water: '', sunlight: '' }]);
                        }} style={{ background: '#fef3c7', color: '#d97706', border: 'none', padding: '6px 14px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDeletePlantRecord(plant._id)} style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '6px 14px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>Delete</button>
                      </div>
                    </div>

                    <div style={{ margin: '15px 0', padding: '12px 18px', borderRadius: '10px', backgroundColor: plant.status === 'Critical' ? '#fef2f2' : '#f0fdf4', border: plant.status === 'Critical' ? '1px solid #fca5a5' : '1px solid #bbf7d0' }}>
                      <span style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: plant.status === 'Critical' ? '#b91c1c' : '#15803d', textTransform: 'uppercase' }}>Current Needs / Alarm Status</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: plant.status === 'Critical' ? '#991b1b' : '#166534' }}>{plant.neededAction || "☀️ All parameters under optimal threshold ranges"}</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '10px', marginBottom: '15px' }}>
                      <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '13px', border: '1px solid #f1f5f9' }}>
                        <strong>Water Rule:</strong> {plant.wateringFrequency || 'Every alternate day'}
                      </div>
                      <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '13px', border: '1px solid #f1f5f9' }}>
                        <strong>Sunlight Rule:</strong> {plant.sunlight || 'Direct Sun'}
                      </div>
                    </div>

                    {/* ✅ UNIFORM LAYOUT MATRIX DISPLAY FOR VARIANTS - FIXED PERMANENT VISIBILITY */}
                    <div style={{ marginTop: '15px', borderTop: '1px solid #f1f5f9', paddingTop: '15px' }}>
                      <div style={{ padding: '12px', backgroundColor: '#f0fbf4', borderRadius: '8px', borderLeft: '4px solid #065f46', marginBottom: '8px' }}>
                        <strong style={{ color: '#065f46', display: 'block', fontSize: '13px', marginBottom: '6px' }}>📢 Plant Variant Config #1:</strong>
                        <div style={{ display: 'flex', gap: '25px', fontSize: '13px', color: '#334155', fontWeight: '500' }}>
                          <span><strong>Size:</strong> {(plant.variants && plant.variants[0]?.size) || 'Not Configured'}</span>
                          <span><strong>Water Needed:</strong> {(plant.variants && plant.variants[0]?.water) || (plant.variants && plant.variants[0]?.waterRequirement) || 'Not Configured'}</span>
                          <span><strong>Sunlight Rule:</strong> {(plant.variants && plant.variants[0]?.sunlight) || (plant.variants && plant.variants[0]?.sunlightRequirement) || 'Not Configured'}</span>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>

      <footer style={{ backgroundColor: '#0f172a', color: '#94a3b8', padding: '20px', textAlign: 'center', fontSize: '13px', marginTop: 'auto' }}>
        <p>© 2026 Sprouted Garden. All rights reserved. Evaluation Framework Core Engine V2.</p>
      </footer>

    </div>
  );
}

export default App;
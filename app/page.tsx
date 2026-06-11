import React from 'react';

export default function HomePage(){
  return (
    <div>
      <h2>Global Logistics Overview</h2>
      <p>Welcome to the supply chain management portal. Select a section below to manage inventory.</p>

      <div style = {{padding:'20px', backgroundColor: '#f0f0f0', borderRadius: '4px'}}>
        <h3>Active Shipments</h3>
        <p>12 cargo vessels currently in transit.</p>
      </div>
    </div>
  );
}
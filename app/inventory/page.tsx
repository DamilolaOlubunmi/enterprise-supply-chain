import React from 'react';

// This component displays when a user visits /inventory
export default function InventoryPage() {
 return (
 <div>
 <h2>Real-Time Inventory Tracking</h2>
 <p>Current stock levels across global warehouses:</p>

 {/* A simple table displaying mock inventory data */}
 <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
 <thead>
 <tr style={{ backgroundColor: '#eaeaea', textAlign: 'left' }}>
 <th style={{ padding: '8px' }}>Item ID</th>
 <th style={{ padding: '8px' }}>Location</th>
 <th style={{ padding: '8px' }}>Stock Level</th>
 </tr>
 </thead>
 <tbody>
 <tr>
 <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>#992-A</td>
 <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Rotterdam Port</td>
 <td style={{ padding: '8px', borderBottom: '1px solid #ddd', color: 'green' }}>In Stock</td>
 </tr>
 <tr>
 <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>#412-B</td>
 <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Singapore Hub</td>
 <td style={{ padding: '8px', borderBottom: '1px solid #ddd', color: 'red' }}>Low Stock</td>
 </tr>
 </tbody>
 </table>
 </div>
 );
}
// FILE: app/inventory/page.tsx
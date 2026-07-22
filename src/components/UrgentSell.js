import React from 'react';
import { Search, Filter, ArrowUpDown, MapPin, Heart, Clock } from 'lucide-react';

const UrgentSell = () => {
  return (
    <section style={{padding: '40px 0', backgroundColor: '#f8fafc'}} id="urgent-sell">
      <div className="container" style={{maxWidth: '540px', width: '100%'}}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: '#fff',
          borderRadius: '12px',
          padding: '10px 20px',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
          marginBottom: '20px',
          border: '1px solid #e2e8f0'
        }} className="search-bar">
          <Search size={20} color="#64748b" />
          <input
            type="text"
            placeholder='Search for "New Cars"'
            style={{flex: 1, border: 'none', outline: 'none', padding: '10px', fontSize: '16px'}}
          />
        </div>

        <div style={{display: 'flex', gap: '20px', borderBottom: '2px solid #e2e8f0', marginBottom: '20px'}}>
           <div style={{padding: '10px 0', fontWeight: '800', color: '#0f172a', borderBottom: '3px solid #0f172a'}}>Tell Offer (8)</div>
           <div style={{padding: '10px 0', fontWeight: '600', color: '#64748b'}}>Final Offer (29)</div>
        </div>

        <div style={{
          background: 'linear-gradient(90deg, #fef9c3 0%, #fffde7 100%)',
          borderRadius: '16px',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '25px'
        }}>
           <div style={{flex: 1}}>
             <h3 style={{fontSize: '18px', fontWeight: '800', marginBottom: '10px'}}>Own your car today! Easy and fast loans await.</h3>
             <div style={{display: 'flex', gap: '5px'}}>
                <div style={{width: '20px', height: '6px', background: '#facc15', borderRadius: '10px'}}></div>
                <div style={{width: '6px', height: '6px', background: '#cbd5e1', borderRadius: '50%'}}></div>
                <div style={{width: '6px', height: '6px', background: '#cbd5e1', borderRadius: '50%'}}></div>
             </div>
           </div>
           <img src="https://cdn-icons-png.flaticon.com/512/2830/2830284.png" alt="Loan" style={{width: '80px'}} />
        </div>

        <div style={{display: 'flex', gap: '10px', marginBottom: '30px', overflowX: 'auto', paddingBottom: '10px'}}>
           <button style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', fontWeight: '600', whiteSpace: 'nowrap'}}><Filter size={16}/> Filter</button>
           <button style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', fontWeight: '600', whiteSpace: 'nowrap'}}><ArrowUpDown size={16}/> Sort</button>
           <button style={{padding: '8px 16px', background: '#fef9c3', border: 'none', borderRadius: '8px', fontWeight: '600', color: '#854d0e', whiteSpace: 'nowrap'}}>New like</button>
           <button style={{padding: '8px 16px', background: '#fef9c3', border: 'none', borderRadius: '8px', fontWeight: '600', color: '#854d0e', whiteSpace: 'nowrap'}}>Excellent</button>
        </div>

        <h2 style={{fontSize: '22px', fontWeight: '800', marginBottom: '20px'}}>Urgent Sell</h2>

        <div style={{background: '#fff', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0'}}>
           <div style={{position: 'relative', height: '280px'}}>
             <img src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600" alt="Mahindra Thar" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
             <div style={{position: 'absolute', top: '15px', left: '15px', display: 'flex', gap: '10px'}}>
                <div style={{background: 'rgba(15, 23, 42, 0.8)', color: '#fff', padding: '4px 12px', borderRadius: '8px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px'}}>
                   <MapPin size={14} /> Indore
                </div>
             </div>
             <div style={{position: 'absolute', top: '15px', right: '15px'}}>
                <div style={{background: '#22c55e', color: '#fff', padding: '4px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '700'}}>New like</div>
             </div>
             <div style={{position: 'absolute', bottom: '15px', right: '15px'}}>
                <Heart size={24} color="#fff" fill="rgba(0,0,0,0.2)"/>
             </div>
             <div style={{position: 'absolute', bottom: '15px', left: '15px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', color: '#fff', padding: '4px 12px', borderRadius: '8px', fontSize: '12px'}}>
                MP20CC****
             </div>
             <div style={{position: 'absolute', bottom: '15px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '5px'}}>
                <div style={{width: '8px', height: '8px', background: '#fff', borderRadius: '50%'}}></div>
                <div style={{width: '8px', height: '8px', background: 'rgba(255,255,255,0.5)', borderRadius: '50%'}}></div>
                <div style={{width: '8px', height: '8px', background: 'rgba(255,255,255,0.5)', borderRadius: '50%'}}></div>
             </div>
             <div style={{position: 'absolute', bottom: '50px', right: '15px', background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '4px 12px', borderRadius: '8px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px'}}>
                <Clock size={14} /> Closing Soon
             </div>
           </div>
           <div style={{padding: '20px'}}>
              <h3 style={{fontSize: '18px', fontWeight: '800', marginBottom: '10px'}}>Mahindra Thar (2023) Petrol AT</h3>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                 <div>
                    <div style={{fontSize: '12px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700'}}>Current Bid</div>
                    <div style={{fontSize: '20px', fontWeight: '800', color: '#facc15'}}>₹12,45,000</div>
                 </div>
                 <button style={{background: '#0f172a', color: '#fff', border: 'none', padding: '10px 25px', borderRadius: '10px', fontWeight: '700'}}>Bid Now</button>
              </div>
           </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          #urgent-sell { padding: 20px 0 !important; }
          .search-bar { padding: 8px 16px !important; }
        }
      `}</style>
    </section>
  );
};

export default UrgentSell;

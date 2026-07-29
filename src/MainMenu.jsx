import React from 'react'

export default function MainMenu({ onStartDuel, onOpenSettings }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', width: '100vw', backgroundColor: '#1a1a1a' }}>
      <h1 className="anim-pop text-yellow" style={{ marginBottom: '4rem', fontSize: '6rem' }}>SD Tegal Panjang</h1>
      <h2 className="anim-pop" style={{ marginBottom: '4rem' }}>Pilih Permainan</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '500px' }}>
        <button className="anim-slide-left" onClick={onStartDuel} style={{ borderColor: '#E53935', fontSize: '3rem', padding: '1.5rem' }}>
          🎮 MULAI DUEL
        </button>
        
        <button className="anim-slide-right" onClick={onOpenSettings} style={{ borderColor: '#1E88E5', fontSize: '2rem' }}>
          ⚙️ Pengaturan Soal
        </button>
        
        <button className="anim-slide-left" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
          🔒 Kuis Kelas (Segera)
        </button>
      </div>
    </div>
  )
}

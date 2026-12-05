export default function PacesTab() {
  const zones = [
    {
      name: 'Recovery',
      bpm: '< 125',
      color: '#64748b',
      pace: '> 6:45/km',
      description: 'Complete recovery. Warm-ups, cool-downs and jog recoveries.',
    },
    {
      name: 'Easy',
      bpm: '125–150',
      color: '#60a5fa',
      pace: '6:00–6:40/km',
      description: 'All easy runs and the easy part of long runs. Ceiling 150, a buffer under LT1. Let pace drift with HR, not the other way round.',
    },
    {
      name: 'Steady',
      bpm: '151–156',
      color: '#2dd4bf',
      pace: '5:30–5:50/km',
      description: 'Up to LT1 (156 bpm, 2.0 mMol/L). Thursday steady runs in Development weeks 7-10.',
    },
    {
      name: 'Sub-threshold',
      bpm: '157–169',
      color: '#fbbf24',
      pace: '4:30–4:55/km',
      description: 'Between LT1 and LT2. Thursday reps sit at 157-163 and should feel too easy. Marathon pace (4:30/km) falls in this zone.',
    },
    {
      name: 'LT2 and above',
      bpm: '170+',
      color: '#f87171',
      pace: '< 4:30/km',
      description: 'At or above LT2 (4.0 mMol/L at 170 bpm). Races only; no VO2max work in this plan.',
    },
  ]

  const targetPaces = [
    { label: 'Marathon target (3:10)', pace: '4:30/km', hr: 'under 165 bpm', notes: 'A goal. Race effort and long-run finishes' },
    { label: 'Half marathon tune-up', pace: '4:15–4:20/km', hr: '165–170 bpm', notes: 'Wilmslow, Sun 21 Mar 2027 (not entered yet)' },
    { label: 'Sub-threshold reps', pace: '4:42–4:57/km', hr: '157–163 bpm', notes: 'Thursday quality, Megablast. HR rules; pace is a ceiling. 3 min 4:42–4:50, 5–6 min 4:45–4:52, 10 min 4:50–4:57 (from 5K TT 20:57, 5 Dec 2026)' },
    { label: 'Steady run', pace: '5:30–5:50/km', hr: '148–155 bpm', notes: 'Never over LT1' },
    { label: 'Long run (easy part)', pace: '6:00–6:30/km', hr: 'under 150 bpm', notes: 'Easy zone' },
    { label: 'Easy run', pace: '6:00–6:40/km', hr: 'under 150 bpm', notes: 'Easy zone' },
    { label: 'Recovery jog', pace: '> 6:45/km', hr: '< 125 bpm', notes: 'Full recovery' },
  ]

  return (
    <div style={{ padding: '16px', maxWidth: '800px', margin: '0 auto' }}>
      {/* Header */}
      <div
        style={{
          background: '#111118',
          border: '1px solid #2a2a3a',
          borderRadius: '6px',
          padding: '16px',
          marginBottom: '20px',
        }}
      >
        <div style={{ color: '#4ade80', fontSize: '14px', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '0.5px' }}>
          HR ZONES — LAB CONFIRMED
        </div>
        <div style={{ color: '#64748b', fontSize: '11px' }}>
          Focused Running lactate test · May 2024 · LT1: 156 bpm · LT2: 170 bpm · Max HR: 194 bpm (observed Sep 2026)
        </div>
      </div>

      {/* Zone cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
        {zones.map((z) => (
          <div
            key={z.name}
            style={{
              background: '#111118',
              border: `1px solid ${z.color}33`,
              borderLeft: `3px solid ${z.color}`,
              borderRadius: '6px',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '16px',
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ color: z.color, fontSize: '13px', fontWeight: 'bold', marginBottom: '3px' }}>
                {z.name}
              </div>
              <div style={{ color: '#94a3b8', fontSize: '11px' }}>{z.description}</div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ color: z.color, fontSize: '14px', fontWeight: 'bold' }}>{z.bpm} bpm</div>
              <div style={{ color: '#64748b', fontSize: '11px' }}>{z.pace}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Target paces table */}
      <div
        style={{
          background: '#111118',
          border: '1px solid #2a2a3a',
          borderRadius: '6px',
          padding: '16px',
          marginBottom: '20px',
        }}
      >
        <div style={{ color: '#94a3b8', fontSize: '11px', letterSpacing: '1px', marginBottom: '12px' }}>
          TARGET PACES
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #2a2a3a' }}>
              {['SESSION TYPE', 'TARGET PACE', 'TARGET HR', 'NOTES'].map((h) => (
                <th
                  key={h}
                  style={{
                    color: '#64748b',
                    fontSize: '10px',
                    letterSpacing: '0.5px',
                    textAlign: 'left',
                    padding: '4px 8px 8px 0',
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {targetPaces.map((p, i) => (
              <tr
                key={i}
                style={{ borderBottom: '1px solid #1a1a24' }}
              >
                <td style={{ color: '#e2e8f0', padding: '8px 8px 8px 0' }}>{p.label}</td>
                <td style={{ color: '#4ade80', padding: '8px 8px 8px 0', fontWeight: 'bold' }}>{p.pace}</td>
                <td style={{ color: '#fbbf24', padding: '8px 8px 8px 0' }}>{p.hr}</td>
                <td style={{ color: '#64748b', padding: '8px 8px 8px 0' }}>{p.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Key data */}
      <div
        style={{
          background: '#111118',
          border: '1px solid #2a2a3a',
          borderRadius: '6px',
          padding: '16px',
        }}
      >
        <div style={{ color: '#94a3b8', fontSize: '11px', letterSpacing: '1px', marginBottom: '12px' }}>
          ATHLETE DATA
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          {[
            { label: 'Max HR', value: '194 bpm' },
            { label: 'LT1', value: '156 bpm' },
            { label: 'LT2', value: '170 bpm' },
            { label: 'Easy ceiling', value: '150 bpm' },
            { label: 'Weight', value: '71.2 kg' },
            { label: 'Height', value: '178 cm' },
            { label: 'Age', value: '34' },
            { label: 'BMR', value: '1,734 kcal' },
            { label: 'Target', value: 'A goal · 3:10:00' },
          ].map((item) => (
            <div key={item.label}>
              <div style={{ color: '#64748b', fontSize: '9px', letterSpacing: '0.5px' }}>{item.label.toUpperCase()}</div>
              <div style={{ color: '#e2e8f0', fontSize: '13px', fontWeight: 'bold' }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

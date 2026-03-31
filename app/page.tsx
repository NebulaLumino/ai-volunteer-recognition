'use client';

import { useState } from 'react';

const ACCENT = 'hsl(225, 70%, 55%)';
const SYSTEM_PROMPT = `You are an expert volunteer management strategist and nonprofit engagement specialist. Generate a comprehensive volunteer recognition and retention strategy based on the user's input.

Include ALL of the following in clean markdown:

# VOLUNTEER RECOGNITION & RETENTION STRATEGY

## Executive Summary
Overview of current volunteer retention challenges and proposed recognition strategy.

## Volunteer Retention Analysis
Key statistics on volunteer turnover in nonprofits and what drives retention vs. departure. Analysis of common reasons volunteers leave.

## Recognition Philosophy
A framework for meaningful volunteer recognition:
- Extrinsic vs. intrinsic rewards
- Timeliness of recognition
- Personalization principles
- Peer recognition culture

## Tiered Recognition Program
Multi-tier recognition system:

### Tier 1: Ongoing Appreciation (All Volunteers)
- Welcome and onboarding recognition
- Regular thank-you practices
- Spot bonuses and small tokens
- Public acknowledgment

### Tier 2: Milestone Recognition (By Tenure)
Recognition at key milestones:
| Milestone | Recognition | Format |
- 1 month, 3 months, 6 months, 1 year, 2 years, 5 years, 10 years

### Tier 3: Superlative Awards (Annual)
Annual volunteer awards including:
- Volunteer of the Year
- Most Impactful Story
- Behind the Scenes Hero
- Rising Star
- Team Player

## Specific Recognition Tactics
Detailed descriptions of recognition tactics including:
- Handwritten thank-you notes (why and how)
- Volunteer appreciation events (types, frequency, budget)
- Social media recognition (how to do it well)
- Career references and professional development
- Small gifts and tokens of appreciation (with budget guidelines)
- Leadership opportunities as recognition

## Volunteer Retention Initiatives
Proactive strategies to retain volunteers:
- Regular check-ins and feedback loops
- Growth and development pathways
- Community building among volunteers
- Flexibility and accommodation practices
- Addressing burnout

## Volunteer Feedback System
How to collect and act on volunteer feedback:
- Survey timing and questions
- Exit interviews for departing volunteers
- Continuous improvement process

## Recognition Calendar
Annual recognition calendar showing recognition touchpoints throughout the year.

## Budget Estimate
Realistic budget for a comprehensive recognition program based on organization size.

Be warm, practical, and specific. Recognition should feel genuine, not transactional.`;

export default function VolunteerRecognitionPage() {
  const [orgName, setOrgName] = useState('');
  const [volunteerType, setVolunteerType] = useState('');
  const [volCount, setVolCount] = useState('');
  const [challenges, setChallenges] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Organization: ${orgName}\nVolunteer Program Type: ${volunteerType}\nNumber of Volunteers: ${volCount}\nRetention Challenges: ${challenges}\n\nGenerate a volunteer recognition and retention strategy.`,
          systemPrompt: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: ACCENT }}>🏆</div>
          <div>
            <h1 className="font-bold text-lg">Volunteer Recognition & Retention Generator</h1>
            <p className="text-xs text-gray-400">Appreciation Strategy & Retention Initiatives</p>
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Build Your Volunteer Retention Strategy</h2>
          <p className="text-gray-400">Describe volunteer demographics and program type — get a recognition strategy with appreciation tactics, milestone awards, and retention initiatives.</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Organization Name</label>
              <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="e.g. City Hospice Volunteers"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Number of Active Volunteers</label>
              <input type="text" value={volCount} onChange={(e) => setVolCount(e.target.value)} placeholder="e.g. 45 active volunteers"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Volunteer Program Type</label>
              <input type="text" value={volunteerType} onChange={(e) => setVolunteerType(e.target.value)} placeholder="e.g. Hospice care, disaster response, youth mentoring..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Retention Challenges — What's making volunteers leave or disengage?</label>
            <textarea value={challenges} onChange={(e) => setChallenges(e.target.value)} placeholder="Describe current challenges: e.g. High turnover after initial onboarding, volunteers feeling underutilized, lack of appreciation from staff, scheduling conflicts causing burnout, volunteers not seeing impact of their work..."
              rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <button type="submit" disabled={loading}
            className="w-full md:w-auto px-8 py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ background: ACCENT }}>
            {loading ? 'Generating Strategy...' : 'Generate Recognition Strategy'}
          </button>
          {error && <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-white">Generated Recognition Strategy</h3>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-xs px-3 py-1.5 rounded-md text-white" style={{ background: `${ACCENT}40` }}>Copy</button>
            </div>
            <div className="px-6 py-6">
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { questions } from './questions'

const catColors = {
  '数列': { color: '#7c3aed', bg: 'rgba(124,58,237,0.12)', border: 'rgba(124,58,237,0.3)' },
  '逻辑': { color: '#06b6d4', bg: 'rgba(6,182,212,0.12)', border: 'rgba(6,182,212,0.3)' },
  '类比': { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.3)' },
  '数学': { color: '#10b981', bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.3)' },
}

// ── Particles ──────────────────────────────────────────────────────────────
function Particles() {
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />
      {[...Array(14)].map((_, i) => (
        <div key={i} className="particle" style={{
          width: Math.random() * 4 + 1 + 'px',
          height: Math.random() * 4 + 1 + 'px',
          left: Math.random() * 100 + 'vw',
          background: Math.random() > 0.5 ? 'rgba(124,58,237,0.4)' : 'rgba(6,182,212,0.3)',
          animationDuration: Math.random() * 20 + 15 + 's',
          animationDelay: Math.random() * 20 + 's',
        }} />
      ))}
    </div>
  )
}

// ── Intro Screen ────────────────────────────────────────────────────────────
function IntroScreen({ onStart }) {
  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ textAlign: 'center' }}
    >
      <div className="logo">智力测评系统</div>
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.5, type: 'spring' }}
        style={{ fontSize: 'clamp(52px, 8vw, 80px)', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.03em', marginBottom: 8 }}
      >
        测测你的<br />
        <span style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          IQ
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ fontSize: 16, color: 'var(--muted)', margin: '0 auto 48px', lineHeight: 1.6, maxWidth: 480 }}
      >
        25道精选题目，涵盖数列推理、图形逻辑、词语类比与数学运算，约需 10 分钟完成。
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{ display: 'flex', gap: 16, marginBottom: 48, flexWrap: 'wrap', justifyContent: 'center' }}
      >
        {[['25', '题目数量'], ['~10', '分钟'], ['4', '题目类型']].map(([n, l]) => (
          <div key={l} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 24px', flex: '1 1 120px' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: 'var(--accent2)' }}>{n}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4, letterSpacing: '0.05em' }}>{l}</div>
          </div>
        ))}
      </motion.div>

      <motion.button
        className="btn btn-primary"
        onClick={onStart}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        style={{ fontSize: 17, padding: '16px 48px' }}
      >
        开始测试 →
      </motion.button>
    </motion.div>
  )
}

// ── Quiz Screen ─────────────────────────────────────────────────────────────
function QuizScreen({ currentQ, onAnswer, onNext, answered, selectedIdx, catScores }) {
  const q = questions[currentQ]
  const colors = catColors[q.cat]
  const letters = ['A', 'B', 'C', 'D']

  const getOptionStyle = (i) => {
    let base = {
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 14,
      padding: '18px 20px',
      cursor: answered ? 'default' : 'pointer',
      display: 'flex', alignItems: 'center', gap: 14,
      fontSize: 16, fontWeight: 600, color: 'var(--text)',
      transition: 'all 0.2s',
    }
    if (!answered) {
      base[':hover'] = { borderColor: 'var(--accent)', background: 'rgba(124,58,237,0.08)', transform: 'translateY(-1px)' }
    }
    if (answered && i === q.ans) {
      base.borderColor = 'var(--correct)'
      base.background = 'rgba(16,185,129,0.1)'
    }
    if (answered && i === selectedIdx && i !== q.ans) {
      base.borderColor = 'var(--wrong)'
      base.background = 'rgba(239,68,68,0.1)'
    }
    return base
  }

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, width: '100%' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: 'var(--muted)' }}>
          题目 <span style={{ color: 'var(--text)', fontWeight: 700 }}>{currentQ + 1}</span> / {questions.length}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 16px' }}>
          <span>⏱</span>
          <Timer />
        </div>
      </div>

      {/* Progress */}
      <div style={{ width: '100%', height: 3, background: 'var(--border)', borderRadius: 99, marginBottom: 28, overflow: 'hidden' }}>
        <motion.div
          style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent), var(--accent2))', borderRadius: 99, boxShadow: '0 0 8px var(--glow)' }}
          initial={{ width: 0 }}
          animate={{ width: `${(currentQ / questions.length) * 100}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      {/* Category */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase',
        color: colors.color, background: colors.bg, border: `1px solid ${colors.border}`,
        borderRadius: 6, padding: '5px 12px', marginBottom: 20,
      }}>
        {q.cat === '数列' && '🔢'}{q.cat === '逻辑' && '🧩'}{q.cat === '类比' && '🔤'}{q.cat === '数学' && '🧮'} {q.cat}
      </div>

      {/* Question Card */}
      <motion.div
        key={currentQ}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 20, padding: 32, marginBottom: 20, width: '100%', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${colors.color}, var(--accent2))`, opacity: 0.6 }} />
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: 'var(--muted)', marginBottom: 10, letterSpacing: '0.1em' }}>
          Q{String(currentQ + 1).padStart(2, '0')}
        </div>
        <div style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.55, marginBottom: q.seq ? 16 : 0 }}>{q.q}</div>
        {q.seq && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            {q.seq.map((v, i) => (
              <>
                <div key={i} style={{
                  background: 'var(--surface)', border: `1px solid ${v === '?' ? colors.color : 'var(--border)'}`,
                  borderRadius: 10, padding: '10px 18px', fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700,
                  color: v === '?' ? colors.color : 'var(--accent2)',
                  minWidth: 52, textAlign: 'center',
                }}>
                  {v}
                </div>
                {i < q.seq.length - 1 && <span style={{ color: 'var(--muted)', fontSize: 16 }}>→</span>}
              </>
            ))}
          </div>
        )}
      </motion.div>

      {/* Options */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, width: '100%' }}>
        <AnimatePresence mode="wait">
          {q.opts.map((opt, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => !answered && onAnswer(i)}
              style={{
                ...getOptionStyle(i),
                cursor: answered ? 'default' : 'pointer',
                position: 'relative',
              }}
              whileHover={!answered ? { y: -2, borderColor: 'var(--accent)', background: 'rgba(124,58,237,0.08)' } : {}}
            >
              <span style={{
                fontFamily: "'Space Mono', monospace", fontSize: 12, color: 'var(--muted)',
                background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 6,
                width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                ...(answered && i === q.ans ? { background: 'var(--correct)', color: 'white', borderColor: 'var(--correct)' } : {}),
                ...(answered && i === selectedIdx && i !== q.ans ? { background: 'var(--wrong)', color: 'white', borderColor: 'var(--wrong)' } : {}),
              }}>
                {letters[i]}
              </span>
              <span>{opt}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0 }}
            style={{
              marginTop: 16, padding: '13px 20px', borderRadius: 10,
              ...(selectedIdx === q.ans
                ? { background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: 'var(--correct)' }
                : { background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5' }),
              display: 'flex', alignItems: 'center', gap: 10, fontSize: 14,
            }}
          >
            {selectedIdx === q.ans ? '✓ 回答正确！' : `✗ 答错了，正确答案是 ${letters[q.ans]}`}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next Button */}
      <AnimatePresence>
        {answered && (
          <motion.button
            className="btn btn-secondary"
            onClick={onNext}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            whileHover={{ borderColor: 'var(--accent)', background: 'rgba(124,58,237,0.08)' }}
            style={{ width: '100%', marginTop: 16, justifyContent: 'center', fontSize: 15 }}
          >
            {currentQ < questions.length - 1 ? '下一题 →' : '查看结果 →'}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ── Timer ───────────────────────────────────────────────────────────────────
function Timer() {
  const [elapsed, setElapsed] = useState(0)
  const startRef = useRef(Date.now())
  const [mins, setMins] = useState('00')
  const [secs, setSecs] = useState('00')

  useEffect(() => {
    const iv = setInterval(() => {
      const e = Math.floor((Date.now() - startRef.current) / 1000)
      setMins(String(Math.floor(e / 60)).padStart(2, '0'))
      setSecs(String(e % 60).padStart(2, '0'))
    }, 1000)
    return () => clearInterval(iv)
  }, [])

  return <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 14, color: 'var(--accent3)' }}>{mins}:{secs}</span>
}

// ── Result Screen ────────────────────────────────────────────────────────────
function ResultScreen({ score, catScores, elapsed, onRestart }) {
  const accuracy = score / questions.length
  const timeBonus = Math.max(0, 1 - elapsed / 900)
  const rawScore = accuracy * 0.85 + timeBonus * 0.15
  const iq = Math.round(70 + rawScore * 80)

  const tiers = [
    { min: 145, tier: '天才级', desc: '极为罕见的智力水平，属于人类顶尖0.1%。逻辑推理与抽象思维能力卓越。', color: '#f59e0b' },
    { min: 130, tier: '高度优秀', desc: '智力水平显著高于平均，属于前2%。具备出色的分析与解决复杂问题的能力。', color: '#7c3aed' },
    { min: 115, tier: '优秀', desc: '高于平均水平，属于前16%。思维敏捷，学习能力强，善于发现规律。', color: '#06b6d4' },
    { min: 100, tier: '平均偏上', desc: '略高于人群平均水平。具备良好的逻辑思维和学习能力。', color: '#10b981' },
    { min: 85,  tier: '平均水平', desc: '处于人群平均范围内。通过练习可以显著提升各项认知能力。', color: '#64748b' },
    { min: 0,   tier: '有待提升', desc: '本次测试结果偏低，建议多做逻辑训练和数学练习，能力可以显著提升。', color: '#ef4444' },
  ]
  const info = tiers.find(t => iq >= t.min)

  const circumference = 2 * Math.PI * 80
  const pct = Math.min(Math.max((iq - 70) / 80, 0), 1)

  const fmt = (s) => s < 60 ? `${s}s` : `${Math.floor(s/60)}m${s%60}s`

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ textAlign: 'center' }}
    >
      <div className="logo">测评完成</div>

      {/* IQ Ring */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
        style={{ position: 'relative', display: 'inline-block', margin: '24px 0' }}
      >
        <svg width="200" height="200" viewBox="0 0 180 180">
          <defs>
            <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed"/>
              <stop offset="100%" stopColor="#06b6d4"/>
            </linearGradient>
          </defs>
          <circle cx="90" cy="90" r="80" fill="none" stroke="var(--border)" strokeWidth="8" strokeLinecap="round" />
          <motion.circle
            cx="90" cy="90" r="80" fill="none" stroke="url(#g)" strokeWidth="8" strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference * (1 - pct) }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
          />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ fontFamily: "'Space Mono', monospace", fontSize: 52, fontWeight: 700, background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}
          >
            {iq}
          </motion.div>
          <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 4 }}>IQ 分数</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        style={{ fontSize: 26, fontWeight: 800, marginBottom: 8, color: info.color }}
      >
        {info.tier}
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{ fontSize: 15, color: 'var(--muted)', maxWidth: 400, margin: '0 auto 36px', lineHeight: 1.7 }}
      >
        {info.desc}
      </motion.p>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 36, width: '100%' }}
      >
        {[
          [score + '/' + questions.length, '答对题数', 'var(--correct)'],
          [Math.round(accuracy * 100) + '%', '正确率', 'var(--accent2)'],
          [fmt(elapsed), '用时', 'var(--accent3)'],
        ].map(([v, l, c]) => (
          <div key={l} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 12px' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 24, fontWeight: 700, color: c, marginBottom: 4 }}>{v}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.05em' }}>{l}</div>
          </div>
        ))}
      </motion.div>

      {/* Category Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 24, marginBottom: 32, width: '100%', textAlign: 'left' }}
      >
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 18 }}>
          分类得分
        </div>
        {Object.entries(catScores).map(([cat, { c, t }]) => {
          const pct = t > 0 ? Math.round(c / t * 100) : 0
          const col = catColors[cat]?.color || '#7c3aed'
          return (
            <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 600, width: 76, flexShrink: 0 }}>
                {cat === '数列' && '🔢'}{cat === '逻辑' && '🧩'}{cat === '类比' && '🔤'}{cat === '数学' && '🧮'}{' '}
                {cat}
              </div>
              <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: pct + '%' }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 1.1 }}
                  style={{ height: '100%', background: col, borderRadius: 99 }}
                />
              </div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: 'var(--muted)', width: 36, textAlign: 'right', flexShrink: 0 }}>
                {c}/{t}
              </div>
            </div>
          )
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}
      >
        <button className="btn btn-secondary" onClick={onRestart}>重新测试</button>
        <button
          className="btn btn-primary"
          onClick={() => {
            const text = `我刚完成了IQ智力测评！\n🧠 IQ分数：${iq}\n🏆 等级：${info.tier}\n✅ 正确率：${Math.round(accuracy*100)}%\n快来测测你的IQ！`
            navigator.clipboard?.writeText(text).then(() => alert('结果已复制到剪贴板！'))
          }}
        >
          分享结果
        </button>
      </motion.div>
    </motion.div>
  )
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('intro')
  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selectedIdx, setSelectedIdx] = useState(null)
  const [elapsed, setElapsed] = useState(0)
  const startRef = useRef(null)
  const [catScores, setCatScores] = useState({ '数列': {c:0,t:0}, '逻辑': {c:0,t:0}, '类比': {c:0,t:0}, '数学': {c:0,t:0} })

  const handleStart = () => {
    setCurrentQ(0); setScore(0); setAnswered(false); setSelectedIdx(null)
    setCatScores({ '数列': {c:0,t:0}, '逻辑': {c:0,t:0}, '类比': {c:0,t:0}, '数学': {c:0,t:0} })
    startRef.current = Date.now()
    setScreen('quiz')
  }

  const handleAnswer = (idx) => {
    if (answered) return
    setAnswered(true)
    setSelectedIdx(idx)
    const q = questions[currentQ]
    const isCorrect = idx === q.ans
    setCatScores(prev => ({
      ...prev,
      [q.cat]: {
        c: prev[q.cat].c + (isCorrect ? 1 : 0),
        t: prev[q.cat].t + 1,
      }
    }))
    if (isCorrect) setScore(s => s + 1)
  }

  const handleNext = () => {
    if (currentQ >= questions.length - 1) {
      setElapsed(Math.floor((Date.now() - startRef.current) / 1000))
      setScreen('result')
    } else {
      setCurrentQ(q => q + 1)
      setAnswered(false)
      setSelectedIdx(null)
    }
  }

  return (
    <>
      <Particles />
      <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;700;800&display=swap" rel="stylesheet" />
      {screen === 'intro' && <IntroScreen onStart={handleStart} />}
      {screen === 'quiz' && (
        <QuizScreen
          currentQ={currentQ}
          onAnswer={handleAnswer}
          onNext={handleNext}
          answered={answered}
          selectedIdx={selectedIdx}
          catScores={catScores}
        />
      )}
      {screen === 'result' && <ResultScreen score={score} catScores={catScores} elapsed={elapsed} onRestart={() => setScreen('intro')} />}
    </>
  )
}

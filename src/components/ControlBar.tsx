import { BITE_WINDOW_MS, type Phase } from '../game/constants'
import { FISH, RARITY, type FishId } from '../game/fish'
import type { GameApi } from '../game/types'
import { ArrowIcon, FishIcon, HookIcon, SparkIcon } from './Icons'

interface ControlBarProps {
  game: GameApi
  onOpenCollection: () => void
}

type StatusCopy = {
  tag: string
  title: string
  hint: string
  tone: 'calm' | 'good' | 'warn' | 'bad'
}

const COPY: Record<Phase, StatusCopy> = {
  intro: {
    tag: 'SIAP',
    title: 'Danau menanti',
    hint: 'Mulai permainan untuk melempar pancing pertamamu.',
    tone: 'calm',
  },
  ready: {
    tag: 'SIAP',
    title: 'Siap melempar?',
    hint: 'Tahan tombol untuk mengisi tenaga, lalu lepaskan. Lemparan penuh membuka peluang ikan langka.',
    tone: 'calm',
  },
  charging: {
    tag: 'TENAGA',
    title: 'Isi tenaga lemparan',
    hint: 'Semakin penuh bar, semakin jauh bobber melayang. Lepas saat pas!',
    tone: 'good',
  },
  casting: {
    tag: 'MELAYANG',
    title: 'Umpan melayang…',
    hint: 'Bobber sedang menuju titik jatuh di danau.',
    tone: 'calm',
  },
  waiting: {
    tag: 'MENUNGGU',
    title: 'Menunggu gigitan…',
    hint: 'Jangan berkedip. Riak kecil di sekitar bobber tanda ikan mendekat.',
    tone: 'calm',
  },
  bite: {
    tag: 'GIGITAN!',
    title: 'IKAN MENGGIGIT!',
    hint: 'Sentak sekarang sebelum waktu habis. Ikan bisa kabur!',
    tone: 'bad',
  },
  reeling: {
    tag: 'TARIK',
    title: 'Gulung pancing!',
    hint: 'Tahan untuk menarik ikan. Lepas saat tegangan tali mendekati merah.',
    tone: 'warn',
  },
  caught: {
    tag: 'DAPAT!',
    title: 'Ikan berhasil diangkat!',
    hint: 'Poin sudah masuk. Siap lempar lagi?',
    tone: 'good',
  },
  escaped: {
    tag: 'LEPAS',
    title: 'Ikan kabur…',
    hint: 'Sentakan terlalu lambat. Coba lagi dengan refleks lebih cepat.',
    tone: 'bad',
  },
  snapped: {
    tag: 'PUTUS',
    title: 'Tali pancing putus!',
    hint: 'Tegangan terlalu tinggi. Lepaskan tali lebih sering saat menarik.',
    tone: 'bad',
  },
}

const BUTTON_LABEL: Record<Phase, string> = {
  intro: 'MULAI DULU',
  ready: 'LEMPAR PANCING',
  charging: 'LEPASKAN!',
  casting: 'MELAYANG…',
  waiting: 'TUNGGU GIGITAN…',
  bite: 'SENTAK!',
  reeling: 'TAHAN UNTUK TARIK',
  caught: 'DAPAT!',
  escaped: 'IKAN LEPAS',
  snapped: 'TALI PUTUS',
}

const BUTTON_SUB: Partial<Record<Phase, string>> = {
  ready: 'tahan untuk isi tenaga',
  charging: 'lepas untuk melempar',
  waiting: 'sabar…',
  bite: 'klik / spasi sekarang',
  reeling: 'lepas untuk kendurkan tali',
}

function percent(value: number): string {
  return `${Math.round(value)}%`
}

export function ControlBar({ game, onOpenCollection }: ControlBarProps) {
  const { phase, power, progress, tension, holding, save } = game
  const copy = COPY[phase]
  const actionEnabled = ['ready', 'charging', 'bite', 'reeling'].includes(phase)
  const collectionTotal = FISH.reduce(
    (sum, fish) => sum + (save.collection[fish.id as FishId] ?? 0),
    0,
  )

  const displayPower =
    phase === 'charging' || phase === 'waiting' || phase === 'casting'
      ? power * 100
      : phase === 'ready'
        ? 0
        : phase === 'reeling' || phase === 'caught'
          ? power * 100
          : 0

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!actionEnabled) return
    event.preventDefault()
    event.currentTarget.setPointerCapture?.(event.pointerId)
    game.pressStart()
  }

  const onPointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault()
    game.pressEnd()
  }

  return (
    <section className="controlbar" aria-label="Kontrol memancing">
      <div className={`status-panel tone-${copy.tone}`}>
        <span className="phase-tag">
          <span className="phase-dot" />
          {copy.tag}
        </span>
        <h2 className="status-title">{copy.title}</h2>
        <p className="status-hint">{copy.hint}</p>
        <div className="status-tip">
          <SparkIcon />
          <span>
            {phase === 'reeling'
              ? 'Tegangan aman di bawah 75%.'
              : phase === 'ready'
                ? 'Ikan langka lebih sering di lemparan jauh.'
                : 'Poin ditentukan jenis & bobot ikan.'}
          </span>
        </div>
      </div>

      <div className="action-panel">
        <div className="meters">
          {phase === 'reeling' ? (
            <>
              <div className="meter">
                <div className="meter-head">
                  <span>
                    <FishIcon /> Jarak ikan
                  </span>
                  <strong>{percent(progress)}</strong>
                </div>
                <div className="meter-track">
                  <div
                    className="meter-fill fill-progress"
                    style={{ width: `${progress}%` }}
                  />
                  <span className="meter-shine" />
                </div>
              </div>
              <div className={`meter ${tension > 74 ? 'is-danger' : ''}`}>
                <div className="meter-head">
                  <span>
                    <HookIcon /> Tegangan tali
                  </span>
                  <strong>{percent(tension)}</strong>
                </div>
                <div className="meter-track">
                  <div
                    className="meter-fill fill-tension"
                    style={{ width: `${Math.min(100, tension)}%` }}
                  />
                  <span className="meter-danger-mark" title="Zona bahaya" />
                </div>
              </div>
            </>
          ) : phase === 'bite' ? (
            <div className="reaction-meter">
              <div className="meter-head">
                <span>
                  <SparkIcon /> Waktu sentak
                </span>
                <strong>SEKARANG!</strong>
              </div>
              <div className="meter-track">
                <div
                  className="meter-fill fill-reaction"
                  style={{ animationDuration: `${BITE_WINDOW_MS}ms` }}
                  key={`bite-${game.fx.splash}`}
                />
              </div>
            </div>
          ) : (
            <div className="meter">
              <div className="meter-head">
                <span>
                  <HookIcon /> Tenaga lemparan
                </span>
                <strong>
                  {phase === 'ready' || phase === 'intro'
                    ? 'TAHAN'
                    : percent(displayPower)}
                </strong>
              </div>
              <div className="meter-track">
                <div
                  className="meter-fill fill-power"
                  style={{ width: `${displayPower}%` }}
                />
                <span className="meter-threshold" title="Zona ikan langka" />
                <span className="meter-threshold-label">zona langka</span>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className={`action-button phase-${phase} ${holding ? 'is-holding' : ''}`}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onLostPointerCapture={onPointerUp}
          onContextMenu={(event) => event.preventDefault()}
          disabled={!actionEnabled}
          aria-pressed={holding}
          aria-label={BUTTON_LABEL[phase]}
        >
          <span className="action-label">{BUTTON_LABEL[phase]}</span>
          <span className="action-sub">
            {BUTTON_SUB[phase] ?? (actionEnabled ? 'tekan & tahan' : 'bersiap…')}
          </span>
          <kbd className="action-key">SPASI</kbd>
        </button>
      </div>

      <div className="collection-panel">
        <div className="collection-head">
          <div>
            <span className="collection-kicker">Koleksi</span>
            <strong>
              {collectionTotal}/{FISH.length} spesies
            </strong>
          </div>
          <button type="button" className="text-button" onClick={onOpenCollection}>
            Semua <ArrowIcon />
          </button>
        </div>
        <ul className="collection-chips">
          {FISH.map((fish) => {
            const count = save.collection[fish.id as FishId] ?? 0
            return (
              <li key={fish.id}>
                <button
                  type="button"
                  className={`fish-chip ${count > 0 ? 'is-found' : ''} rarity-${fish.rarity}`}
                  onClick={onOpenCollection}
                  title={`${fish.name} — ${RARITY[fish.rarity].label}`}
                  aria-label={`${fish.name}, tertangkap ${count} kali`}
                >
                  <img src={fish.image} alt="" />
                  <span className="fish-chip-count">{count > 0 ? `×${count}` : '?'}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="collection-note">
          {save.muted ? 'Suara mati' : 'Suara aktif'} · progres tersimpan
        </p>
      </div>
    </section>
  )
}

import { formatNumber, type SaveData } from '../game/save'
import {
  BobberIcon,
  BookIcon,
  CoinIcon,
  FishIcon,
  QuestionIcon,
  SoundOffIcon,
  SoundOnIcon,
  TrophyIcon,
} from './Icons'

interface HudProps {
  save: SaveData
  onToggleMute: () => void
  onOpenCollection: () => void
  onOpenHelp: () => void
}

export function Hud({ save, onToggleMute, onOpenCollection, onOpenHelp }: HudProps) {
  return (
    <header className="hud">
      <div className="brand">
        <span className="brand-badge" aria-hidden="true">
          <BobberIcon />
        </span>
        <div className="brand-text">
          <h1>Mancing Mania</h1>
          <p>Danau Senja</p>
        </div>
      </div>

      <dl className="stats" aria-label="Statistik pemancing">
        <div className="stat stat-points">
          <CoinIcon className="stat-icon" />
          <div>
            <dt>Poin</dt>
            <dd key={save.points}>{formatNumber(save.points)}</dd>
          </div>
        </div>
        <div className="stat stat-best">
          <TrophyIcon className="stat-icon" />
          <div>
            <dt>Rekor</dt>
            <dd key={save.bestCatch}>{formatNumber(save.bestCatch)}</dd>
          </div>
        </div>
        <div className="stat stat-catches">
          <FishIcon className="stat-icon" />
          <div>
            <dt>Tangkapan</dt>
            <dd>{formatNumber(save.totalCatches)}</dd>
          </div>
        </div>
      </dl>

      <div className="hud-actions">
        <button
          type="button"
          className="icon-button"
          onClick={onToggleMute}
          aria-label={save.muted ? 'Nyalakan suara' : 'Matikan suara'}
          title={save.muted ? 'Nyalakan suara' : 'Matikan suara'}
        >
          {save.muted ? <SoundOffIcon /> : <SoundOnIcon />}
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={onOpenCollection}
          aria-label="Buka koleksi ikan"
          title="Koleksi ikan"
        >
          <BookIcon />
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={onOpenHelp}
          aria-label="Cara bermain"
          title="Cara bermain"
        >
          <QuestionIcon />
        </button>
      </div>
    </header>
  )
}

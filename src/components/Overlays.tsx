import type { Result } from '../game/constants'
import { FISH, fishById, RARITY } from '../game/fish'
import { ArrowIcon, SparkIcon, StarIcon } from './Icons'

interface StartOverlayProps {
  onStart: () => void
}

export function StartOverlay({ onStart }: StartOverlayProps) {
  return (
    <div className="overlay start-overlay">
      <div className="start-card">
        <div className="start-kicker">
          <span />
          PETUALANGAN MEMANCING
          <span />
        </div>
        <h1 className="start-title">
          Mancing <em>Mania</em>
        </h1>
        <p className="start-lead">
          Lempar, tunggu, sentak, lalu tarik! Kumpulkan lima spesies ikan di danau
          senja yang tenang.
        </p>

        <div className="start-fishline" aria-hidden="true">
          {FISH.map((fish, index) => (
            <img
              key={fish.id}
              src={fish.image}
              alt=""
              style={{ animationDelay: `${index * 0.35}s` }}
            />
          ))}
        </div>

        <ol className="steps">
          <li>
            <span className="step-num">1</span>
            <strong>Tahan & lepas</strong>
            <small>Isi tenaga, lempar sejauh mungkin.</small>
          </li>
          <li>
            <span className="step-num">2</span>
            <strong>Sentak!</strong>
            <small>Saat tanda “!” muncul di atas bobber.</small>
          </li>
          <li>
            <span className="step-num">3</span>
            <strong>Tarik & kendurkan</strong>
            <small>Tahan untuk menarik, lepas saat tali tegang.</small>
          </li>
        </ol>

        <button type="button" className="btn btn-primary btn-large" onClick={onStart}>
          Mulai Mancing
          <ArrowIcon />
        </button>
        <p className="start-foot">
          Tekan <kbd>Spasi</kbd> untuk mulai · progres otomatis tersimpan
        </p>
      </div>
    </div>
  )
}

interface ResultOverlayProps {
  result: Result
  onAgain: () => void
}

export function ResultOverlay({ result, onAgain }: ResultOverlayProps) {
  const fish = fishById[result.fish]
  const rarity = RARITY[fish.rarity]
  const isCatch = result.kind === 'catch'

  return (
    <div className={`overlay result-overlay ${isCatch ? 'is-catch' : 'is-loss'}`}>
      <div className={`result-card rarity-${fish.rarity}`}>
        <span className="result-tag">
          {isCatch ? 'TANGKAPAN BARU' : result.kind === 'snap' ? 'TALI PUTUS' : 'IKAN LEPAS'}
        </span>
        {isCatch && result.isBest ? (
          <span className="record-badge">
            <SparkIcon /> REKOR BARU!
          </span>
        ) : null}

        <div className={`result-fish ${isCatch ? 'is-caught' : 'is-lost'}`}>
          <span className="fish-halo" />
          <span className="fish-halo fish-halo-two" />
          <img src={fish.image} alt={fish.name} />
        </div>

        <h2>{isCatch ? fish.name : result.title}</h2>
        <div className="result-meta">
          <span className={`rarity-badge rarity-${fish.rarity}`}>
            {rarity.label}
            <span className="rarity-stars" aria-label={`${rarity.stars} bintang`}>
              {Array.from({ length: 4 }, (_, index) => (
                <StarIcon
                  key={index}
                  className={index < rarity.stars ? 'star-on' : 'star-off'}
                />
              ))}
            </span>
          </span>
          {isCatch ? <span className="weight-badge">{result.kg.toFixed(1)} kg</span> : null}
        </div>

        {isCatch ? (
          <div className="result-points">
            <strong>+{result.points}</strong>
            <span>poin</span>
          </div>
        ) : (
          <p className="result-reason">{result.reason}</p>
        )}

        <p className="result-desc">
          {isCatch
            ? fish.hint
            : `${fish.name} hampir tertangkap. ${result.kind === 'snap' ? 'Kendurkan tali saat tegangan tinggi.' : 'Sentak lebih cepat saat bobber tenggelam.'}`}
        </p>

        <button type="button" className="btn btn-primary btn-large" onClick={onAgain} autoFocus>
          Mancing Lagi
          <ArrowIcon />
        </button>
        <p className="result-foot">
          Tekan <kbd>Spasi</kbd> untuk lanjut
        </p>
      </div>
    </div>
  )
}

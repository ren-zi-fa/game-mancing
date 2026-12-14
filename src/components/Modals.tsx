import { useState } from 'react'
import { FISH, RARITY } from '../game/fish'
import { formatNumber, type SaveData } from '../game/save'
import {
  CoinIcon,
  CloseIcon,
  FishIcon,
  HookIcon,
  SparkIcon,
  TrophyIcon,
} from './Icons'

interface ModalProps {
  save: SaveData
  onClose: () => void
  onResetData: () => void
}

function ModalShell({
  children,
  title,
  kicker,
  onClose,
  footer,
}: {
  children: React.ReactNode
  title: string
  kicker: string
  onClose: () => void
  footer: React.ReactNode
}) {
  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="modal-card" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <div>
            <span className="modal-kicker">{kicker}</span>
            <h2>{title}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Tutup">
            <CloseIcon />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-foot">{footer}</div>
      </div>
    </div>
  )
}

export function CollectionModal({ save, onClose, onResetData }: ModalProps) {
  const found = FISH.filter((fish) => (save.collection[fish.id] ?? 0) > 0).length
  const totalCaught = FISH.reduce((sum, fish) => sum + (save.collection[fish.id] ?? 0), 0)

  return (
    <ModalShell
      kicker="Buku catatan"
      title="Koleksi Ikan"
      onClose={onClose}
      footer={
        <>
          <div className="modal-danger">
            <span>Ingin mulai dari nol?</span>
            <ResetButton onResetData={onResetData} />
          </div>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Tutup
          </button>
        </>
      }
    >
      <div className="collection-summary">
        <div>
          <span>Spesies ditemukan</span>
          <strong>
            {found}
            <small>/{FISH.length}</small>
          </strong>
        </div>
        <div>
          <span>Total tangkapan</span>
          <strong>{formatNumber(totalCaught)}</strong>
        </div>
        <div>
          <span>Rekor satu ikan</span>
          <strong>{formatNumber(save.bestCatch)}</strong>
        </div>
      </div>

      <ul className="collection-list">
        {FISH.map((fish) => {
          const count = save.collection[fish.id] ?? 0
          const rarity = RARITY[fish.rarity]
          return (
            <li
              key={fish.id}
              className={`collection-item rarity-${fish.rarity} ${count > 0 ? 'is-found' : 'is-locked'}`}
            >
              <div className="collection-thumb">
                <img src={fish.image} alt={count > 0 ? fish.name : ''} />
                {count === 0 ? <span className="lock-mark">?</span> : null}
              </div>
              <div className="collection-copy">
                <div className="collection-name">
                  <h3>{count > 0 ? fish.name : '???'}</h3>
                  <span className={`rarity-badge rarity-${fish.rarity}`}>{rarity.label}</span>
                </div>
                <p>{count > 0 ? fish.hint : 'Belum tertangkap. Coba lempar lebih jauh!'}</p>
                <div className="collection-stats">
                  <span>
                    <CoinIcon /> dasar {fish.basePoints} poin
                  </span>
                  <span>
                    <FishIcon /> {count > 0 ? `${count}× tertangkap` : 'belum ada'}
                  </span>
                  <span>
                    <TrophyIcon /> {fish.minKg}–{fish.maxKg} kg
                  </span>
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <p className="modal-note">
        Poin satu tangkapan = poin dasar spesies × bobot ikan. Ikan yang lebih berat
        memberi bonus poin lebih besar.
      </p>
    </ModalShell>
  )
}

function ResetButton({ onResetData }: { onResetData: () => void }) {
  const [confirming, setConfirming] = useState(false)

  if (!confirming) {
    return (
      <button type="button" className="text-button danger" onClick={() => setConfirming(true)}>
        Hapus semua progres
      </button>
    )
  }

  return (
    <span className="reset-confirm">
      <button
        type="button"
        className="text-button danger"
        onClick={() => {
          onResetData()
          setConfirming(false)
        }}
      >
        Ya, hapus!
      </button>
      <button type="button" className="text-button" onClick={() => setConfirming(false)}>
        Batal
      </button>
    </span>
  )
}

export function HelpModal({ save, onClose, onResetData }: ModalProps) {
  return (
    <ModalShell
      kicker="Panduan pemancing"
      title="Cara Bermain"
      onClose={onClose}
      footer={
        <>
          <div className="modal-danger">
            <span>Progres tersimpan di perangkat ini.</span>
            <ResetButton onResetData={onResetData} />
          </div>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Siap, Mancing!
            <HookIcon />
          </button>
        </>
      }
    >
      <ol className="help-steps">
        <li>
          <span className="help-num">1</span>
          <div>
            <h3>Lempar pancing</h3>
            <p>
              Tahan tombol aksi (atau <kbd>Spasi</kbd>) sampai bar tenaga penuh, lalu
              lepaskan. Lemparan yang lebih jauh memberi peluang lebih besar untuk ikan
              langka.
            </p>
          </div>
        </li>
        <li>
          <span className="help-num">2</span>
          <div>
            <h3>Tunggu gigitan</h3>
            <p>
              Bobber akan mengapung dan sesekali beriak. Tenang dulu — jangan sentak
              sebelum ada tanda seru besar “!” di atas bobber.
            </p>
          </div>
        </li>
        <li>
          <span className="help-num">3</span>
          <div>
            <h3>Sentak tepat waktu</h3>
            <p>
              Saat ikan menggigit, bar waktu mulai menipis. Tekan tombol atau{' '}
              <kbd>Spasi</kbd> sebelum bar habis. Kalau telat, ikan memberi satu
              kesempatan lagi sebelum kabur.
            </p>
          </div>
        </li>
        <li>
          <span className="help-num">4</span>
          <div>
            <h3>Tarik tanpa putus</h3>
            <p>
              Tahan tombol untuk menambah jarak tarikan. Semakin lama menahan, tegangan
              tali meningkat. Lepaskan sebentar saat tegangan tinggi, lalu tarik lagi.
              Jika tegangan penuh, tali putus!
            </p>
          </div>
        </li>
      </ol>

      <div className="help-grid">
        <div>
          <CoinIcon />
          <h4>Poin</h4>
          <p>Dasar spesies × bobot ikan. Ikan epik bisa memberi 100+ poin.</p>
        </div>
        <div>
          <FishIcon />
          <h4>5 Spesies</h4>
          <p>Mas, Torut, Buntal, Koi, dan Piranha. Lengkapi koleksimu!</p>
        </div>
        <div>
          <TrophyIcon />
          <h4>Rekor</h4>
          <p>Poin tertinggi dari satu ikan tersimpan otomatis.</p>
        </div>
      </div>

      <div className="help-note">
        <SparkIcon />
        <p>
          Tips: saat tegangan di atas 75%, lepaskan tombol sejenak. Tarikan ikan bisa
          datang tiba-tiba dan langsung menambah tegangan.
        </p>
      </div>

      <div className="help-shortcuts">
        <span>
          <kbd>Spasi</kbd> aksi / lempar / tarik
        </span>
        <span>
          <kbd>Esc</kbd> tutup jendela
        </span>
        <span>{save.muted ? 'Suara sedang mati' : 'Suara aktif'}</span>
      </div>
    </ModalShell>
  )
}

import './App.css'
import { CollectionModal, HelpModal } from './components/Modals'
import { ControlBar } from './components/ControlBar'
import { Hud } from './components/Hud'
import { ResultOverlay, StartOverlay } from './components/Overlays'
import { Scene } from './components/Scene'
import { useFishingGame } from './game/useFishingGame'

function App() {
  const game = useFishingGame()

  return (
    <div className="app-shell">
      <div className="game-card">
        <Hud
          save={game.save}
          onToggleMute={game.toggleMute}
          onOpenCollection={() => game.openView('collection')}
          onOpenHelp={() => game.openView('help')}
        />
        <Scene game={game} />
        <ControlBar game={game} onOpenCollection={() => game.openView('collection')} />
        <footer className="game-footer">
          <span>
            <kbd>Spasi</kbd> aksi · <kbd>Esc</kbd> tutup
          </span>
          <span className="footer-tip">
            Tahan untuk tarik · lepas untuk kendurkan tali
          </span>
          <span className="footer-brand">DANAU SENJA · v1.0</span>
        </footer>
      </div>

      {game.phase === 'intro' ? <StartOverlay onStart={game.startGame} /> : null}
      {game.result ? <ResultOverlay result={game.result} onAgain={game.again} /> : null}
      {game.view === 'collection' ? (
        <CollectionModal
          save={game.save}
          onClose={game.closeView}
          onResetData={game.resetData}
        />
      ) : null}
      {game.view === 'help' ? (
        <HelpModal
          save={game.save}
          onClose={game.closeView}
          onResetData={game.resetData}
        />
      ) : null}
    </div>
  )
}

export default App

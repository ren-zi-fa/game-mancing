import { CHAR } from '../game/constants'
import type { GameApi } from '../game/types'
import { Backdrop, WaterFront } from './Backdrop'
import { Rig } from './Rig'

interface SceneProps {
  game: GameApi
}

export function Scene({ game }: SceneProps) {
  return (
    <div className={`scene phase-${game.phase}`}>
      <Backdrop />

      <div className="char-stage">
        <div
          className={`char-shake ${game.fx.shake > 0 ? 'is-shaking' : ''}`}
          key={`shake-${game.fx.shake}`}
        >
          <div className="char-bob">
            <img
              key={game.pose}
              className="char-img"
              src={CHAR.sources[game.pose]}
              alt=""
              draggable={false}
            />
          </div>
        </div>
        <Rig
          phase={game.phase}
          pose={game.pose}
          bobber={game.bobber}
          tension={game.tension}
          progress={game.progress}
          activeFish={game.activeFish}
          fx={game.fx}
        />
      </div>

      <WaterFront />

      <div className="scene-glow" aria-hidden="true" />

      {game.toast ? (
        <div className="score-toast" key={game.toast.key}>
          <strong>+{game.toast.points}</strong>
          <span>poin</span>
          <small>{game.toast.name}</small>
        </div>
      ) : null}
    </div>
  )
}

import type { CSSProperties } from 'react'
import type { Cell } from '../types'
import blueCircle from '../assets/blue-circle.png'
import redX from '../assets/red-x.png'

interface BoxProps {
  value: Cell
  onClick: () => void
}

function Box({ value, onClick }: BoxProps) {
  const style: CSSProperties | undefined =
    value === 0
      ? undefined
      : {
          backgroundImage: `url("${value === 1 ? blueCircle : redX}")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
        }

  return <div className="box" style={style} onClick={onClick}></div>
}

export default Box

import type { CSSProperties } from 'react'
import { EMPTY, X } from '../types'
import type { Cell } from '../types'
import blueCircle from '../assets/blue-circle.png'
import redX from '../assets/red-x.png'

interface BoxProps {
  value: Cell
  onClick: () => void
}

function Box({ value, onClick }: BoxProps) {
  const style: CSSProperties | undefined =
    value === EMPTY
      ? undefined
      : {
          backgroundImage: `url("${value === X ? redX : blueCircle}")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
        }

  return <div className="box" style={style} onClick={onClick}></div>
}

export default Box

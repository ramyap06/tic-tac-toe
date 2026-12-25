interface WinMessageProps {
  text: string
  visible: boolean
}

function WinMessage({ text, visible }: WinMessageProps) {
  const style = visible ? { background: 'purple', color: 'white' } : undefined

  return (
    <div className="win-msg" style={style}>
      <h1>{text}</h1>
    </div>
  )
}

export default WinMessage

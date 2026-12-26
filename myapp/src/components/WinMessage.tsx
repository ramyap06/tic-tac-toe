interface WinMessageProps {
  text: string
  visible: boolean
}

function WinMessage({ text, visible }: WinMessageProps) {
  if (!visible) return null

  return (
    <div className="win-overlay">
      <h2 className="win-msg">{text}</h2>
    </div>
  )
}

export default WinMessage

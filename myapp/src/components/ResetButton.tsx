interface ResetButtonProps {
  visible: boolean
  onClick: () => void
}

function ResetButton({ visible, onClick }: ResetButtonProps) {
  const style = visible
    ? { background: 'palevioletred', color: 'maroon' }
    : undefined

  return (
    <div className="reset" style={style} onClick={onClick}>
      <h2>Reset</h2>
    </div>
  )
}

export default ResetButton

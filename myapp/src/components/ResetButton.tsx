interface ResetButtonProps {
  visible: boolean
  onClick: () => void
}

function ResetButton({ visible, onClick }: ResetButtonProps) {
  return (
    <button type="button" className={visible ? 'reset' : 'reset reset-hidden'} onClick={onClick}>
      Reset
    </button>
  )
}

export default ResetButton

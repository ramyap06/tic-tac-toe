interface HeaderProps {
  title: string
}

function Header({ title }: HeaderProps) {
  return (
    <header>
      <div className="main-header">
        <h1>{title}</h1>
      </div>
    </header>
  )
}

export default Header

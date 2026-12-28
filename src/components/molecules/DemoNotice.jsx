function DemoNotice({ dark = false }) {
  return (
    <div className={`demo-notice${dark ? ' demo-notice--dark' : ''}`}>
      <span className="demo-notice__dot" />
      Vista de demostración · datos y acciones de ejemplo
    </div>
  )
}

export default DemoNotice

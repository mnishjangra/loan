function Spinner({ fullScreen = false }) {
  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? 'min-h-screen' : 'min-h-[200px]'
      }`}
      aria-label="Loading"
      role="status"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-200 border-t-brand-700" />
    </div>
  )
}

export default Spinner

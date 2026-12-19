export default function Loader({ fullScreen = false }) {
  return (
    <div className={`loader-wrap ${fullScreen ? 'loader-fullscreen' : ''}`}>
      <div className="spinner" role="status" aria-label="Loading" />
    </div>
  );
}
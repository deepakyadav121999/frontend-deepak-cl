import Config from '../../../config';

function Logo() {
  return (
    <div className="uk-text-center uk-margin logo">
      <div style={{
        fontSize: '48px',
        fontWeight: 'bold',
        color: '#4A90E2',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        fontFamily: 'Arial, sans-serif',
        letterSpacing: '2px'
      }}>
        {Config.appName || 'Deepak'}
      </div>
    </div>
  );
}

export default Logo;

import './BottomBar.sass';
import { useGlobal } from 'reactn';
import Config from '../../../config';

function BottomBar() {
  const version = useGlobal('version')[0];

  return (
    <div className="bottom-bar uk-flex uk-flex-between uk-flex-middle" style={{ 
      background: '#9b87f5', 
      borderTop: '3px solid #7B68EE'
    }}>
      <div className="profile" />
      <div className="nav">
        <div className="button" style={{ color: '#ffffff' }}>
          {Config.appName}
          {' '}
          v
          {version}
          {' '}
          -
          <a href="https://www.honeyside.it" target="_blank" rel="noreferrer" style={{ color: '#ffffff', textDecoration: 'underline' }}>
            {Config.brand}
          </a>
        </div>
      </div>
    </div>
  );
}

export default BottomBar;

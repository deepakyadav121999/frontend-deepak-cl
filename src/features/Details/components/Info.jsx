import './Info.sass';
import { useGlobal } from 'reactn';
import Config from '../../../config';

function Info() {
  const version = useGlobal('version')[0];

  return (
    <div className="info">
      <div className="top">
        <div className="logo">
          <div style={{
            fontSize: '64px',
            fontWeight: 'bold',
            color: '#4A90E2',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
            fontFamily: 'Arial, sans-serif',
            letterSpacing: '3px'
          }}>
            {Config.appName || 'DEEPAK'}
          </div>
        </div>
        <div className="text">
          Welcome to
          {' '}
          {Config.appName || 'Clover'}
          !
          <br />
          <br />
          {Config.appName || 'Clover'}
          {' '}
          is a messaging app that enables real-time messaging, audio and video calls,
          groups and conferencing.
        </div>
      </div>
      <div className="text">
        Copyright &copy;
        {' '}
        {Config.brand || 'Honeyside'}
        <br />
        v
        {version}
      </div>
    </div>
  );
}

export default Info;

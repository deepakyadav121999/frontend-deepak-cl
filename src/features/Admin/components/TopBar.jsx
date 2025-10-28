import './TopBar.sass';
import { FiArrowLeft, FiMoreHorizontal, FiExternalLink } from 'react-icons/fi';

function TopBar({ back }) {
  const honeyside = () => window.open('https://www.honeyside.it', '_blank');
  const codeCanyon = () => window.open(
    'https://codecanyon.net/item/clover-realtime-messaging-audio-video-conferencing-web-app-nodejs-react-webrtc-socketio/25737452',
    '_blank',
  );

  return (
    <div className="top-bar uk-flex uk-flex-between uk-flex-middle" style={{ 
      background: '#9b87f5', 
      borderBottom: '3px solid #7B68EE',
      color: '#ffffff'
    }}>
      <div className="nav">
        <div className="button mobile" onClick={back} style={{ color: '#ffffff' }}>
          <FiArrowLeft />
        </div>
      </div>
      <div className="nav">
        <div className="uk-inline">
          <div className="button" type="button" style={{ color: '#ffffff' }}>
            <FiMoreHorizontal />
          </div>
          <div data-uk-dropdown="mode: click; offset: 5; boundary: .top-bar">
            <div className="link" onClick={honeyside}>
              Honeyside
              <div className="icon">
                <FiExternalLink />
              </div>
            </div>
            <div className="link" onClick={codeCanyon}>
              CodeCanyon
              <div className="icon">
                <FiExternalLink />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;

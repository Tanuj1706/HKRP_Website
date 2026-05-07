import React from 'react';
import './Clients.scss';
import Logo from '../../assets/logo.png'
// import panelImg from '../../assets/panel.png';
import gardnerDenverGif from '../../assets/gardner-denver.gif';
import ArvindGif from '../../assets/arvind.gif';
import UjaasGif from '../../assets/ujaass.gif';
import ILFSGif from '../../assets/IL&FS.gif';
import TCSGif from '../../assets/TCS.gif';
import HPGif from '../../assets/HP.gif';
import InSolareGif from '../../assets/InSolare.gif';
import LJPng from '../../assets/LJ.png';
import ReilGif from '../../assets/ReilGif.gif';
import AMCGif from '../../assets/AMC.gif';
import IIMGif from '../../assets/IIM.gif';
import UGVCLPng from '../../assets/UGVCL.png';
import PGVCLPng from '../../assets/PGVCL.png';
import TataroofPng from '../../assets/tataroof.png';
import YahooPNG from '../../assets/yahoo.png';
import JvvnlPng from '../../assets/jvvnl.png';
import PedaPNG from '../../assets/peda.png';
import ONGCpng from '../../assets/ONGC.png';
import GUVNLpng from '../../assets/GUVNL.png';
import HaredaGif from '../../assets/hareda.png';
import AIERTPNG from '../../assets/aiert.png';
import KPMG from '../../assets/kpmg.png';
import GetcoPNG from '../../assets/getco.png';
import MGVCLPNG from '../../assets/mgcl.png';
import JREDAPNG from '../../assets/jreda.png';
import JodhpurVidyutPNG from '../../assets/JVidyut.png';
import MahaVitranPNG from '../../assets/MahaVitran.png'; 

const privateClients = [
  { name: 'KPMG', logo: KPMG },
  { name: 'IL&FS', logo: ILFSGif },
  { name: 'InSolare', logo: InSolareGif },
  { name: 'Gardner Denver', logo: gardnerDenverGif },
  { name: 'Ujaas', logo: UjaasGif },
  { name: 'Arvind', logo: ArvindGif },
  { name: 'LG Varona', logo: LJPng },
  { name: 'HP', logo: HPGif },
  { name: 'TCS', logo: TCSGif },
  { name: 'Tataroof', logo: TataroofPng },
  { name: 'Yahoo', logo: YahooPNG },
  { name: 'AIERT', logo: AIERTPNG }
];

const governmentClients = [
  { name: 'REIL', logo: ReilGif },
    { name: "ONGC", logo: ONGCpng },
  { name: 'PGVCL', logo: PGVCLPng },
  { name: 'AMC', logo: AMCGif },
  { name: 'IIM Ahmedabad', logo: IIMGif },
  { name: 'UGVCL', logo: UGVCLPng },
  { name: 'JVVNL', logo: JvvnlPng },
  { name: "peda", logo: PedaPNG },
  { name: "GUVNL", logo: GUVNLpng },
  { name: 'Hareda', logo: HaredaGif },
  {name: 'Getco', logo: GetcoPNG},
  {name: 'MGVCL', logo: MGVCLPNG},
  {name: 'JREDAPNG', logo: JREDAPNG},
  {name: 'JodhpurVidyutPNG', logo: JodhpurVidyutPNG},
  {name: 'MahaVitranPNG', logo: MahaVitranPNG},
];

const Clients: React.FC = () => {
  const renderClientGrid = (clientList: typeof privateClients) => (
    <div className="clients-grid">
      {clientList.map((client, index) => (
        <div key={index} className="client-bubble">
          <img
            src={client.logo}
            alt={client.name}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const fallback = target.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'block';
            }}
          />
          <span className="client-name-fallback" style={{ display: 'none' }}>{client.name}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <h1>Our Happy Clients</h1>
        </div>
      </div>

      <section className="clients-section">
        <div className="container">
          <div className="clients-layout">
            <div className="category-section">
              <h2 className="category-title">Private Clients</h2>
              {renderClientGrid(privateClients)}
            </div>

            <div className="category-section">
              <h2 className="category-title">Government Clients</h2>
              {renderClientGrid(governmentClients)}
            </div>
          </div>
          <div className="and-more">and many more!!!</div>
        </div>
      </section>

      {/* Help Banner */}
      <section className="help-section">
        <div className="container">
          <div className="help-banner">
            <div className="help-content">
              <h3>Need some help? We're<br />here for you!</h3>
              <div className="help-contacts">
                <div className="contact-item">
                  <div className="icon-circle">📞</div>
                  <div className="contact-info-block">
                    <p className="label">Call Us Now!</p>
                    <strong>+079 26461620/21</strong>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="icon-circle">✉️</div>
                  <div className="contact-info-block">
                    <p className="label">Email Us</p>
                    <strong>sales@hkrpinnovations.com</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="help-image">
              <img src={Logo} alt="IoT Globe" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clients;

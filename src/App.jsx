import { useState } from 'react';
import './App.css';
import cardTemplateImg from './assets/digimon_card.png';

const TYPE_LOGOS = {
  Data: '0.Type/DA1.png',
  Vaccine: '0.Type/VA1.png',
  Virus: '0.Type/VI1.png',
  No: '0.Type/NO1.png',
  Unknown: '0.Type/UN1.png',
};

const CHARACTER_DATA = [
  {
    id: 101,
    name: 'Digitama',
    image: '1.Egg/digitamaver1.gif',
    stage: 'Egg',
    type: 'No',
    version: 'Ver.1',
  },
  {
    id: 102,
    name: 'Botamon',
    image: '2.Baby I/botamon.gif',
    stage: 'Baby I',
    type: 'No',
    version: 'Ver.1',
  },
  {
    id: 103,
    name: 'Koromon',
    image: '3.Baby II/koromon.gif',
    stage: 'Baby II',
    type: 'No',
    version: 'Ver.1',
  },
  {
    id: 104,
    name: 'Agumon',
    image: '4.Child/agumon.gif',
    stage: 'Child',
    type: 'Vaccine',
    version: 'Ver.1',
  },
  {
    id: 105,
    name: 'Betamon',
    image: '4.Child/betamon.gif',
    stage: 'Child',
    type: 'Virus',
    version: 'Ver.1',
  },
  {
    id: 106,
    name: 'Greymon',
    image: '5.Adult/greymon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.1',
  },
  {
    id: 107,
    name: 'Devimon',
    image: '5.Adult/devimon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.1',
  },
  {
    id: 108,
    name: 'Airdramon',
    image: '5.Adult/airdramon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.1',
  },
  {
    id: 109,
    name: 'Numemon',
    image: '5.Adult/numemon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.1',
  },
  {
    id: 110,
    name: 'Tyranomon',
    image: '5.Adult/tyranomon.gif',
    stage: 'Adult',
    type: 'Data',
    version: 'Ver.1',
  },
  {
    id: 111,
    name: 'Meramon',
    image: '5.Adult/meramon.gif',
    stage: 'Adult',
    type: 'Data',
    version: 'Ver.1',
  },
  {
    id: 112,
    name: 'Seadramon',
    image: '5.Adult/seadramon.gif',
    stage: 'Adult',
    type: 'Data',
    version: 'Ver.1',
  },
  {
    id: 113,
    name: 'Metal Greymon',
    image: '6.Perfect/metalgreymonv.gif',
    stage: 'Perfect',
    type: 'Virus',
    version: 'Ver.1',
  },
  {
    id: 114,
    name: 'Monzaemon',
    image: '6.Perfect/monzaemon.gif',
    stage: 'Perfect',
    type: 'Vaccine',
    version: 'Ver.1',
  },
  {
    id: 115,
    name: 'Mamemon',
    image: '6.Perfect/mamemon.gif',
    stage: 'Perfect',
    type: 'Data',
    version: 'Ver.1',
  },
  {
    id: 116,
    name: 'Blitz Greymon',
    image: '7.Ultimate/blitzgreymon.gif',
    stage: 'Ultimate',
    type: 'Virus',
    version: 'Ver.1',
  },
  {
    id: 117,
    name: 'Shin Monzaemon',
    image: '7.Ultimate/shinmonzaemon.gif',
    stage: 'Ultimate',
    type: 'Vaccine',
    version: 'Ver.1',
  },
  {
    id: 118,
    name: 'Bancho Mamemon',
    image: '7.Ultimate/banchomamemon.gif',
    stage: 'Ultimate',
    type: 'Data',
    version: 'Ver.1',
  },
  {
    id: 201,
    name: 'Digitama',
    image: '1.Egg/digitamaver2.gif',
    stage: 'Egg',
    type: 'No',
    version: 'Ver.2',
  },
  {
    id: 202,
    name: 'Punimon',
    image: '2.Baby I/punimon.gif',
    stage: 'Baby I',
    type: 'No',
    version: 'Ver.2',
  },
  {
    id: 203,
    name: 'Tsunomon',
    image: '3.Baby II/tsunomon.gif',
    stage: 'Baby II',
    type: 'No',
    version: 'Ver.2',
  },
  {
    id: 204,
    name: 'Gabumon',
    image: '4.Child/gabumon.gif',
    stage: 'Child',
    type: 'Data',
    version: 'Ver.2',
  },
  {
    id: 205,
    name: 'Elecmon',
    image: '4.Child/elecmon.gif',
    stage: 'Child',
    type: 'Data',
    version: 'Ver.2',
  },
  {
    id: 206,
    name: 'Kabuterimon',
    image: '5.Adult/kabuterimon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.2',
  },
  {
    id: 207,
    name: 'Angemon',
    image: '5.Adult/angemon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.2',
  },
  {
    id: 208,
    name: 'Birdramon',
    image: '5.Adult/birdramon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.2',
  },
  {
    id: 209,
    name: 'Vegimon',
    image: '5.Adult/vegimon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.2',
  },
  {
    id: 210,
    name: 'Garurumon',
    image: '5.Adult/garurumon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.2',
  },
  {
    id: 211,
    name: 'Yukidarumon',
    image: '5.Adult/yukidarumon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.2',
  },
  {
    id: 212,
    name: 'Whamon',
    image: '5.Adult/whamon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.2',
  },
  {
    id: 213,
    name: 'Skull Greymon',
    image: '6.Perfect/skullgreymon.gif',
    stage: 'Perfect',
    type: 'Virus',
    version: 'Ver.2',
  },
  {
    id: 214,
    name: 'Vademon',
    image: '6.Perfect/vademon.gif',
    stage: 'Perfect',
    type: 'Virus',
    version: 'Ver.2',
  },
  {
    id: 215,
    name: 'Metal Mamemon',
    image: '6.Perfect/metalmamemon.gif',
    stage: 'Perfect',
    type: 'Data',
    version: 'Ver.2',
  },
  {
    id: 216,
    name: 'Skull Mammon',
    image: '7.Ultimate/skullmammon.gif',
    stage: 'Ultimate',
    type: 'Vaccine',
    version: 'Ver.2',
  },
  {
    id: 217,
    name: 'Ebemon',
    image: '7.Ultimate/ebemon.gif',
    stage: 'Ultimate',
    type: 'Virus',
    version: 'Ver.2',
  },
  {
    id: 218,
    name: 'Cres Garurumon',
    image: '7.Ultimate/cresgarurumon.gif',
    stage: 'Ultimate',
    type: 'Data',
    version: 'Ver.2',
  },
  {
    id: 301,
    name: 'Digitama',
    image: '1.Egg/digitamaver3.gif',
    stage: 'Egg',
    type: 'No',
    version: 'Ver.3',
  },
  {
    id: 302,
    name: 'Poyomon',
    image: '2.Baby I/poyomon.gif',
    stage: 'Baby I',
    type: 'No',
    version: 'Ver.3',
  },
  {
    id: 303,
    name: 'Tokomon',
    image: '3.Baby II/tokomon.gif',
    stage: 'Baby II',
    type: 'No',
    version: 'Ver.3',
  },
  {
    id: 304,
    name: 'Patamon',
    image: '4.Child/patamon.gif',
    stage: 'Child',
    type: 'Data',
    version: 'Ver.3',
  },
  {
    id: 305,
    name: 'Kunemon',
    image: '4.Child/kunemon.gif',
    stage: 'Child',
    type: 'Virus',
    version: 'Ver.3',
  },
  {
    id: 306,
    name: 'Unimon',
    image: '5.Adult/unimon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.3',
  },
  {
    id: 307,
    name: 'Ogremon',
    image: '5.Adult/ogremon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.3',
  },
  {
    id: 308,
    name: 'Shellmon',
    image: '5.Adult/shellmon.gif',
    stage: 'Adult',
    type: 'Data',
    version: 'Ver.3',
  },
  {
    id: 309,
    name: 'Scumon',
    image: '5.Adult/scumon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.3',
  },
  {
    id: 310,
    name: 'Centaurmon',
    image: '5.Adult/centaurmon.gif',
    stage: 'Adult',
    type: 'Data',
    version: 'Ver.3',
  },
  {
    id: 311,
    name: 'Bakemon',
    image: '5.Adult/bakemon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.3',
  },
  {
    id: 312,
    name: 'Drimogemon',
    image: '5.Adult/drimogemon.gif',
    stage: 'Adult',
    type: 'Data',
    version: 'Ver.3',
  },
  {
    id: 313,
    name: 'Andromon',
    image: '6.Perfect/andromon.gif',
    stage: 'Perfect',
    type: 'Vaccine',
    version: 'Ver.3',
  },
  {
    id: 314,
    name: 'Etemon',
    image: '6.Perfect/etemon.gif',
    stage: 'Perfect',
    type: 'Virus',
    version: 'Ver.3',
  },
  {
    id: 315,
    name: 'Kimeramon',
    image: '6.Perfect/kimeramon.gif',
    stage: 'Perfect',
    type: 'Data',
    version: 'Ver.3',
  },
  {
    id: 316,
    name: 'Giromon',
    image: '6.Perfect/giromon.gif',
    stage: 'Perfect',
    type: 'Vaccine',
    version: 'Ver.3',
  },
  {
    id: 317,
    name: 'Hi Andromon',
    image: '7.Ultimate/hiandromon.gif',
    stage: 'Ultimate',
    type: 'Vaccine',
    version: 'Ver.3',
  },
  {
    id: 318,
    name: 'Bancho Leomon',
    image: '7.Ultimate/bancholeomon.gif',
    stage: 'Ultimate',
    type: 'Vaccine',
    version: 'Ver.3',
  },
  {
    id: 319,
    name: 'Gokumon',
    image: '7.Ultimate/gokumon.gif',
    stage: 'Ultimate',
    type: 'Virus',
    version: 'Ver.3',
  },
  {
    id: 401,
    name: 'Digitama',
    image: '1.Egg/digitamaver4.gif',
    stage: 'Egg',
    type: 'No',
    version: 'Ver.4',
  },
  {
    id: 402,
    name: 'Yuramon',
    image: '2.Baby I/yuramon.gif',
    stage: 'Baby I',
    type: 'No',
    version: 'Ver.4',
  },
  {
    id: 403,
    name: 'Tanemon',
    image: '3.Baby II/tanemon.gif',
    stage: 'Baby II',
    type: 'No',
    version: 'Ver.4',
  },
  {
    id: 404,
    name: 'Piyomon',
    image: '4.Child/piyomon.gif',
    stage: 'Child',
    type: 'Vaccine',
    version: 'Ver.4',
  },
  {
    id: 405,
    name: 'Palmon',
    image: '4.Child/palmon.gif',
    stage: 'Child',
    type: 'Data',
    version: 'Ver.4',
  },
  {
    id: 406,
    name: 'Monochromon',
    image: '5.Adult/monochromon.gif',
    stage: 'Adult',
    type: 'Data',
    version: 'Ver.4',
  },
  {
    id: 407,
    name: 'Leomon',
    image: '5.Adult/leomon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.4',
  },
  {
    id: 408,
    name: 'Coelamon',
    image: '5.Adult/coelamon.gif',
    stage: 'Adult',
    type: 'Data',
    version: 'Ver.4',
  },
  {
    id: 409,
    name: 'Nanimon',
    image: '5.Adult/nanimon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.4',
  },
  {
    id: 410,
    name: 'Kokatorimon',
    image: '5.Adult/kokatorimon.gif',
    stage: 'Adult',
    type: 'Data',
    version: 'Ver.4',
  },
  {
    id: 411,
    name: 'Kuwagamon',
    image: '5.Adult/kuwagamon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.4',
  },
  {
    id: 412,
    name: 'Mojyamon',
    image: '5.Adult/mojyamon.gif',
    stage: 'Adult',
    type: 'Vaccine',
    version: 'Ver.4',
  },
  {
    id: 413,
    name: 'Megadramon',
    image: '6.Perfect/megadramon.gif',
    stage: 'Perfect',
    type: 'Virus',
    version: 'Ver.4',
  },
  {
    id: 414,
    name: 'Digitamamon',
    image: '6.Perfect/digitamamon.gif',
    stage: 'Perfect',
    type: 'Data',
    version: 'Ver.4',
  },
  {
    id: 415,
    name: 'Piccolomon',
    image: '6.Perfect/piccolomon.gif',
    stage: 'Perfect',
    type: 'Data',
    version: 'Ver.4',
  },
  {
    id: 416,
    name: 'Darkdramon',
    image: '7.Ultimate/darkdramon.gif',
    stage: 'Ultimate',
    type: 'Virus',
    version: 'Ver.4',
  },
  {
    id: 417,
    name: 'Gankoomon',
    image: '7.Ultimate/gankoomon.gif',
    stage: 'Ultimate',
    type: 'Data',
    version: 'Ver.4',
  },
  {
    id: 418,
    name: 'Bloom Lordmon',
    image: '7.Ultimate/bloomlordmon.gif',
    stage: 'Ultimate',
    type: 'Vaccine',
    version: 'Ver.4',
  },
  {
    id: 501,
    name: 'Digitama',
    image: '1.Egg/digitamaver5.gif',
    stage: 'Egg',
    type: 'No',
    version: 'Ver.5',
  },
  {
    id: 502,
    name: 'Zurumon',
    image: '2.Baby I/zurumon.gif',
    stage: 'Baby I',
    type: 'No',
    version: 'Ver.5',
  },
  {
    id: 503,
    name: 'Pagumon',
    image: '3.Baby II/pagumon.gif',
    stage: 'Baby II',
    type: 'No',
    version: 'Ver.5',
  },
  {
    id: 504,
    name: 'Gazimon',
    image: '4.Child/gazimon.gif',
    stage: 'Child',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 505,
    name: 'Gizamon',
    image: '4.Child/gizamon.gif',
    stage: 'Child',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 506,
    name: 'Dark Tyranomon',
    image: '5.Adult/darktyranomon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 507,
    name: 'Devidramon',
    image: '5.Adult/devidramon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 508,
    name: 'Flymon',
    image: '5.Adult/flymon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 509,
    name: 'Raremon',
    image: '5.Adult/raremon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 510,
    name: 'Cyclomon',
    image: '5.Adult/cyclomon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 511,
    name: 'Tuskmon',
    image: '5.Adult/tuskmon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 512,
    name: 'Deltamon',
    image: '5.Adult/deltamon.gif',
    stage: 'Adult',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 513,
    name: 'Metal Tyranomon',
    image: '6.Perfect/metaltyranomon.gif',
    stage: 'Perfect',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 514,
    name: 'Ex-Tyranomon',
    image: '6.Perfect/extyranomon.gif',
    stage: 'Perfect',
    type: 'Vaccine',
    version: 'Ver.5',
  },
  {
    id: 515,
    name: 'Nanomon',
    image: '6.Perfect/nanomon.gif',
    stage: 'Perfect',
    type: 'Unknown',
    version: 'Ver.5',
  },
  {
    id: 516,
    name: 'Machinedramon',
    image: '7.Ultimate/machinedramon.gif',
    stage: 'Ultimate',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 517,
    name: 'Samudramon',
    image: '7.Ultimate/samudramon.gif',
    stage: 'Ultimate',
    type: 'Virus',
    version: 'Ver.5',
  },
  {
    id: 518,
    name: 'Raidenmon',
    image: '7.Ultimate/raidenmon.gif',
    stage: 'Ultimate',
    type: 'Virus',
    version: 'Ver.5',
  },
];

function CharacterCard({ character }) {
  const badgeLogo = TYPE_LOGOS[character.type];

  return (
    <div className="card-container">
      {/* LAYER 1 */}
      <img
        src={cardTemplateImg}
        alt="Digimon Analyzer"
        className="card-template-bg"
      />

      {/* LAYER 2: Character Name */}
      <div className="slot-name">{character.name}</div>

      {/* LAYER 2: Character Artwork */}
      <div className="slot-image">
        <img src={character.image} alt={character.name} />
      </div>

      {/* LAYER 2: Evolution Stage */}
      <div className="slot-box slot-stage">
        <span className="box-label">STAGE</span>
        <span className="box-value">{character.stage}</span>
      </div>

      {/* LAYER 2: Type */}
      <div className="slot-box slot-type">
        <span className="box-label">TYPE</span>
        <div className="type-row">
          {badgeLogo && (
            <img
              src={badgeLogo}
              alt={character.type}
              className="type-badge-img"
            />
          )}
          <span className="box-value">{character.type}</span>
        </div>
      </div>

      {/* LAYER 2: Vpet Version */}
      <div className="slot-box slot-version">
        <span className="box-label">VPET VERSION</span>
        <span className="box-value">{character.version}</span>
      </div>
    </div>
  );
}

export default function App() {

  const [selectedVersion, setSelectedVersion] = useState('All');

  const filteredCharacters = CHARACTER_DATA.filter((char) => {
    if (selectedVersion === 'All') {
      return true;
    }
    return char.version === selectedVersion;
  });

  return (
    <div className="app-wrapper">
      <header className="top-header">
        <div className="header-left">
          <h1 className="site-title">VpetZukán</h1>

          <div className="filter-group">
            <label htmlFor="version-select">Vpet Version:</label>
            <select
              id="version-select"
              value={selectedVersion}

              onChange={(e) => setSelectedVersion(e.target.value)}
            >
              <option value="All">All Versions</option>
              <option value="Ver.1">Ver.1</option>
              <option value="Ver.2">Ver.2</option>
              <option value="Ver.3">Ver.3</option>
              <option value="Ver.4">Ver.4</option>
              <option value="Ver.5">Ver.5</option>
            </select>
          </div>
        </div>

        <div className="header-right">
          Showing: <span className="count-number">{filteredCharacters.length}</span> Characters
        </div>
      </header>

      <main className="card-grid">
        {filteredCharacters.map((char) => (
          <CharacterCard character={char} />
        ))}
      </main>

      <footer className="footer">
        <p>VpetZukán &copy; 2026 | This is solely for education purpose only. All rights to the original content, images, or any proprietary rights belong to their respective copyright owners. All sprites belong to Bandai. Credit to Tahu-Kal, seppucrow, rayjt9, frogatr, dinobeemon, tortoiseshel, vincevelorn, krverde, and others.</p>
      </footer>
    </div>
  );
}
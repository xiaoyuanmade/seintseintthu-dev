import React from 'react';
import { createRoot } from 'react-dom/client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faAndroid,
  faApple,
  faFacebookF,
  faGithub,
  faLinkedinIn,
  faXTwitter,
  faViber,
  faWhatsapp,
} from '@fortawesome/free-brands-svg-icons';
import {
  faArrowDownLong,
  faArrowUpRightFromSquare,
  faBars,
  faBookOpen,
  faBrain,
  faClock,
  faComments,
  faCompassDrafting,
  faDownload,
  faEnvelope,
  faFileContract,
  faHouse,
  faLeaf,
  faMapPin,
  faMicrochip,
  faMobileScreenButton,
  faMoon,
  faGlobe,
  faGift,
  faGamepad,
  faDragon,
  faHeadphones,
  faMasksTheater,
  faMagicWandSparkles,
  faMusic,
  faPlay,
  faPhone,
  faPenRuler,
  faPaperPlane,
  faSun,
  faShieldHalved,
  faUserTie,
  faWallet,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { initAnalytics } from './analytics';
import './styles.css';
import {
  Ambulance,
  BedDouble,
  Bike,
  CalendarDays,
  HandHeart,
  Hospital,
  MessageCircle,
  Palette,
  Pill,
  Ruler,
  Store,
  UtensilsCrossed,
  UsersRound,
} from 'lucide-react';

const highlights = [
  { value: '2012', label: 'programmer since' },
  { value: '2020', label: 'first app launched' },
  { value: 'MMT', label: 'Yangon-based' },
];

const completedApps = [
  {
    name: 'Dhammapada Reader',
    category: 'Reading · Web, Android & macOS',
    description: 'A focused reading experience for Buddhist teachings, with careful support for Myanmar and Pali text.',
    tags: ['Reading', 'Typography', 'Cross-platform'],
    href: 'https://dhammapada-reader.web.app',
    downloadHref: '/downloads/Dhammapada-macOS.zip',
    artwork: 'lotus',
  },
  {
    name: 'Planetz',
    category: 'Space · Android',
    description: 'An educational mobile app that makes exploring astronomy approachable and engaging.',
    tags: ['Education', 'Space', 'Android'],
    href: 'https://apkpure.com/planetz/com.senlasy.planetz',
    artwork: 'planet',
  },
];

const calendarYear = 2027;
const birthdayDate = '2027-01-31';
const challengeCompleteDate = '2027-01-05';
const senlasyLaunchDate = '2027-12-05';
const myanmarHolidays = [
  { date: '2027-01-01', name: "New Year's Day" },
  { date: '2027-01-04', name: 'Independence Day' },
  { date: '2027-01-08', name: 'Kayin New Year Day' },
  { date: '2027-02-07', name: 'Chinese New Year' },
  { date: '2027-02-12', name: 'Union Day' },
  { date: '2027-03-01', name: "Peasants' Day" },
  { date: '2027-03-02', name: "Peasants' Day Holiday" },
  { date: '2027-03-22', name: 'Full Moon Day of Tabaung' },
  { date: '2027-03-27', name: 'Armed Forces Day' },
  { date: '2027-04-10', name: 'Thingyan Holiday' },
  { date: '2027-04-11', name: 'Thingyan Holiday' },
  { date: '2027-04-12', name: 'Thingyan Holiday' },
  { date: '2027-04-13', name: 'Thingyan' },
  { date: '2027-04-14', name: 'Thingyan Holiday' },
  { date: '2027-04-15', name: 'Thingyan Holiday' },
  { date: '2027-04-16', name: 'Thingyan Holiday' },
  { date: '2027-04-17', name: 'Burmese New Year' },
  { date: '2027-04-18', name: 'Burmese New Year' },
  { date: '2027-05-01', name: 'Labour Day' },
  { date: '2027-05-16', name: 'Eid ul-Adha' },
  { date: '2027-05-20', name: 'Full Moon Day of Kasong' },
  { date: '2027-05-21', name: 'Full Moon Day of Kasong Holiday' },
  { date: '2027-07-18', name: 'Full Moon Day of Waso' },
  { date: '2027-07-19', name: "Martyr's Day" },
  { date: '2027-10-14', name: 'Full Moon Day of Thadingyut' },
  { date: '2027-10-15', name: 'Full Moon of Thadingyut Holiday' },
  { date: '2027-10-16', name: 'Full Moon of Thadingyut Holiday' },
  { date: '2027-10-29', name: 'Deepavali' },
  { date: '2027-11-13', name: 'Full Moon of Tazaungmone' },
  { date: '2027-11-22', name: 'National Day Holiday' },
  { date: '2027-11-23', name: 'National Day' },
  { date: '2027-12-25', name: 'Christmas Day' },
  { date: '2027-12-27', name: 'Kayin New Year Day Holiday' },
  { date: '2027-12-28', name: 'Kayin New Year Day' },
  { date: '2027-12-31', name: 'New Year' },
];

const calendarMonths = Array.from({ length: 12 }, (_, month) =>
  new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(calendarYear, month, 1))),
);
const calendarWeekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const galleryPaintings = [
  {
    title: 'After the Rain',
    category: 'Landscapes',
    medium: 'Digital color study',
    description: 'The last light catches the hills just as the rain begins to lift.',
    colors: ['#f3b77b', '#e98168', '#644b68'],
    scene: 'sunset',
  },
  {
    title: 'Lotus Stillness',
    category: 'Botanical',
    medium: 'Digital color study',
    description: 'A quiet pond, a few open petals, and nowhere else to be.',
    colors: ['#b2d8d0', '#e8a4a0', '#657e75'],
    scene: 'lotus',
  },
  {
    title: 'The Blue Hour',
    category: 'Landscapes',
    medium: 'Digital color study',
    description: 'A little village settles beneath a sky full of first stars.',
    colors: ['#94a9d5', '#55527e', '#e7c98a'],
    scene: 'blue-hour',
  },
  {
    title: 'Moonlit Rabbit',
    category: 'Dreamscapes',
    medium: 'Digital color study',
    description: 'A little rabbit pauses beneath a crescent moon in the quiet blue night.',
    colors: ['#303c5c', '#d9c99c', '#e9e3da'],
    scene: 'moon-rabbit',
  },
  {
    title: 'Beneath the Bodhi Tree',
    category: 'Dreamscapes',
    medium: 'Digital color study',
    description: 'A quiet moment of meditation beneath a spreading tree under the night sky.',
    colors: ['#27354f', '#d8a65f', '#5b8064'],
    scene: 'buddha-tree',
  },
  {
    title: 'Wildflower Notes',
    category: 'Botanical',
    medium: 'Digital color study',
    description: 'Loose garden shapes gathered like a page from a field journal.',
    colors: ['#e7c1a0', '#d87f79', '#77815b'],
    scene: 'wildflowers',
  },
  {
    title: 'A Sunday Garden',
    category: 'Botanical',
    medium: 'Digital color study',
    description: 'A winding garden path passes through an arch of flowers in the morning light.',
    colors: ['#f1d9a8', '#dc8c91', '#66845f'],
    scene: 'garden',
  },
  {
    title: 'Small Bright Things',
    category: 'Abstract',
    medium: 'Digital color study',
    description: 'A playful arrangement about finding color in ordinary days.',
    colors: ['#edc56f', '#df8270', '#627b87'],
    scene: 'abstract',
  },
  {
    title: 'One Quiet Love',
    category: 'Abstract',
    medium: 'Digital color study',
    description: 'A single heart rests in a soft field of color and open space.',
    colors: ['#f1d8ce', '#dc7581', '#9c718e'],
    scene: 'single-love',
  },
  {
    title: 'Coming Home to Me',
    category: 'Abstract',
    medium: 'Digital color study',
    description: 'An abstract self-portrait about releasing unreturned love and learning to care for yourself.',
    colors: ['#433c59', '#e3b187', '#f0ce8b'],
    scene: 'self-love',
  },
  {
    title: 'Quietly at Home',
    category: 'Portraits',
    medium: 'Digital portrait',
    description: 'A symbolic portrait of someone born January 31, 1989, quietly pleased with the life they have grown into.',
    colors: ['#e8c99e', '#b96e55', '#708969'],
    scene: 'quiet-portrait',
  },
  {
    title: 'Always in My Corner',
    category: 'Family',
    medium: 'Digital portrait',
    description: 'A symbolic family portrait celebrating the steady support and love that are there through every season.',
    colors: ['#f1d29a', '#bd795e', '#668477'],
    scene: 'family-support',
  },
  {
    title: 'Code & Calling',
    category: 'Digital Craft',
    medium: 'Digital color study',
    description: 'A coder’s desk after dark: code on the computer and a mobile app taking shape beside it.',
    colors: ['#24334b', '#8cd4c5', '#e5ae72'],
    scene: 'code-mobile',
  },
  {
    title: 'Monsoon Window',
    category: 'Landscapes',
    medium: 'Digital color study',
    description: 'Rain lines blur the city into soft shapes and warm windows.',
    colors: ['#94b9b5', '#e1a275', '#46596a'],
    scene: 'monsoon',
  },
  {
    title: 'The Life Ahead',
    category: 'Dreamscapes',
    medium: 'Digital color study',
    description: 'An imagined, hopeful future—not a prediction—where a winding path opens toward new possibilities, grounded by the people and passions that matter.',
    colors: ['#273b58', '#f0be79', '#829276'],
    scene: 'life-ahead',
  },
  {
    title: 'Message from the Cup',
    category: 'Dreamscapes',
    medium: 'Digital color study',
    description: 'A golden fortune stick rises from a quiet cup, carrying the hopeful message “云开月明” — the clouds are clearing; brighter days are near.',
    colors: ['#293246', '#d2a35f', '#e9d8b5'],
    scene: 'fortune-message',
  },
  {
    title: 'A Quiet Vow',
    category: 'Portraits',
    medium: 'Digital portrait',
    description: 'A respectful symbolic portrait of you as a nun, marking the chapter you lived from December 2022 to June 2025.',
    colors: ['#e7c89e', '#d78f9a', '#627c67'],
    scene: 'nun-chapter',
  },
  {
    title: 'Time, in Passing',
    category: 'Abstract',
    medium: 'Digital color study',
    description: 'An abstract hourglass of flowing light and color, holding memory, the present moment, and possibility together.',
    colors: ['#303653', '#e7b874', '#78a8a0'],
    scene: 'abstract-time',
  },
];

function GardenFlower({ x, y, petalColor, centerColor, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 5C-3 43 14 75 7 128" fill="none" stroke="#54754f" strokeWidth="5" strokeLinecap="round" />
      <path d="M4 75C-22 52-35 60-37 67-22 86-5 89 4 75Zm6 24c21-26 39-20 42-13-10 20-28 25-42 13Z" fill="#6c925e" />
      <g fill={petalColor}>
        <ellipse cy="-15" rx="8" ry="16" />
        <ellipse cy="-15" rx="8" ry="16" transform="rotate(72)" />
        <ellipse cy="-15" rx="8" ry="16" transform="rotate(144)" />
        <ellipse cy="-15" rx="8" ry="16" transform="rotate(216)" />
        <ellipse cy="-15" rx="8" ry="16" transform="rotate(288)" />
      </g>
      <circle r="7" fill={centerColor} />
    </g>
  );
}

function PaintingArtwork({ painting }) {
  const idPrefix = React.useId().replaceAll(':', '');
  const titleId = `${idPrefix}-title`;
  const descriptionId = `${idPrefix}-description`;

  return (
    <svg
      className={`gallery-artwork gallery-artwork-${painting.scene}`}
      viewBox="0 0 600 440"
      role="img"
      aria-labelledby={`${titleId} ${descriptionId}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={titleId}>{painting.title}</title>
      <desc id={descriptionId}>{painting.description}</desc>
      {painting.scene === 'sunset' && (
        <>
          <defs><linearGradient id={`${idPrefix}-sky`} x2="0" y2="1"><stop stopColor="#f4c38b" /><stop offset="1" stopColor="#dc7b72" /></linearGradient></defs>
          <path fill={`url(#${idPrefix}-sky)`} d="M0 0h600v440H0z" />
          <circle cx="414" cy="158" r="67" fill="#ffe1a0" />
          <path fill="#886072" d="m0 278 115-95 87 73 113-112 122 121 94-81 69 59v197H0z" />
          <path fill="#554d68" d="m0 330 145-80 104 70 126-93 116 96 109-66v183H0z" />
          <path fill="#344b57" d="M0 355q103-36 194 0t194 0 212 0v85H0z" />
          <path d="M0 384q89-21 180 0t184 0 236 0M24 414q92-16 171 0t184 0 194 0" fill="none" stroke="#f4c38b" strokeOpacity=".64" strokeWidth="4" />
        </>
      )}
      {painting.scene === 'lotus' && (
        <>
          <path fill="#bdd8d0" d="M0 0h600v440H0z" />
          <circle cx="442" cy="112" r="55" fill="#f3dfb2" opacity=".92" />
          <path fill="#88b8aa" d="M0 267q112-48 225 0t225 0 150 0v173H0z" />
          <path fill="#5c8b7f" d="M0 330q116-49 225 0t225 0 150 0v110H0z" />
          <path d="M0 363q92-15 183 0t183 0 234 0M20 408q88-14 176 0t178 0 206 0" fill="none" stroke="#d7eee0" strokeOpacity=".76" strokeWidth="5" />
          <path d="M295 326q-8-83 17-153m-10 153q47-81 101-96" fill="none" stroke="#496e60" strokeWidth="7" strokeLinecap="round" />
          <path fill="#527e68" d="M296 282q-76-57-108-8 43 40 108 8m64 27q57-75 112-48-23 56-112 48" />
          <g fill="#e99c9c"><ellipse cx="314" cy="166" rx="19" ry="65" /><ellipse cx="314" cy="166" rx="19" ry="65" transform="rotate(45 314 231)" /><ellipse cx="314" cy="166" rx="19" ry="65" transform="rotate(-45 314 231)" /><ellipse cx="314" cy="166" rx="18" ry="59" transform="rotate(90 314 231)" /></g>
          <circle cx="314" cy="231" r="19" fill="#f4d28a" />
        </>
      )}
      {painting.scene === 'blue-hour' && (
        <>
          <defs><linearGradient id={`${idPrefix}-sky`} x2="0" y2="1"><stop stopColor="#454b75" /><stop offset="1" stopColor="#a5a9c5" /></linearGradient></defs>
          <path fill={`url(#${idPrefix}-sky)`} d="M0 0h600v440H0z" />
          <circle cx="447" cy="110" r="43" fill="#f1d99e" />
          <g fill="#fff1cd"><circle cx="93" cy="76" r="3" /><circle cx="191" cy="127" r="3" /><circle cx="290" cy="63" r="3" /><circle cx="520" cy="203" r="3" /><circle cx="369" cy="90" r="2" /><circle cx="151" cy="189" r="2" /></g>
          <path fill="#62658a" d="m0 280 105-124 78 86 110-142 111 139 83-93 113 113v181H0z" />
          <path fill="#404e72" d="m0 333 136-101 89 82 117-102 91 103 93-74 74 61v138H0z" />
          <path fill="#273c58" d="M0 354h600v86H0z" />
          <g fill="#f0c77e"><path d="M89 290h70v83H89z" /><path d="M181 310h58v63h-58z" /><path d="M405 294h86v79h-86z" /><path d="M515 319h46v54h-46z" /></g>
          <g fill="#494c6d"><path d="M99 304h16v23H99zM131 304h16v23h-16zM194 321h13v17h-13zM423 311h17v24h-17zM460 311h17v24h-17zM528 330h12v17h-12z" /></g>
        </>
      )}
      {painting.scene === 'moon-rabbit' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-night-sky`} x2="0" y2="1">
              <stop stopColor="#283451" />
              <stop offset="1" stopColor="#68758d" />
            </linearGradient>
            <mask id={`${idPrefix}-crescent`} maskUnits="userSpaceOnUse" x="380" y="35" width="145" height="145">
              <rect x="380" y="35" width="145" height="145" fill="black" />
              <circle cx="451" cy="106" r="63" fill="white" />
              <circle cx="480" cy="83" r="57" fill="black" />
            </mask>
          </defs>
          <path fill={`url(#${idPrefix}-night-sky)`} d="M0 0h600v440H0z" />
          <circle cx="451" cy="106" r="63" fill="#f3dfa5" mask={`url(#${idPrefix}-crescent)`} />
          <g fill="#fff1cd">
            <path d="m103 82 4 11 11 4-11 4-4 11-4-11-11-4 11-4z" />
            <path d="m202 145 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
            <path d="m351 60 3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
            <circle cx="543" cy="187" r="3" /><circle cx="277" cy="89" r="2.5" />
            <circle cx="393" cy="190" r="2" /><circle cx="154" cy="202" r="2.5" />
          </g>
          <path fill="#626982" d="M0 265q103-111 208-30t190-17 202 33v189H0z" />
          <path fill="#43566c" d="M0 304q99-70 199-11t208-12 193 8v151H0z" />
          <path fill="#2c4655" d="M0 348q119-55 217-5t201-5 182 8v89H0z" />
          <path d="M0 375q77-40 147-6m320-4q64-38 133-2" fill="none" stroke="#769078" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="288" cy="384" rx="78" ry="12" fill="#203945" opacity=".55" />
          <ellipse cx="282" cy="331" rx="57" ry="44" fill="#e9e3da" />
          <ellipse cx="263" cy="352" rx="33" ry="22" fill="#f5eee4" />
          <circle cx="235" cy="331" r="17" fill="#f5eee4" />
          <path d="M298 264c-21-46-27-99-9-115 20 17 28 67 26 113Z" fill="#e9e3da" />
          <path d="M304 250c-13-37-17-70-11-83 12 20 17 51 18 82Z" fill="#c9aeb1" />
          <path d="M319 259c8-48 27-85 45-82 10 23 0 62-22 91Z" fill="#f5eee4" />
          <path d="M334 248c11-32 21-49 28-54 1 19-8 39-20 56Z" fill="#c9aeb1" />
          <circle cx="322" cy="282" r="35" fill="#f5eee4" />
          <ellipse cx="305" cy="310" rx="26" ry="29" fill="#e9e3da" />
          <path d="M283 364q10 8 25 3m40-4q10 9 24 4" fill="none" stroke="#d3c8bd" strokeWidth="5" strokeLinecap="round" />
          <circle cx="335" cy="278" r="4" fill="#343a48" />
          <path d="m350 289 8 4-8 5-7-5z" fill="#cf8f96" />
          <path d="m354 293 11-4m-10 8 12 2m-30-5-10-4m10 8-12 2" fill="none" stroke="#bcaeaa" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M113 440q18-46 39-66m310 66q17-50 37-71m-403 71q9-36 23-53m449 53q8-30 20-46" fill="none" stroke="#829477" strokeWidth="5" strokeLinecap="round" />
        </>
      )}
      {painting.scene === 'buddha-tree' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-meditation-sky`} x2="0" y2="1">
              <stop stopColor="#202d48" />
              <stop offset="1" stopColor="#596b78" />
            </linearGradient>
            <mask id={`${idPrefix}-meditation-moon`} maskUnits="userSpaceOnUse" x="48" y="38" width="120" height="120">
              <rect x="48" y="38" width="120" height="120" fill="black" />
              <circle cx="105" cy="96" r="44" fill="white" />
              <circle cx="126" cy="78" r="40" fill="black" />
            </mask>
          </defs>
          <path fill={`url(#${idPrefix}-meditation-sky)`} d="M0 0h600v440H0z" />
          <circle cx="105" cy="96" r="44" fill="#f3dda2" mask={`url(#${idPrefix}-meditation-moon)`} />
          <g fill="#fff0ca">
            <path d="m210 77 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
            <path d="m272 147 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
            <path d="m186 202 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
            <circle cx="352" cy="157" r="2.5" /><circle cx="151" cy="166" r="2" />
          </g>
          <path fill="#48586b" d="M0 285q108-77 205-7t188-18 207 21v159H0z" />
          <path d="M465 438c-33-83 5-151-33-231-23-48-57-79-94-112m67 127q48-51 93-67m-107-28q-39-30-76-25" fill="none" stroke="#76563f" strokeWidth="31" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M463 430c-22-73 4-139-31-212m27-2q43-43 80-53" fill="none" stroke="#a27a53" strokeWidth="5" strokeLinecap="round" />
          <g fill="#315442">
            <circle cx="323" cy="87" r="44" /><circle cx="369" cy="68" r="48" /><circle cx="421" cy="83" r="50" />
            <circle cx="470" cy="89" r="50" /><circle cx="522" cy="112" r="48" /><circle cx="350" cy="126" r="43" />
            <circle cx="408" cy="132" r="50" /><circle cx="470" cy="143" r="47" /><circle cx="535" cy="161" r="42" />
          </g>
          <g fill="#527457">
            <circle cx="302" cy="70" r="20" /><circle cx="352" cy="49" r="19" /><circle cx="393" cy="91" r="20" />
            <circle cx="449" cy="58" r="20" /><circle cx="494" cy="115" r="19" /><circle cx="551" cy="126" r="18" />
            <circle cx="381" cy="151" r="18" /><circle cx="442" cy="158" r="19" />
          </g>
          <path fill="#304e45" d="M0 342q106-45 211-4t203-5 186 4v103H0z" />
          <path fill="#243f3d" d="M0 377q81-40 176-7t196 1 228-1v70H0z" />
          <g fill="#d9b66f">
            <circle cx="116" cy="334" r="3" /><circle cx="167" cy="376" r="2.5" /><circle cx="470" cy="343" r="3" />
            <circle cx="526" cy="389" r="2" /><circle cx="80" cy="400" r="2" />
          </g>
          <ellipse cx="299" cy="389" rx="93" ry="15" fill="#182d37" opacity=".58" />
          <path d="M232 376q-8-23 23-43 25-18 45-18t45 18q31 20 23 43-17 18-68 17-52 1-68-17Z" fill="#bf8245" />
          <path d="M257 344q43 25 86 0" fill="none" stroke="#e0b36e" strokeWidth="7" strokeLinecap="round" />
          <path d="M255 348q-9-33 8-69 11-22 37-22t38 22q17 36 8 69-20 18-45 18t-46-18Z" fill="#d99c57" />
          <path d="M267 290q33 28 67 0m-65 25q30 22 63 0" fill="none" stroke="#efc77e" strokeWidth="6" strokeLinecap="round" />
          <circle cx="300" cy="224" r="31" fill="#e1b879" />
          <circle cx="300" cy="188" r="9" fill="#bd874f" />
          <path d="M270 222q-13-3-10 10 5 9 13 3m54-13q13-3 10 10-5 9-13 3" fill="#d3a768" />
          <path d="M285 228q7 6 14 0m4 0q7 6 14 0" fill="none" stroke="#72533d" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M294 239q6 4 12 0" fill="none" stroke="#9e6849" strokeWidth="2" strokeLinecap="round" />
          <path d="M276 250q24 12 48 0" fill="none" stroke="#efc77e" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {painting.scene === 'wildflowers' && (
        <>
          <path fill="#e8c9a9" d="M0 0h600v440H0z" />
          <path fill="#d9a987" d="M40 43h520v354H40z" opacity=".56" />
          <path d="M90 401q35-140 55-215m35 215q31-119 14-181m85 181q-10-157 44-240m48 240q38-140 88-205m34 205q-13-105 34-167" fill="none" stroke="#687b58" strokeWidth="9" strokeLinecap="round" />
          <path fill="#7f8e63" d="M145 320q-80-60-100-8 47 50 100 8m49 25q70-83 110-37-44 55-110 37m133-28q-73-65-107-15 40 51 107 15m74 40q54-75 99-37-34 51-99 37" />
          <g fill="#d98279"><circle cx="145" cy="184" r="29" /><circle cx="132" cy="170" r="17" /><circle cx="159" cy="170" r="17" /><circle cx="132" cy="197" r="17" /><circle cx="159" cy="197" r="17" /></g>
          <g fill="#f0cf88"><circle cx="194" cy="217" r="26" /><circle cx="183" cy="205" r="15" /><circle cx="205" cy="205" r="15" /><circle cx="183" cy="229" r="15" /><circle cx="205" cy="229" r="15" /></g>
          <g fill="#c984aa"><circle cx="323" cy="149" r="31" /><circle cx="309" cy="134" r="18" /><circle cx="338" cy="134" r="18" /><circle cx="309" cy="164" r="18" /><circle cx="338" cy="164" r="18" /></g>
          <g fill="#f1d48b"><circle cx="459" cy="193" r="30" /><circle cx="445" cy="178" r="17" /><circle cx="473" cy="178" r="17" /><circle cx="445" cy="207" r="17" /><circle cx="473" cy="207" r="17" /></g>
          <circle cx="145" cy="184" r="9" fill="#8d6949" /><circle cx="194" cy="217" r="8" fill="#8d6949" /><circle cx="323" cy="149" r="9" fill="#8d6949" /><circle cx="459" cy="193" r="9" fill="#8d6949" />
        </>
      )}
      {painting.scene === 'garden' && (
        <>
          <defs><linearGradient id={`${idPrefix}-garden-sky`} x2="0" y2="1"><stop stopColor="#f4d9ae" /><stop offset="1" stopColor="#f4edcf" /></linearGradient></defs>
          <path fill={`url(#${idPrefix}-garden-sky)`} d="M0 0h600v440H0z" />
          <circle cx="474" cy="91" r="43" fill="#f3c878" opacity=".92" />
          <path d="M49 105q18-24 43 0 25-25 46 1" fill="none" stroke="#fff9e8" strokeWidth="9" strokeLinecap="round" />
          <path fill="#b2c89d" d="M0 224q115-86 225-19t217-8 158 15v228H0z" />
          <path fill="#91ad7b" d="M0 275q121-72 235-9t217-4 148 5v173H0z" />
          <path fill="#7f9c6e" d="M0 320q103-54 211-4t216-1 173 1v124H0z" />
          <path d="M229 289V183q71-113 142 0v106" fill="none" stroke="#866849" strokeWidth="14" strokeLinecap="round" />
          <path d="M237 286V184q63-96 126 0v102" fill="none" stroke="#d7b783" strokeWidth="4" strokeLinecap="round" />
          <path d="M0 350q87-59 190-15t213 2 197-9v112H0z" fill="#66845f" />
          <path d="M206 440q61-80 82-187h24q23 108 82 187Z" fill="#d9bd94" />
          <path d="M244 389h108M263 345h72M281 306h35" stroke="#efe0bd" strokeWidth="5" strokeLinecap="round" />
          <path d="M0 382q43-43 92-8t112-14v80H0zm384-14q49-38 95 5t121-9v76H384z" fill="#54744e" />
          <path d="M234 198q-35-38-50-8 21 24 50 8m132-12q34-37 51-6-24 22-51 6m-126-36q-27-33-42-9 19 25 42 9m112-8q23-34 40-12-15 26-40 12" fill="#6c925e" />
          <GardenFlower x={72} y={265} petalColor="#df8791" centerColor="#f2ca70" scale={1.08} />
          <GardenFlower x={150} y={295} petalColor="#d7a2c2" centerColor="#f2ca70" scale={0.85} />
          <GardenFlower x={218} y={265} petalColor="#f2c56f" centerColor="#a96c4a" scale={0.76} />
          <GardenFlower x={389} y={277} petalColor="#f2d5a0" centerColor="#d98b71" scale={0.86} />
          <GardenFlower x={472} y={291} petalColor="#d98283" centerColor="#f2ca70" scale={1.04} />
          <GardenFlower x={548} y={252} petalColor="#f0c46f" centerColor="#9b7450" scale={0.82} />
          <g fill="#fff5df"><circle cx="113" cy="181" r="5" /><circle cx="495" cy="218" r="4" /><circle cx="420" cy="148" r="4" /></g>
        </>
      )}
      {painting.scene === 'abstract' && (
        <>
          <path fill="#e9d8bd" d="M0 0h600v440H0z" />
          <path fill="#54727b" d="M58 67q108-60 168 20t-22 146q-85 67-148 4T58 67z" />
          <path fill="#df836d" d="M311 63q119-27 188 63t-22 155q-67 56-140-12t-26-206z" />
          <path fill="#e9bb60" d="M87 265q103-76 180 13t20 115q-72 47-156 10t-44-138z" />
          <circle cx="416" cy="315" r="83" fill="#83916d" />
          <path d="M85 348q119-95 236-15t196-27" fill="none" stroke="#f6eee0" strokeWidth="15" strokeLinecap="round" />
          <g fill="#544e69"><circle cx="210" cy="115" r="12" /><circle cx="282" cy="179" r="8" /><circle cx="495" cy="113" r="10" /><circle cx="106" cy="311" r="9" /><circle cx="497" cy="349" r="12" /></g>
        </>
      )}
      {painting.scene === 'abstract-time' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-time-sky`} x2="0" y2="1">
              <stop stopColor="#303653" />
              <stop offset=".58" stopColor="#66536e" />
              <stop offset="1" stopColor="#d78c75" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-time-glass`} x2="1" y2="1">
              <stop stopColor="#d5e0cb" stopOpacity=".78" />
              <stop offset="1" stopColor="#efc981" stopOpacity=".28" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-time-glow`}>
              <stop stopColor="#f4d18d" stopOpacity=".62" />
              <stop offset="1" stopColor="#f4d18d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill={`url(#${idPrefix}-time-sky)`} d="M0 0h600v440H0z" />
          <circle cx="300" cy="220" r="225" fill={`url(#${idPrefix}-time-glow)`} />
          <circle cx="300" cy="220" r="173" fill="none" stroke="#f0d7ae" strokeOpacity=".44" strokeWidth="2" />
          <circle cx="300" cy="220" r="149" fill="none" stroke="#f0d7ae" strokeOpacity=".2" strokeWidth="1" strokeDasharray="2 12" />
          <path d="M129 220a171 171 0 0 1 77-141m265 141a171 171 0 0 1-77 141" fill="none" stroke="#83b8ae" strokeOpacity=".82" strokeWidth="8" strokeLinecap="round" />
          <path d="M206 79q94-44 188 0M206 361q94 44 188 0" fill="none" stroke="#e7b874" strokeWidth="4" strokeLinecap="round" />
          <path d="M225 84H375C373 142 347 179 300 220 253 179 227 142 225 84Z" fill={`url(#${idPrefix}-time-glass)`} stroke="#f2e3c2" strokeOpacity=".8" strokeWidth="4" />
          <path d="M225 356H375C373 298 347 261 300 220 253 261 227 298 225 356Z" fill={`url(#${idPrefix}-time-glass)`} stroke="#f2e3c2" strokeOpacity=".8" strokeWidth="4" />
          <path d="M236 97h128c-3 42-26 79-64 111-38-32-61-69-64-111Z" fill="#e6ac72" fillOpacity=".76" />
          <path d="M236 343h128c-3-42-26-79-64-111-38 32-61 69-64 111Z" fill="#78a8a0" fillOpacity=".8" />
          <path d="M283 202q17 8 34 0l-17 30Z" fill="#f8e6bb" />
          <g fill="#fff0ca">
            <circle cx="300" cy="238" r="3" /><circle cx="300" cy="250" r="4" /><circle cx="300" cy="264" r="3" />
            <circle cx="300" cy="280" r="5" /><circle cx="300" cy="299" r="3" />
          </g>
          <path d="M235 109q25 40 56 52m74-51q-25 40-56 52M235 331q25-40 56-52m74 52q-25-40-56-52" fill="none" stroke="#fff1d2" strokeOpacity=".56" strokeWidth="3" strokeLinecap="round" />
          <path d="M129 220h35m272 0h35M300 47v35m0 276v35" stroke="#f3d9a7" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
          <circle cx="164" cy="115" r="8" fill="#e9bb78" />
          <circle cx="436" cy="325" r="9" fill="#82b8ad" />
          <path d="m430 112 4 11 11 4-11 4-4 11-4-11-11-4 11-4zM168 305l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#f4e3bf" opacity=".85" />
        </>
      )}
      {painting.scene === 'quiet-portrait' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-portrait-wall`} x2="0" y2="1">
              <stop stopColor="#f1e4ce" />
              <stop offset="1" stopColor="#dfc6a4" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-portrait-sky`} x2="0" y2="1">
              <stop stopColor="#a8bdba" />
              <stop offset="1" stopColor="#f0c98e" />
            </linearGradient>
            <clipPath id={`${idPrefix}-portrait-window-clip`}>
              <path d="M354 317V160a88 88 0 0 1 176 0v157Z" />
            </clipPath>
          </defs>
          <path fill={`url(#${idPrefix}-portrait-wall)`} d="M0 0h600v440H0z" />
          <path fill="#c6a785" d="M0 352h600v88H0z" />
          <path fill="#b68e6a" d="M0 350h600v9H0z" />
          <g clipPath={`url(#${idPrefix}-portrait-window-clip)`}>
            <path fill={`url(#${idPrefix}-portrait-sky)`} d="M344 62h196v264H344z" />
            <circle cx="479" cy="142" r="30" fill="#f3d794" />
            <path fill="#8ca184" d="M344 247q51-69 103-18t93-6v103H344z" />
            <path fill="#617b67" d="M344 279q56-43 103-7t93-10v64H344z" />
          </g>
          <path d="M354 317V160a88 88 0 0 1 176 0v157Zm88-241v241m-88-93h176" fill="none" stroke="#876b50" strokeWidth="9" />
          <path d="M341 318h202v13H341z" fill="#9b7958" />
          <path d="M78 329q18-50 37-77m-14 78q34-70 62-85m-32 88q48-59 70-61" fill="none" stroke="#68845e" strokeWidth="6" strokeLinecap="round" />
          <path d="M77 327h102l-12 52H89z" fill="#bf7c5c" />
          <path d="M88 343h79" stroke="#e0aa7b" strokeWidth="5" />
          <path d="M206 345V278q0-34 34-34h42q32 0 32 34v67" fill="#a87956" />
          <path d="M195 342h157v16H195z" fill="#8f694c" />
          <path d="m210 357-7 65m132-65 8 65" fill="none" stroke="#8f694c" strokeWidth="9" strokeLinecap="round" />
          <path d="M231 346q26 22 73 0l17 63q-51 24-105 0Z" fill="#344b55" />
          <path d="M251 277q11-20 34-20t35 20l14 69q-51 25-102 0Z" fill="#b96e55" />
          <path d="M256 284q-21 25 7 47m49-47q21 25-7 47" fill="none" stroke="#a95e4a" strokeWidth="15" strokeLinecap="round" />
          <path d="M258 325q18-14 36 0" fill="none" stroke="#e5b68f" strokeWidth="11" strokeLinecap="round" />
          <rect x="266" y="302" width="25" height="24" rx="4" fill="#efe0c2" />
          <path d="M291 307h5q9 0 7 8-1 7-11 7" fill="none" stroke="#efe0c2" strokeWidth="4" />
          <path d="M271 297q4-7 0-12m9 12q4-7 0-12" fill="none" stroke="#f6eee0" strokeWidth="2" strokeLinecap="round" />
          <path d="M256 229q-7-29 14-50 24-18 48 0 16 15 11 49-6 33-37 34-29-2-36-33Z" fill="#d7a982" />
          <path d="M254 208q-1-34 30-42 34-6 49 23l-5 16q-10-19-28-20-20 18-44 13Z" fill="#51483f" />
          <path d="M261 198q8-11 20-12m23-1q12 2 19 12" fill="none" stroke="#b5a18a" strokeWidth="3" strokeLinecap="round" />
          <path d="M267 220q7 5 14 0m8 0q7 5 14 0" fill="none" stroke="#705448" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M278 239q9 7 19 0" fill="none" stroke="#9e6751" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M400 372h139v38H400z" fill="#efe3ce" stroke="#b59570" strokeWidth="2" />
          <text x="417" y="397" fill="#795d47" fontSize="13" fontFamily="DM Sans, sans-serif" letterSpacing="1.3">31 JAN · 1989</text>
        </>
      )}
      {painting.scene === 'family-support' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-family-sky`} x2="0" y2="1">
              <stop stopColor="#d8a781" />
              <stop offset="1" stopColor="#f1d8ae" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-family-glow`}>
              <stop stopColor="#fff0c8" stopOpacity=".88" />
              <stop offset="1" stopColor="#fff0c8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill={`url(#${idPrefix}-family-sky)`} d="M0 0h600v440H0z" />
          <circle cx="300" cy="205" r="205" fill={`url(#${idPrefix}-family-glow)`} />
          <path d="M80 363V227a220 220 0 0 1 440 0v136" fill="none" stroke="#f4e3bf" strokeOpacity=".8" strokeWidth="9" />
          <path fill="#ba9976" d="M0 357q108-39 202-2t197-2 201 3v84H0z" />
          <path fill="#8b755f" d="M0 389q110-26 209-3t198-1 193 1v54H0z" />
          <ellipse cx="300" cy="381" rx="158" ry="20" fill="#685548" opacity=".22" />
          <path d="M133 369q3-80 25-108 14-17 42-17t43 17q23 29 26 108Z" fill="#668477" />
          <circle cx="200" cy="213" r="36" fill="#d7a17c" />
          <path d="M164 213q-4-42 30-52 35-8 51 24l-4 23q-22-21-46-17-15 17-31 16Z" fill="#4a3e3a" />
          <path d="M185 218q6 5 12 0m8 0q6 5 12 0m-21 13q9 7 18 0" fill="none" stroke="#705048" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M374 369q3-80 25-108 14-17 42-17t43 17q23 29 26 108Z" fill="#8a6c85" />
          <circle cx="441" cy="213" r="36" fill="#bc8066" />
          <path d="M405 209q4-39 37-48 38-3 50 31l-4 24q-20-20-43-16-18 17-39 9Z" fill="#564943" />
          <path d="M426 218q6 5 12 0m8 0q6 5 12 0m-21 13q9 7 18 0" fill="none" stroke="#704c42" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M251 371q1-89 21-117 10-15 29-15t29 15q21 28 20 117Z" fill="#bd795e" />
          <circle cx="301" cy="218" r="34" fill="#e1b28c" />
          <path d="M267 216q-1-38 30-50 37-5 53 28l-3 24q-21-21-43-17-17 16-37 15Z" fill="#48403c" />
          <path d="M284 221q6 5 12 0m9 0q6 5 12 0m-21 13q9 7 18 0" fill="none" stroke="#745549" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M167 277q26 35 71 27m195-27q-26 35-71 27" fill="none" stroke="#d7a17c" strokeWidth="17" strokeLinecap="round" />
          <path d="M278 281q-26 30-56 4m157 0q-30 26-56-4" fill="none" stroke="#e1b28c" strokeWidth="16" strokeLinecap="round" />
          <circle cx="223" cy="285" r="9" fill="#e1b28c" />
          <circle cx="379" cy="285" r="9" fill="#d7a17c" />
          <g fill="#fff1d2"><circle cx="126" cy="184" r="5" /><circle cx="484" cy="165" r="4" /><circle cx="113" cy="315" r="3" /><circle cx="497" cy="310" r="3" /></g>
        </>
      )}
      {painting.scene === 'nun-chapter' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-nun-sky`} x2="0" y2="1">
              <stop stopColor="#9bafa2" />
              <stop offset="1" stopColor="#f0d7b1" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-nun-glow`}>
              <stop stopColor="#fff0cb" stopOpacity=".9" />
              <stop offset="1" stopColor="#fff0cb" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill={`url(#${idPrefix}-nun-sky)`} d="M0 0h600v440H0z" />
          <circle cx="300" cy="184" r="175" fill={`url(#${idPrefix}-nun-glow)`} />
          <rect x="190" y="24" width="220" height="26" rx="13" fill="#f2e5cc" fillOpacity=".9" />
          <text x="300" y="41" textAnchor="middle" fill="#725c49" fontSize="11" fontFamily="DM Sans, sans-serif" letterSpacing="1.5">DEC 2022 — JUN 2025</text>
          <path d="M126 369V225a174 174 0 0 1 348 0v144" fill="none" stroke="#f5e6c8" strokeOpacity=".76" strokeWidth="8" />
          <path fill="#73866c" d="M0 348q98-48 188-5t181-8 231 3v102H0z" />
          <path fill="#536d5b" d="M0 390q113-31 205-7t188-2 207 1v58H0z" />
          <path d="M491 325q-2-111-21-185m18 107q-48-43-80-41m78 4q43-43 76-37m-85-7q-25-40-54-47m59 37q34-37 65-42" fill="none" stroke="#655743" strokeWidth="9" strokeLinecap="round" />
          <g fill="#748a69">
            <ellipse cx="388" cy="155" rx="36" ry="17" transform="rotate(24 388 155)" />
            <ellipse cx="459" cy="180" rx="35" ry="16" transform="rotate(-18 459 180)" />
            <ellipse cx="398" cy="114" rx="34" ry="16" transform="rotate(42 398 114)" />
            <ellipse cx="476" cy="127" rx="35" ry="16" transform="rotate(-34 476 127)" />
            <ellipse cx="532" cy="160" rx="31" ry="15" transform="rotate(-18 532 160)" />
          </g>
          <ellipse cx="300" cy="371" rx="104" ry="23" fill="#685348" opacity=".28" />
          <path d="M209 370q12-35 45-37h92q33 2 45 37l-29 17h-124z" fill="#b77c71" />
          <path d="M232 356q35-25 68-3 33-22 68 3l20 24q-44 27-88 5-44 22-88-5Z" fill="#d4949a" />
          <path d="M248 331q4-87 21-111 11-16 31-16t31 16q17 24 21 111l-23 27h-58Z" fill="#d78f9a" />
          <path d="M279 211q21 22 42 0l20 25q-20 21-41 22-21-1-41-22Z" fill="#f3e7d4" />
          <path d="M273 237q27 23 54 0" fill="none" stroke="#a86470" strokeWidth="7" strokeLinecap="round" />
          <circle cx="300" cy="174" r="34" fill="#d8a17e" />
          <path d="M266 174q-2-39 34-42 36 3 34 42l-8-7q-26 7-52 0Z" fill="#765e58" />
          <path d="M277 176q6 4 12 0m22 0q6 4 12 0m-32 15q9 7 18 0" fill="none" stroke="#805849" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M267 261q-30 20-37 50m103-50q30 20 37 50" fill="none" stroke="#d8a17e" strokeWidth="16" strokeLinecap="round" />
          <path d="M271 308q27 23 58 0" fill="none" stroke="#f0d2b0" strokeWidth="13" strokeLinecap="round" />
          <circle cx="300" cy="308" r="7" fill="#b97b69" />
        </>
      )}
      {painting.scene === 'code-mobile' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-coding-room`} x2="0" y2="1">
              <stop stopColor="#202b42" />
              <stop offset="1" stopColor="#3c5265" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-coding-screen`} x2="0" y2="1">
              <stop stopColor="#17273c" />
              <stop offset="1" stopColor="#23394d" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-coding-glow`}>
              <stop stopColor="#e9b974" stopOpacity=".35" />
              <stop offset="1" stopColor="#e9b974" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill={`url(#${idPrefix}-coding-room)`} d="M0 0h600v440H0z" />
          <circle cx="284" cy="201" r="248" fill={`url(#${idPrefix}-coding-glow)`} />
          <path fill="#26364a" d="M0 315h600v125H0z" />
          <path d="M0 351h600" stroke="#65707a" strokeWidth="4" />
          <g fill="#e7c982">
            <circle cx="48" cy="69" r="2" /><circle cx="538" cy="57" r="2.5" /><circle cx="493" cy="98" r="1.8" />
            <circle cx="66" cy="143" r="1.8" /><circle cx="525" cy="207" r="2" />
          </g>
          <rect x="78" y="60" width="373" height="246" rx="14" fill="#121c2c" stroke="#718094" strokeWidth="3" />
          <rect x="91" y="73" width="347" height="218" rx="6" fill={`url(#${idPrefix}-coding-screen)`} />
          <path d="M91 102h347" stroke="#43566b" strokeWidth="2" />
          <g fill="#e98579"><circle cx="108" cy="88" r="4" /><circle cx="122" cy="88" r="4" /></g>
          <circle cx="136" cy="88" r="4" fill="#e9c57b" />
          <text x="369" y="92" fill="#9eafbf" fontSize="7" fontFamily="DM Sans, sans-serif" letterSpacing="1">DESKTOP</text>
          <g fill="#72859a" fontSize="8" fontFamily="monospace">
            <text x="105" y="125">01</text><text x="105" y="147">02</text><text x="105" y="169">03</text>
            <text x="105" y="191">04</text><text x="105" y="213">05</text><text x="105" y="235">06</text>
            <text x="105" y="257">07</text><text x="105" y="279">08</text>
          </g>
          <g fill="none" strokeLinecap="round" strokeWidth="5">
            <path d="M136 121h63m11 0h33" stroke="#85cbbd" />
            <path d="M151 143h44m12 0h66m12 0h39" stroke="#d88c8b" />
            <path d="M151 165h20m12 0h81" stroke="#d9bd7a" />
            <path d="M166 187h68m12 0h46" stroke="#86c8bc" />
            <path d="M151 209h51m12 0h96m12 0h38" stroke="#d88c8b" />
            <path d="M151 231h82m12 0h43" stroke="#d9bd7a" />
            <path d="M166 253h47m12 0h80" stroke="#86c8bc" />
            <path d="M151 275h36m12 0h62" stroke="#d88c8b" />
          </g>
          <path d="M66 306h399l43 43H24z" fill="#a5aebb" />
          <path d="M87 310h357l24 28H63z" fill="#455466" />
          <path d="M194 313h139l13 17H181z" fill="#708094" />
          <g stroke="#8794a2" strokeWidth="2">
            <path d="M91 317h83m4 0h81m4 0h82m4 0h91" />
            <path d="M78 326h97m4 0h91m4 0h91m4 0h95" />
          </g>
          <rect x="442" y="151" width="119" height="208" rx="21" fill="#111a28" stroke="#8995a2" strokeWidth="3" />
          <rect x="450" y="163" width="103" height="184" rx="13" fill="#f3efe7" />
          <rect x="450" y="163" width="103" height="43" rx="13" fill="#728d91" />
          <path d="M450 195h103v11H450z" fill="#728d91" />
          <rect x="482" y="169" width="40" height="5" rx="3" fill="#283448" />
          <circle cx="465" cy="184" r="9" fill="#e7c18d" />
          <path d="M480 181h51m-51 8h34" stroke="#edf0e8" strokeWidth="4" strokeLinecap="round" />
          <rect x="460" y="215" width="83" height="46" rx="7" fill="#d3e2dd" />
          <circle cx="478" cy="233" r="9" fill="#d99380" />
          <path d="M493 229h37m-37 9h28m-61 16h67" stroke="#718a8b" strokeWidth="3" strokeLinecap="round" />
          <rect x="460" y="270" width="37" height="51" rx="6" fill="#e5d1b3" />
          <rect x="503" y="270" width="40" height="51" rx="6" fill="#d9b8bb" />
          <path d="M468 303h22m-14-24h7m22 24h24m-15-24h8" stroke="#fff8ec" strokeWidth="4" strokeLinecap="round" />
          <path d="M474 333h55" stroke="#879397" strokeWidth="3" strokeLinecap="round" />
          <path d="M0 351h600v89H0z" fill="#59483f" />
          <path d="M0 351h600v10H0z" fill="#80624c" />
          <path d="M50 285h43v57H50z" fill="#d9c39d" />
          <path d="M92 296h7q15 0 15 15t-15 15h-7" fill="none" stroke="#d9c39d" strokeWidth="7" />
          <ellipse cx="70" cy="285" rx="21" ry="6" fill="#907c68" />
          <path d="M63 279q5-10 0-17m12 17q5-10 0-17" fill="none" stroke="#d8c6a9" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="369" cy="374" rx="13" ry="5" fill="#293642" />
          <circle cx="369" cy="373" r="2" fill="#82c5b5" />
        </>
      )}
      {painting.scene === 'single-love' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-love-heart`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#f18f8d" />
              <stop offset="1" stopColor="#bd526f" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-love-glow`}>
              <stop stopColor="#fff5df" stopOpacity=".88" />
              <stop offset="1" stopColor="#fff5df" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill="#f1ded3" d="M0 0h600v440H0z" />
          <path fill="#d9c8df" opacity=".72" d="M0 0h200v440H0z" />
          <path fill="#c6d4c4" opacity=".85" d="M438 0h162v440H438z" />
          <circle cx="93" cy="123" r="112" fill="#e6b5aa" opacity=".78" />
          <path d="M0 333q99-82 199-24t195 6 206-42v167H0z" fill="#e6c6b6" opacity=".75" />
          <circle cx="300" cy="218" r="170" fill={`url(#${idPrefix}-love-glow)`} />
          <circle cx="300" cy="218" r="151" fill="none" stroke="#fff9ee" strokeOpacity=".78" strokeWidth="2" />
          <path
            d="M300 340C265 308 166 237 166 167c0-47 34-77 77-68 25 5 45 24 57 45 12-21 32-40 57-45 43-9 77 21 77 68 0 70-99 141-134 173Z"
            fill={`url(#${idPrefix}-love-heart)`}
          />
          <path d="M198 178c4-26 20-42 43-43m79 9c16-16 33-21 50-16" fill="none" stroke="#ffd6c9" strokeOpacity=".82" strokeWidth="7" strokeLinecap="round" />
          <path d="M104 362q86-37 171-4t167 0 104-14" fill="none" stroke="#fff8eb" strokeOpacity=".78" strokeWidth="4" strokeLinecap="round" />
          <g fill="#fff7e9"><circle cx="150" cy="238" r="4" /><circle cx="449" cy="122" r="5" /><circle cx="477" cy="303" r="3" /><circle cx="116" cy="292" r="3" /></g>
        </>
      )}
      {painting.scene === 'self-love' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-self-love-sky`} x2="0" y2="1">
              <stop stopColor="#38374f" />
              <stop offset="1" stopColor="#a46d7d" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-self-love-light`}>
              <stop stopColor="#f4d493" stopOpacity=".94" />
              <stop offset="1" stopColor="#f4d493" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill={`url(#${idPrefix}-self-love-sky)`} d="M0 0h600v440H0z" />
          <circle cx="302" cy="190" r="176" fill={`url(#${idPrefix}-self-love-light)`} />
          <circle cx="302" cy="190" r="122" fill="#efc787" opacity=".56" />
          <path d="M0 310q92-69 180-5t190-10 230-18v163H0z" fill="#6e526e" opacity=".78" />
          <path d="M0 367q109-48 205-7t188-2 207-9v91H0z" fill="#463e59" />
          <path d="M72 248c42-41 86-44 122-19m-109 52q60-37 111-8" fill="none" stroke="#d59b8c" strokeOpacity=".64" strokeWidth="3" strokeLinecap="round" />
          <path d="M190 374q110-29 218 0" fill="none" stroke="#edc990" strokeOpacity=".76" strokeWidth="2" />
          <ellipse cx="302" cy="375" rx="96" ry="15" fill="#352f47" opacity=".5" />
          <path d="M241 350q7-87 30-120 12-18 31-18t31 18q23 33 30 120-49 32-122 0Z" fill="#80627d" />
          <circle cx="302" cy="160" r="39" fill="#e1ae8d" />
          <path d="M263 160q-4-48 33-61 36-9 58 22 10 16 6 46-17-5-27-24-26 23-68 17Z" fill="#443949" />
          <path d="M270 151q10-9 20-2m24 0q11-7 21 2" fill="none" stroke="#6b4d4b" strokeWidth="3" strokeLinecap="round" />
          <path d="M286 178q16 12 32 0" fill="none" stroke="#a56f61" strokeWidth="3" strokeLinecap="round" />
          <path d="M267 237c-39-5-55 27-34 51 18 20 48 22 72 8" fill="none" stroke="#e1ae8d" strokeWidth="20" strokeLinecap="round" />
          <path d="M337 237c39-5 55 27 34 51-18 20-48 22-72 8" fill="none" stroke="#e1ae8d" strokeWidth="20" strokeLinecap="round" />
          <circle cx="296" cy="296" r="10" fill="#e8b993" />
          <circle cx="308" cy="296" r="10" fill="#e8b993" />
          <path d="M266 222q-13-7-21 1m111-1q13-7 21 1" fill="none" stroke="#ad7e7b" strokeWidth="5" strokeLinecap="round" />
          <path d="M130 198q15-24 34-1-13 25-34 1m311 39q18-28 39-4-16 29-39 4m-291 98q12-19 27-2-10 19-27 2" fill="#e8a390" opacity=".86" />
          <g fill="#f3d89e"><circle cx="118" cy="145" r="4" /><circle cx="474" cy="156" r="5" /><circle cx="444" cy="326" r="3" /><circle cx="171" cy="344" r="3" /></g>
        </>
      )}
      {painting.scene === 'monsoon' && (
        <>
          <defs><linearGradient id={`${idPrefix}-sky`} x2="0" y2="1"><stop stopColor="#758f9b" /><stop offset="1" stopColor="#bac8bb" /></linearGradient></defs>
          <path fill={`url(#${idPrefix}-sky)`} d="M0 0h600v440H0z" />
          <path fill="#657e86" d="M0 252h600v188H0z" />
          <path fill="#df9c6c" d="M62 205h105v143H62z" /><path fill="#d3b17e" d="M193 158h128v190H193z" /><path fill="#bc7868" d="M347 220h82v128h-82z" /><path fill="#d2a27a" d="M451 178h95v170h-95z" />
          <path fill="#465f69" d="M62 189h105v18H62zM193 141h128v18H193zM347 204h82v16h-82zM451 161h95v17h-95z" />
          <g fill="#f3d09a"><path d="M83 231h22v31H83zM126 231h22v31h-22zM216 181h26v34h-26zM270 181h26v34h-26zM216 244h26v34h-26zM370 245h20v30h-20zM475 200h22v32h-22zM512 200h22v32h-22z" /></g>
          <path d="m39 60-39 99m124-138-38 96m133-74-37 95m115-132-37 92m118-52-38 97m139-139-40 100m105-38-37 93M89 179l-35 88m222-110-38 95m199-82-38 96m122-115-38 95" stroke="#e1eee6" strokeOpacity=".5" strokeWidth="5" />
        </>
      )}
      {painting.scene === 'life-ahead' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-future-sky`} x2="0" y2="1">
              <stop stopColor="#293c59" />
              <stop offset=".58" stopColor="#8a8790" />
              <stop offset="1" stopColor="#f0c58b" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-future-glow`}>
              <stop stopColor="#ffe8b1" stopOpacity=".9" />
              <stop offset="1" stopColor="#ffd99c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill={`url(#${idPrefix}-future-sky)`} d="M0 0h600v440H0z" />
          <circle cx="414" cy="204" r="151" fill={`url(#${idPrefix}-future-glow)`} />
          <circle cx="414" cy="218" r="43" fill="#ffe2a1" />
          <path fill="#626f72" d="M0 273q89-77 173-18t158 1 124-16 145 22v178H0z" />
          <path fill="#435b60" d="M0 314q91-57 184-9t170-5 119-13 127 17v136H0z" />
          <path fill="#687c69" d="M0 352q95-44 182-8t176-7 121-4 121 18v89H0z" />
          <path d="M255 440q28-60 72-102 44-42 61-90 11-31 17-57-52 51-112 74-59 23-111 17 58 26 86 55-43 38-79 103Z" fill="#e8bd80" />
          <path d="M270 440q28-58 72-100" fill="none" stroke="#f4d8a4" strokeOpacity=".65" strokeWidth="4" />
          <path d="M59 308V222h92v112H59zm15-64h20v25H74zm35 0h20v25h-20z" fill="#45515a" />
          <path d="M52 223h106l-53-42Z" fill="#384750" />
          <path d="M73 292h20v25H73zm43-29h19v22h-19z" fill="#edc58b" />
          <g fill="#f3d9a7" opacity=".8">
            <circle cx="74" cy="82" r="2" /><circle cx="146" cy="126" r="2.5" /><circle cx="220" cy="67" r="2" />
            <circle cx="286" cy="119" r="2" /><circle cx="505" cy="78" r="2.5" /><circle cx="551" cy="147" r="2" />
          </g>
          <path d="M282 329q-7-26 7-44 11-13 25 0 14 18 7 44Z" fill="#304452" />
          <circle cx="297" cy="274" r="12" fill="#c68e70" />
          <path d="M285 270q-1-13 12-17 13 3 14 16-11-6-26 1Z" fill="#35414a" />
          <path d="M287 331v25m22-25v25" stroke="#304452" strokeWidth="8" strokeLinecap="round" />
          <path d="M276 292q-9 13-6 28m39-28q11 13 7 28" fill="none" stroke="#c68e70" strokeWidth="7" strokeLinecap="round" />
          <path d="M205 377q8-17 16 0m-25 16q9-19 18-1m167-9q8-18 17 0m113 7q9-20 18-1" fill="none" stroke="#e5c27e" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {painting.scene === 'fortune-message' && (
        <>
          <defs>
            <linearGradient id={`${idPrefix}-fortune-night`} x2="0" y2="1">
              <stop stopColor="#293246" />
              <stop offset="1" stopColor="#5c5660" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-fortune-wood`} x2="1">
              <stop stopColor="#9b672e" />
              <stop offset=".5" stopColor="#edcc88" />
              <stop offset="1" stopColor="#a7773e" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-fortune-light`}>
              <stop stopColor="#e9c47d" stopOpacity=".46" />
              <stop offset="1" stopColor="#e9c47d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path fill={`url(#${idPrefix}-fortune-night)`} d="M0 0h600v440H0z" />
          <circle cx="304" cy="216" r="205" fill={`url(#${idPrefix}-fortune-light)`} />
          <path fill="#403b42" d="M0 343q125-22 250 0t350 0v97H0z" />
          <path d="M0 358q124-14 251 2t349-3" fill="none" stroke="#746254" strokeWidth="3" />
          <g fill="#e9d8b5" opacity=".8">
            <circle cx="96" cy="83" r="3" /><circle cx="185" cy="135" r="2" /><circle cx="465" cy="78" r="3" />
            <circle cx="512" cy="174" r="2" /><circle cx="123" cy="227" r="2" />
          </g>
          <g fill="none" strokeLinecap="round">
            <path d="M218 300 185 147" stroke="#916336" strokeWidth="13" />
            <path d="M246 296 236 126" stroke="#d4aa67" strokeWidth="12" />
            <path d="M272 298 287 148" stroke="#a8753c" strokeWidth="13" />
            <path d="M385 297 416 150" stroke="#c39553" strokeWidth="13" />
            <path d="M414 301 461 170" stroke="#8f6638" strokeWidth="12" />
          </g>
          <path d="M167 287h266l-27 111q-106 29-212 0Z" fill="#79502d" />
          <ellipse cx="300" cy="288" rx="134" ry="31" fill="#c29454" />
          <ellipse cx="300" cy="288" rx="117" ry="20" fill="#302c31" />
          <path d="M190 303q110 37 220 0" fill="none" stroke="#d4aa67" strokeOpacity=".7" strokeWidth="4" />
          <g transform="rotate(8 341 218)">
            <rect x="317" y="79" width="48" height="226" rx="12" fill={`url(#${idPrefix}-fortune-wood)`} stroke="#75502e" strokeWidth="2" />
            <path d="M324 94v194" stroke="#fff0cb" strokeOpacity=".38" strokeWidth="3" strokeLinecap="round" />
            <text x="341" y="143" textAnchor="middle" fill="#493522" fontSize="18" fontFamily="'Noto Serif CJK SC', 'Songti SC', serif">云开</text>
            <text x="341" y="172" textAnchor="middle" fill="#493522" fontSize="18" fontFamily="'Noto Serif CJK SC', 'Songti SC', serif">月明</text>
            <circle cx="341" cy="235" r="14" fill="#76502e" opacity=".82" />
            <text x="341" y="241" textAnchor="middle" fill="#f3d9a7" fontSize="15" fontFamily="'Noto Serif CJK SC', 'Songti SC', serif">签</text>
          </g>
          <path d="M266 376h68" stroke="#d8b270" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function PaintGallery() {
  const filters = ['All', 'Landscapes', 'Botanical', 'Dreamscapes', 'Portraits', 'Family', 'Digital Craft', 'Abstract'];
  const [activeFilter, setActiveFilter] = React.useState('All');
  const [selectedPainting, setSelectedPainting] = React.useState(null);
  const dialogRef = React.useRef(null);
  const visiblePaintings = activeFilter === 'All'
    ? galleryPaintings
    : galleryPaintings.filter((painting) => painting.category === activeFilter);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (selectedPainting && !dialog.open) dialog.showModal();
    if (!selectedPainting && dialog.open) dialog.close();
    return undefined;
  }, [selectedPainting]);

  return (
    <>
      <section className="paint-gallery" aria-labelledby="paint-gallery-heading">
        <div className="paint-gallery-intro">
          <div>
            <p className="paint-gallery-kicker"><Palette size={15} aria-hidden="true" /> The little art room</p>
            <h2 id="paint-gallery-heading">A little color, <em>a little calm.</em></h2>
          </div>
          <p>Original digital color studies made for a slower scroll. Pick a frame to take a closer look.</p>
        </div>
        <div className="paint-gallery-toolbar">
          <div className="paint-gallery-filters" aria-label="Filter paintings">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? 'is-active' : ''}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <span>{String(visiblePaintings.length).padStart(2, '0')} pieces</span>
        </div>
        <div className="paint-gallery-grid">
          {visiblePaintings.map((painting, index) => (
            <button
              type="button"
              className="paint-gallery-card"
              key={painting.title}
              onClick={() => setSelectedPainting(painting)}
              aria-label={`View ${painting.title}, ${painting.category.toLowerCase()} painting`}
            >
              <span className="paint-gallery-frame"><PaintingArtwork painting={painting} /></span>
              <span className="paint-gallery-card-info">
                <span><strong>{painting.title}</strong><small>{painting.category} · {painting.medium}</small></span>
                <span className="paint-gallery-index">{String(index + 1).padStart(2, '0')}</span>
              </span>
            </button>
          ))}

          
        </div>

          
       

        <p className="paint-gallery-note">A quiet corner for color, light, and little imagined places.</p>
      </section>
      <dialog
        className="paint-gallery-dialog"
        ref={dialogRef}
        aria-labelledby="paint-gallery-dialog-title"
        onClose={() => setSelectedPainting(null)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') dialogRef.current?.close();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        {selectedPainting && (
          <div className="paint-gallery-detail">
            <button className="paint-gallery-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close painting details">×</button>
            <div className="paint-gallery-detail-art"><PaintingArtwork painting={selectedPainting} /></div>
            <div className="paint-gallery-detail-copy">
              <p>{selectedPainting.category} · {selectedPainting.medium}</p>
              <h2 id="paint-gallery-dialog-title">{selectedPainting.title}</h2>
              <span>{selectedPainting.description}</span>
              <div className="paint-gallery-swatches" aria-label="Artwork color palette">
                {selectedPainting.colors.map((color) => <i key={color} style={{ backgroundColor: color }} />)}
              </div>
            </div>
          </div>
        )}


      </dialog>
    </>
  );
}

const myanmarMonthRanges = [
  { start: '2027-01-01', name: 'Pyatho' },
  { start: '2027-02-06', name: 'Tabodwe' },
  { start: '2027-03-08', name: 'Tabaung' },
  { start: '2027-04-17', name: 'Tagu' },
  { start: '2027-05-15', name: 'Kason' },
  { start: '2027-06-13', name: 'Nayon' },
  { start: '2027-07-12', name: 'Waso' },
  { start: '2027-08-11', name: 'Wagaung' },
  { start: '2027-09-10', name: 'Tawthalin' },
  { start: '2027-10-09', name: 'Thadingyut' },
  { start: '2027-11-08', name: 'Tazaungmon' },
  { start: '2027-12-08', name: 'Nadaw' },
];

function getMyanmarMonthName(date) {
  const dateKey = date.toISOString().slice(0, 10);
  let name = 'Pyatho';

  for (const range of myanmarMonthRanges) {
    if (dateKey >= range.start) name = range.name;
  }

  return name;
}

function getMoonInfo(date) {
  const lunarCycle = 29.530588853;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14) / 86400000;
  const age = ((date.getTime() / 86400000 - knownNewMoon) % lunarCycle + lunarCycle) % lunarCycle;
  const phaseIndex = Math.floor((age / lunarCycle) * moonPhaseNames.length) % moonPhaseNames.length;
  const phase = moonPhaseNames[phaseIndex];
  const fullMoon = phase === 'Full moon';
  const newMoon = phase === 'New moon';
  const lunarDay = age < lunarCycle / 2
    ? Math.min(15, Math.max(1, Math.ceil(age)))
    : Math.min(15, Math.max(1, Math.ceil(age - lunarCycle / 2)));

  return {
    phase,
    phaseIndex,
    lunarDay,
    lunarPeriod: age < lunarCycle / 2 ? 'Waxing lunar fortnight' : 'Waning lunar fortnight',
    fullMoon,
    newMoon,
    glyph: ['●', '◔', '◑', '◕', '◉', '◕', '◐', '◔'][phaseIndex],
  };
}

function MyanmarHolidayCalendar() {
  const holidaysByDate = new Map(myanmarHolidays.map((holiday) => [holiday.date, holiday.name]));
  const [selectedDay, setSelectedDay] = React.useState(null);

  React.useEffect(() => {
    if (!selectedDay) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedDay(null);
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [selectedDay]);

  const selectedDate = selectedDay
    ? new Intl.DateTimeFormat('en', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(`${selectedDay.date}T12:00:00Z`))
    : '';

  return (
    <>
      <section className="new-subpage-hero mm-calendar-hero">
        <p>Myanmar · Public holidays</p>
        <h1>Days to <em>remember.</em></h1>
        <p>A year at a glance, with Myanmar public holidays and month names marked across the calendar.</p>
      </section>

      <section className="mm-calendar-section" aria-label={`Myanmar ${calendarYear} holiday calendar`}>
        <div className="mm-calendar-heading">
          <div>
            <p className="mm-calendar-kicker">Annual calendar</p>
            <h2>{calendarYear} <span>Myanmar</span></h2>
          </div>
          <div className="mm-calendar-legend" aria-label="Calendar legend">
            <p><span className="mm-holiday-key" aria-hidden="true" /> Public holiday</p>
            <p><span className="mm-birthday-key" aria-hidden="true" /> Birthday</p>
            <p><span className="mm-launch-key" aria-hidden="true" /> Senlasy launch day</p>
            <p><span className="mm-challenge-key" aria-hidden="true" /> 31-day challenge complete</p>
            <p><span className="mm-full-moon-key" aria-hidden="true">◉</span> Full moon</p>
            <p><span className="mm-new-moon-key" aria-hidden="true">●</span> New moon</p>
          </div>
        </div>

        <div className="mm-calendar-grid">
          {calendarMonths.map((month, monthIndex) => {
            const firstWeekday = new Date(Date.UTC(calendarYear, monthIndex, 1)).getUTCDay();
            const daysInMonth = new Date(Date.UTC(calendarYear, monthIndex + 1, 0)).getUTCDate();
            const daySlots = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;

            return (
              <article className="mm-month-card" key={month}>
                <h3>
                  {month}
                  <span className="mm-myanmar-month">{getMyanmarMonthName(new Date(Date.UTC(calendarYear, monthIndex, 15)))}</span>
                </h3>
                <div className="mm-month-grid" role="group" aria-label={`${month} ${calendarYear}`}>
                  {calendarWeekdays.map((weekday) => (
                    <span className="mm-weekday" key={weekday}>{weekday}</span>
                  ))}
                  {Array.from({ length: daySlots }, (_, slot) => {
                    const day = slot - firstWeekday + 1;
                    if (day < 1 || day > daysInMonth) {
                      return <span className="mm-calendar-empty" key={`empty-${slot}`} />;
                    }

                    const date = `${calendarYear}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    const holiday = holidaysByDate.get(date);
                    const isBirthday = date === birthdayDate;
                    const isLaunchDay = date === senlasyLaunchDate;
                    const isChallengeComplete = date === challengeCompleteDate;
                    const moon = getMoonInfo(new Date(`${date}T12:00:00Z`));
                    const moonDescription = `${moon.phase}; lunar day ${moon.lunarDay}, ${moon.lunarPeriod}`;
                    const dateLabel = [
                      holiday,
                      isBirthday ? 'Birthday' : null,
                      isLaunchDay ? 'Senlasy launch day' : null,
                      isChallengeComplete ? '31-day skill challenge complete' : null,
                      moonDescription,
                    ].filter(Boolean).join(' · ');
                    const hasCalendarMarker = Boolean(holiday || isBirthday || isLaunchDay || isChallengeComplete);
                    return (
                      <button
                        type="button"
                        className={`mm-calendar-day ${holiday ? 'is-holiday' : ''} ${isBirthday ? 'is-birthday' : ''} ${isLaunchDay ? 'is-launch-day' : ''} ${isChallengeComplete ? 'is-challenge-complete' : ''}`}
                        key={date}
                        onClick={() => setSelectedDay({
                          date,
                          day,
                          month,
                          monthIndex,
                          holiday,
                          isBirthday,
                          isLaunchDay,
                          isChallengeComplete,
                          moon,
                        })}
                        aria-label={`Show details for ${month} ${day}${dateLabel ? ` — ${dateLabel}` : ''}`}
                        title={dateLabel || undefined}
                      >
                        <time dateTime={date} aria-label={`${month} ${day}${dateLabel ? ` — ${dateLabel}` : ''}`} title={dateLabel || undefined}>
                          {day}
                        </time>
                        <small className={`mm-moon-mark is-${moon.phaseIndex}`} aria-label={moonDescription} title={moonDescription}>
                          {moon.glyph}
                        </small>
                        {hasCalendarMarker && <i aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mm-holiday-list">
          <div className="mm-holiday-list-heading">
            <p className="mm-calendar-kicker">Marked dates</p>
            <p>{myanmarHolidays.length} public holiday dates</p>
          </div>
          <ul>
            {myanmarHolidays.map((holiday) => {
              const date = new Date(`${holiday.date}T00:00:00Z`);
              return (
                <li key={holiday.date}>
                  <time dateTime={holiday.date}>
                    {new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(date)}
                  </time>
                  <span>{holiday.name}</span>
                </li>
              );
            })}
          </ul>
          <p className="mm-holiday-note">
            Dates are based on the published 2027 Myanmar holiday calendar. Lunar and religious holidays may be adjusted; please confirm locally before making plans.
            {' '}<a href="https://www.officeholidays.com/countries/myanmar/2027" target="_blank" rel="noreferrer">Holiday date reference</a>.
          </p>
        </div>
      </section>
      {selectedDay && (
        <div className="mm-day-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedDay(null);
        }}>
          <section
            className="mm-day-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mm-day-modal-title"
          >
            <button
              type="button"
              className="mm-day-modal-close"
              onClick={() => setSelectedDay(null)}
              aria-label="Close day details"
            >
              ×
            </button>
            <p className="mm-calendar-kicker">Day details</p>
            <h2 id="mm-day-modal-title">{selectedDate}</h2>
            <div className="mm-day-moon" aria-label={selectedDay.moon.phase}>
              <span>{selectedDay.moon.glyph}</span>
              <div>
                <strong>{selectedDay.moon.phase}</strong>
                <p>{selectedDay.moon.lunarPeriod} · Lunar day {selectedDay.moon.lunarDay}</p>
              </div>
            </div>
            <dl className="mm-day-details">
              <div>
                <dt>Myanmar month</dt>
                <dd>{getMyanmarMonthName(new Date(`${selectedDay.date}T12:00:00Z`))}</dd>
              </div>
              <div>
                <dt>Solar date</dt>
                <dd>{selectedDay.date}</dd>
              </div>
              {selectedDay.holiday && (
                <div>
                  <dt>Public holiday</dt>
                  <dd>{selectedDay.holiday}</dd>
                </div>
              )}
              {selectedDay.isBirthday && (
                <div>
                  <dt>Special date</dt>
                  <dd>Birthday</dd>
                </div>
              )}
              {selectedDay.isLaunchDay && (
                <div>
                  <dt>Special date</dt>
                  <dd>Senlasy launch day</dd>
                </div>
              )}
              {selectedDay.isChallengeComplete && (
                <div>
                  <dt>Achievement</dt>
                  <dd>31 days skill set challenge complete</dd>
                </div>
              )}
            </dl>
          </section>
        </div>
      )}
    </>
  );
}

const servicePackages = [
  {
    number: '01',
    icon: faCompassDrafting,
    name: 'UI/UX Design',
    summary: 'Thoughtful interfaces and clear user flows that make digital products easier to use.',
    features: ['User research and flows', 'Wireframes and visual design', 'Interactive prototypes', 'Developer handoff'],
  },
  {
    number: '02',
    icon: faMobileScreenButton,
    name: 'Mobile MVP',
    summary: 'The essential first version of your mobile app, ready to test with real users.',
    features: ['Android or iOS app', 'Core user flows', 'API integration', 'Test-ready build'],
    featured: true,
    recommended: false,
  },
 
];

const skillPaths = [
  {
    icon: faAndroid,
    title: 'Kotlin',
    chapter: 'Mobile',
    period: 'Professional',
  },
  {
    icon: faApple,
    title: 'Swift',
    chapter: 'Mobile',
    period: 'Intermediate',
  },
  {
    icon: faMicrochip,
    title: 'Rust',
    chapter: 'Languages',
    period: 'Future',
  },
  {
    icon: faMicrochip,
    title: 'Python',
    chapter: 'AI & Data',
    period: 'Beginner',
  },
  {
    icon: faMicrochip,
    title: 'TypeScript',
    chapter: 'Languages',
    period: 'Future',
  },
  {
    icon: faMobileScreenButton,
    title: 'KMP',
    chapter: 'Mobile',
    period: 'Future',
  },
];

// const serviceAreas = [
//   // 'UI/UX design',
//   // 'Mobile MVP',
//   // 'AI model building',
// ];

const favoriteBooks = [
  {
    title: '1Q84',
    author: 'Haruki Murakami',
    description: 'I enjoyed how the story gradually unfolds. Its layered, dreamlike world kept me curious through the end.',
  },
  {
    title: 'Kafka on the Shore',
    author: 'Haruki Murakami',
    description: 'This story felt like a journey inward and made me reflect on my own inner world.',
  },
  {
    title: 'Dhammapada',
    author: 'Buddha',
    description: 'I return to these teachings for guidance on values, compassion, and the beginnings of a good life.',
  },
];

const personalQuotes = [
  'စိတ်ရှင်းရင် လမ်းရှင်းတယ်။',
  'ကိုယ်ရွေးချယ်သောလမ်းမှာ တွေ့ကြုံသမျှ ကောင်းမွေ ဆိုးမွေ အားလုံးကို လက်ခံ ရင်ဆိုင်နိုင်စွမ်း ရှိရမယ်။',
  'ရိုးသားခြင်းဂုဏ် လူတိုင်းမှာ မရှိဘူး။ ဘာပဲဖြစ်ဖြစ် မင်းရိုးသားပါ။',
  'ဆန္ဒကို သိက္ခာဖြင့် ထိန်းပါ။',
  'အိမ်တံခါးကို ခဲနဲ့ပေါက်တာတောင် မယိမ်းယိုင်တာ မင်းစိတ်တံခါးလည်း လုံခြုံအောင် ထိန်းသင့်တယ်။',
  'ဘယ်သူတွေ ဘာပြောပြော နောက်ဆုံး ဆုံးဖြတ်ချက်က ကိုယ်ကိုတိုင်ပါပဲ။',
  'ဘယ်သူမပြု မိမိမှုပါပဲ။',
  'စိတ်ထားကောင်းဖို့က ပထမ။',
  'အမုန်းတရားဆိုတာ သဲလိုပဲ လေးတယ်။',
];

const admiredVoiceNotes = [
  {
    person: 'Barack Obama',
    kind: 'Selected quotation',
    message: 'If you run you stand a chance of losing, but if you don’t run you’ve already lost.',
    attribution: 'Barack Obama',
  },
  {
    person: 'Barack Obama',
    kind: 'Selected quotation',
    message: 'Change will not come if we wait for some other person or some other time. We are the ones we’ve been waiting for. We are the change that we seek.',
    attribution: 'Barack Obama',
  },
  {
    person: 'Aung San Suu Kyi',
    kind: 'Selected quotation',
    message: 'It is not power that corrupts but fear. Fear of losing power corrupts those who wield it and fear of the scourge of power corrupts those who are subject to it.',
    attribution: 'Aung San Suu Kyi',
  },
  {
    person: 'Aung San Suu Kyi',
    kind: 'Selected quotation',
    message: 'Humor is one of the best ingredients of survival.',
    attribution: 'Aung San Suu Kyi',
  },
  {
    person: 'Aung San Suu Kyi',
    kind: 'Selected quotation',
    message: 'There is a time to be quiet and a time to talk.',
    attribution: 'Aung San Suu Kyi',
  },
  {
    person: 'Oprah Winfrey',
    kind: 'Selected quotation',
    message: 'Where there is no struggle, there is no strength.',
    attribution: 'Oprah Winfrey',
  },
  {
    person: 'Oprah Winfrey',
    kind: 'Selected quotation',
    message: 'With age comes the understanding and appreciation of your most important asset, your health.',
    attribution: 'Oprah Winfrey',
  },
  {
    person: 'Helen Keller',
    kind: 'Selected quotation',
    message: 'Never bend your head. Always hold it high. Look the world straight in the eye.',
    attribution: 'Helen Keller',
  },
];

const xFeedTopics = [
  { topic: '#AI', detail: 'agents · tools', count: '12.4K' },
  { topic: '#ProductDesign', detail: 'systems · UX', count: '8.7K' },
  { topic: '#OpenSource', detail: 'build · share', count: '6.2K' },
];

const premadeProducts = [
  {
    number: '01',
    name: 'Mobile POS Starter',
    price: 'From $650',
    summary: 'A small mobile point-of-sale app foundation for shops, counters, and service businesses.',
    features: ['Product and price list', 'Cart and checkout flow', 'Sales-ready structure'],
  },
  {
    number: '02',
    name: 'Fancy Landing Template',
    price: 'From $350',
    summary: 'A polished landing page template for launching a product, service, app, or personal brand.',
    features: ['Responsive visual design', 'Hero and feature sections', 'Contact and CTA sections'],
    featured: true,
  },
  {
    number: '03',
    name: 'Business Dashboard',
    price: 'From $850',
    summary: 'A clear web dashboard for managing customers, content, activity, and business data.',
    features: ['Responsive admin panel', 'User and data management', 'Reports and activity views'],
  },
  {
    number: '04',
    name: 'Custom Product Starter',
    price: 'From $500',
    summary: 'A reusable starting point for a booking tool, community app, inventory system, or another focused idea.',
    features: ['Core screens and user flow', 'Customizable product structure', 'Ready for feature expansion'],
  },
];

const faqs = [
  {
    question: 'What services do you offer?',
    answer: 'I provide UI/UX design, Mobile MVP development, and AI model building.',
  },
  {
    question: 'Which service package is right for my project?',
    answer: 'I provide UI/UX Design, Mobile MVP, and AI Model Building. I can recommend the best starting point after learning about your idea and goals.',
  },
  {
    question: 'How long does a project usually take?',
    answer: 'A UI/UX project can take a few weeks. A Mobile MVP or AI model project usually takes longer depending on the scope, integrations, and review rounds. You will receive a clear delivery plan before work begins.',
  },
  {
    question: 'Can you work with an existing design or codebase?',
    answer: 'Yes. I can continue an existing project, improve an interface, add new features, connect APIs, or help bring an unfinished product to launch.',
  },
  {
    question: 'Do you provide support after delivery?',
    answer: 'Yes. Launch support, bug fixes, improvements, hosting guidance, and ongoing maintenance can be arranged as a separate support plan or an as-needed service.',
  },
  {
    question: 'How do we get started?',
    answer: 'Send a short message about your business, what you want to build, and your target timeline. I will help clarify the best service, define the first version, and prepare a straightforward quote.',
  },
];

const assistantKnowledge = [
  {
    question: 'What services do you offer?',
    keywords: ['service', 'offer', 'help', 'build'],
    answer: 'I provide UI/UX design, Mobile MVP development, and AI model building.',
  },
  {
    question: 'How much does a project cost?',
    keywords: ['price', 'cost', 'budget', 'how much', 'pricing', 'package'],
    answer: 'I prepare a quote after learning about your product, users, goals, and timeline. Email me to discuss the right service for your needs.',
  },
  {
    question: 'Do you design mobile app interfaces?',
    keywords: ['ui', 'ux', 'design', 'interface', 'screen', 'prototype'],
    answer: 'Yes. I can map user journeys, design mobile screens, create an interactive prototype, and prepare a clear handoff for development.',
  },
  {
    question: 'Can you build an AI-powered product?',
    keywords: ['ai', 'artificial intelligence', 'machine learning', 'chatbot', 'automation'],
    answer: 'Yes. I can help plan and integrate practical AI features such as assistants, content tools, recommendations, search, and workflow automation.',
  },
  {
    question: 'Do you build for Android and iOS?',
    keywords: ['android', 'ios', 'iphone', 'mobile app', 'phone'],
    answer: 'Yes. I can build for Android, iOS, or both, depending on the product goals, budget, and launch plan.',
  },
  {
    question: 'How long does a project take?',
    keywords: ['time', 'long', 'timeline', 'deadline', 'weeks', 'duration'],
    answer: 'A UI/UX project can take a few weeks. A Mobile MVP or AI model project takes longer depending on the scope, integrations, and review rounds. I provide a delivery plan before work begins.',
  },
  {
    question: 'Are you available in Yangon?',
    keywords: ['yangon', 'onsite', 'location', 'where', 'office'],
    answer: 'Yes. I am available for onsite work in Yangon and remote projects for international clients.',
  },
  {
    question: 'What are your working hours?',
    keywords: ['working hours', 'available', 'schedule', 'hours', 'time zone'],
    answer: 'My usual working hours are Monday to Friday, 09:00–16:00 Yangon time (MMT / UTC+6:30).',
  },
  {
    question: 'Which payment methods do you accept?',
    keywords: ['payment', 'pay', 'paypal', 'kpay', 'western union'],
    answer: 'Payment is available through PayPal, KPay, or Western Union.',
  },
  {
    question: 'Can you work with existing code?',
    keywords: ['existing code', 'codebase', 'unfinished', 'continue', 'improve'],
    answer: 'Yes. I can continue an existing project, improve an interface, add features, connect APIs, fix issues, or help bring an unfinished product to launch.',
  },
  {
    question: 'Do you provide support after launch?',
    keywords: ['support', 'maintenance', 'after launch', 'bug', 'update'],
    answer: 'Yes. Launch support, bug fixes, improvements, hosting guidance, and ongoing maintenance can be arranged as a separate support plan or an as-needed service.',
  },
  {
    question: 'How can I contact you?',
    keywords: ['contact', 'email', 'message', 'phone'],
    answer: 'You can contact me by email at xiaoyuandevlab@gmail.com or by WhatsApp/Viber at +959 899 130 317.',
  },
];

const projects = [
  {
    number: '01',
    title: 'Dhammapada-reader',
    type: 'Buddhism · macOS · 2020',
    link: 'https://dhammapada-reader.web.app',
    androidLink: 'https://apkpure.com/dhammapada/com.senlasy.dhammapada',
    developerLink: 'https://apkpure.com/developer/Xiao%20Yuan%20Lv',
    macLink: '/downloads/Dhammapada-macOS.zip',
    accent: 'gold',
    mark: 'A',
  },
  {
    number: '02',
    title: 'Planetz',
    type: 'Space · 2021',
    link: 'https://apkpure.com/planetz/com.senlasy.planetz',
    accent: 'yellow',
    mark: 'B',
  },
  {
    number: '03',
    title: 'Senlasy',
    type: 'Social · 2026',
    link: '#',
    accent: 'sunset',
    mark: 'S',
    current: true,
  },
];

const projectTypes = [
  { id: 'hotel-booking-system', title: 'Hotel Booking System', category: 'Travel & hospitality', icon: BedDouble, stack: ['C#', 'ASP.NET'], experienceId: 'myanmar-hyperion' },
  { id: 'hospital-management-system', title: 'Hospital Management System', category: 'Healthcare', icon: Hospital, stack: ['Windows .NET'], experienceId: 'myanmar-hyperion' },
  { id: 'food-ordering-system', title: 'Food Ordering System', category: 'Food & delivery', icon: UtensilsCrossed, stack: ['Android'], experienceId: 'trust-venture' },
  { id: 'myanmar-calendar-app', title: 'Myanmar Calendar App', category: 'Local utility', icon: CalendarDays, stack: ['Android'], experienceId: 'new-worth' },
  { id: 'myanmar-unit-converter-app', title: 'Myanmar Unit Converter App', category: 'Local utility', icon: Ruler, stack: ['Android'], experienceId: 'new-worth' },
  { id: 'membership-app', title: 'Membership App', category: 'Community & membership', icon: UsersRound, stack: ['Android'], experienceId: 'linkup-crm' },
  { id: 'chat-system', title: 'Chat System', category: 'Communication', icon: MessageCircle, stack: ['Android'], experienceId: 'linkup-crm' },
  { id: 'volunteer-social-network', title: 'Volunteer Social Network', category: 'Vibe coding · Social impact', icon: HandHeart, stack: ['Android', 'React', 'Node.js', 'Machine Learning'], inProgressStack: ['iOS'], experienceId: 'personal-project' },
  { id: 'ambulance-driver-app', title: 'Ambulance Driver App', category: 'Healthcare & transport', icon: Ambulance, stack: ['Android'], experienceId: 'freelance-android' },
  { id: 'motorcycle-safety-app', title: 'Motorcycle Safety App with AI API', category: 'AI & road safety', icon: Bike, stack: ['FastAPI', 'iOS'], experienceId: 'uit-ai-project' },
  { id: 'pos-system', title: 'POS System', category: 'Retail & commerce', icon: Store, stack: ['Android'], experienceId: 'trust-venture' },
  { id: 'pharmacy-pos-system', title: 'Pharmacy POS System', category: 'Pharmacy & retail', icon: Pill, stack: ['Windows', 'C#', '.NET'], experienceId: 'myanmar-hyperion' },
];

function ProjectsPage() {
  const [selectedTechnology, setSelectedTechnology] = React.useState('all');
  const [selectedCompany, setSelectedCompany] = React.useState('all');
  const technologies = [...new Set(projectTypes.flatMap((project) => [...project.stack, ...(project.inProgressStack || [])]))];
  const companies = [...new Set(projectTypes.map((project) => experienceById[project.experienceId]?.company).filter(Boolean))];
  const filteredProjectTypes = projectTypes.filter((project) => (
    (selectedTechnology === 'all' || project.stack.includes(selectedTechnology) || project.inProgressStack?.includes(selectedTechnology))
    && (selectedCompany === 'all' || experienceById[project.experienceId]?.company === selectedCompany)
  ));

  return (
    <>
      <section className="new-subpage-hero project-types-hero">
        <p>Selected experience · Project types</p>
        <h1>Products I’ve <em>worked on.</em></h1>
        <p>A selection of the apps and systems I’ve worked on across everyday utilities, business tools, and services.</p>
      </section>
      <section className="project-types" aria-labelledby="project-types-heading">
        <div className="project-types-heading">
          <div>
            <p className="project-types-kicker">Across different industries</p>
            <h2 id="project-types-heading">A little of <em>everything.</em></h2>
          </div>
          <span>{filteredProjectTypes.length} of {projectTypes.length} projects</span>
        </div>
        <div className="project-types-filters" role="group" aria-label="Filter projects">
          <label>
            Tech stack
            <select value={selectedTechnology} onChange={(event) => setSelectedTechnology(event.target.value)}>
              <option value="all">All technologies</option>
              {technologies.map((technology) => <option value={technology} key={technology}>{technology}</option>)}
            </select>
          </label>
          <label>
            Company
            <select value={selectedCompany} onChange={(event) => setSelectedCompany(event.target.value)}>
              <option value="all">All companies</option>
              {companies.map((company) => <option value={company} key={company}>{company}</option>)}
            </select>
          </label>
          {(selectedTechnology !== 'all' || selectedCompany !== 'all') && (
            <button type="button" onClick={() => {
              setSelectedTechnology('all');
              setSelectedCompany('all');
            }}>
              Clear filters
            </button>
          )}
        </div>
        {filteredProjectTypes.length ? (
          <div className="project-types-grid">
          {filteredProjectTypes.map((project, index) => {
            const relatedExperience = project.experienceId ? experienceById[project.experienceId] : null;

            return (
              <article className="project-type-card" id={`project-${project.id}`} key={project.id}>
                <div className="project-type-card-top">
                  <span className="project-type-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="project-type-icon" aria-hidden="true"><project.icon size={21} strokeWidth={1.7} /></span>
                </div>
                <div className="project-type-card-copy">
                  <span className="project-type-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <div className="project-type-stack" aria-label={`Technology stack: ${[...project.stack, ...(project.inProgressStack || [])].join(', ')}`}>
                    {project.stack.map((technology) => <span key={technology}>{technology}</span>)}
                    {project.inProgressStack?.map((technology) => (
                      <span className="is-in-progress" key={technology}>{technology} · In progress</span>
                    ))}
                  </div>
                  {relatedExperience && (
                    <a className="project-type-experience-link" href={`/experience#${relatedExperience.id}`}>
                      Experience <span>{relatedExperience.linkLabel || relatedExperience.company}</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
          </div>
        ) : (
          <p className="project-types-empty" role="status">No projects match these filters.</p>
        )}
        <div className="project-types-note">
          <p>And more projects across different products and industries.</p>
          <a className="new-primary-button" href="mailto:xiaoyuandevlab@gmail.com?subject=Project%20enquiry">
            Have a project in mind? <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
          </a>
        </div>
      </section>
    </>
  );
}

const learningPath = [
  {
    period: 'Graduated 2005',
    place: 'Practising High School, Yangon Institute of Education',
    title: 'High school',
    detail: 'Completed high school before beginning university studies.',
  },
  {
    period: '2006 – 2011',
    place: 'University of Computer Studies, Yangon',
    title: 'B.C.Tech (Hons)',
    detail: 'Graduated in 2011 with a Bachelor of Computer Technology (Honours).',
  },
  {
    period: '2010 – 2011',
    place: 'NCC Education',
    title: 'IADCS',
    detail: 'A parallel professional qualification completed alongside university.',
  },
  {
    period: '2025',
    place: 'KMD',
    title: 'Mobile OJT',
    detail: 'Completed practical mobile development on-the-job training and received a recommendation letter.',
  },
  {
    period: 'Graduated November 2026',
    place: 'UIT',
    title: 'Professional Diploma in AI',
    detail: 'Completed focused study in practical artificial intelligence.',
  },
];

const employmentExperience = [
  {
    id: 'freelance-android',
    period: '2026',
    role: 'Freelance Android Developer',
    company: 'Self-employed',
    detail: 'Delivering freelance Android app projects after completing the Professional Diploma in Artificial Intelligence at UIT.',
    current: true,
  },
  {
    id: 'super-seven-stars',
    period: 'Feb 2022 – Jun 2022',
    role: 'Senior App Developer',
    company: 'Super Seven Stars',
    detail: 'Developed a marketplace mobile app integrated with a data parsing API. Improved app performance, responsiveness, and user experience while collaborating with cross-functional teams.',
  },
  {
    id: 'trust-venture',
    period: '2015 – Apr 2016',
    role: 'App Developer',
    company: 'Trust Venture International Pte Ltd',
    detail: 'Developed an Android point-of-sale system and food-ordering mobile application, integrating RESTful APIs with back-end services.',
  },
  {
    id: 'linkup-crm',
    period: 'Mar 2014 – Aug 2014',
    role: 'Android Developer',
    company: 'LinkupCRM Pte Ltd',
    detail: 'Worked as an Android developer at LinkupCRM Pte Ltd.',
  },
  {
    id: 'new-worth',
    period: 'Oct 2013 – Jan 2014',
    role: 'Senior Android Developer',
    company: 'New Worth',
    detail: 'Worked as a senior Android developer at New Worth.',
  },
  {
    id: 'myanmar-hyperion',
    period: '2012 – Jun 2013',
    role: 'Programmer',
    company: 'Myanmar Hyperion',
    detail: 'Developed and customized POS software with Windows .NET, maintained core systems, resolved bugs, and optimized business logic.',
  },
];

const projectExperiences = [
  {
    id: 'uit-ai-project',
    period: '2026',
    type: 'Academic project',
    role: 'AI Project',
    company: 'University of Information Technology',
    linkLabel: 'UIT AI Project',
    detail: 'Award-winning team project: Smart Motorcycle Safety Monitoring, focused on helmet and passenger violation detection with number plate recognition.',
  },
  {
    id: 'personal-project',
    period: 'Independent',
    type: 'Personal project',
    role: 'Personal Project',
    company: 'Self-directed',
    linkLabel: 'Personal project',
    detail: 'Self-directed project work, including the Volunteer Social Network.',
  },
];

const experienceById = Object.fromEntries(
  [...employmentExperience, ...projectExperiences].map((experience) => [experience.id, experience]),
);

function RelatedExperienceProjects({ experienceId }) {
  const relatedProjects = projectTypes.filter((project) => project.experienceId === experienceId);
  if (!relatedProjects.length) return null;

  return (
    <div className="experience-project-links" aria-label="Related projects">
      <span>Related projects</span>
      {relatedProjects.map((project) => (
        <a href={`/projects#project-${project.id}`} key={project.id}>{project.title}</a>
      ))}
    </div>
  );
}

function ExperiencePage() {
  return (
    <>
      <section className="new-subpage-hero experience-page-hero">
        <p>Professional journey · Experience</p>
        <h1>Work that <em>shaped my path.</em></h1>
        <p>Roles, collaborations, and project work across mobile development, business systems, and applied AI.</p>
      </section>
      <div className="experience-page-content">
        <section className="experience-page-section" aria-labelledby="employment-experience-heading">
          <div className="experience-page-heading">
            <div>
              <p>Career timeline</p>
              <h2 id="employment-experience-heading">Professional <em>experience.</em></h2>
            </div>
            <span>{String(employmentExperience.length).padStart(2, '0')} roles</span>
          </div>
          <div className="experience-page-grid">
            {employmentExperience.map((item) => (
              <article className={`experience-page-card ${item.current ? 'is-current' : ''}`} id={item.id} key={item.id}>
                <div className="experience-page-card-top">
                  <span>{item.period}</span>
                  {item.current && <span>Current</span>}
                </div>
                <p className="experience-page-company">{item.company}</p>
                <h3>{item.role}</h3>
                <p className="experience-page-detail">{item.detail}</p>
                <RelatedExperienceProjects experienceId={item.id} />
              </article>
            ))}
          </div>
        </section>
        <section className="experience-page-section" aria-labelledby="project-experience-heading">
          <div className="experience-page-heading">
            <div>
              <p>Beyond employment</p>
              <h2 id="project-experience-heading">Project <em>experience.</em></h2>
            </div>
            <span>{String(projectExperiences.length).padStart(2, '0')} contexts</span>
          </div>
          <div className="experience-page-grid experience-project-grid">
            {projectExperiences.map((item) => (
              <article className="experience-page-card" id={item.id} key={item.id}>
                <div className="experience-page-card-top"><span>{item.period}</span><span>{item.type}</span></div>
                <p className="experience-page-company">{item.company}</p>
                <h3>{item.role}</h3>
                <p className="experience-page-detail">{item.detail}</p>
                <RelatedExperienceProjects experienceId={item.id} />
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

const achievements = [
  {
    year: 'Nov 20–29, 2026',
    title: 'A Memorable Night: SENLASY Development Challenge',
    organization: 'AI Engineer journey · SENLASY',
    detail: 'Started a 10-day challenge to build an AI-powered volunteer-matching platform with Next.js, FastAPI, Python, and scikit-learn. A meaningful step toward connecting people with opportunities that make an impact.',
  },
  {
    year: '2025',
    title: 'Recommendation Letter',
    organization: 'KMD Mobile OJT',
    detail: 'Received a recommendation letter after completing Mobile OJT at KMD.',
  },
  {
    year: '2026',
    title: 'Project Outstanding Student Award',
    organization: 'UIT Professional Diploma in AI',
    detail: 'Recognized for project work during the Professional Diploma in Artificial Intelligence at UIT.',
  },
  {
    year: '2011',
    title: 'Roll of Honours',
    organization: 'IADCS · NCC Education',
    detail: 'Recognized on the Roll of Honours for achievement in the IADCS programme.',
  },
];

const referees = [
  {
    name: 'Ko Naing',
    relationship: 'Personal and professional reference',
    organization: 'Myanmar Hyperion Co. Ltd.',
    detail: 'A brother-like colleague who knows me well from my time at Myanmar Hyperion Co. Ltd.',
  },
  {
    name: 'Eddie Tan',
    relationship: 'Manager and professional reference',
    organization: 'Trust Venture International Pte Ltd',
    detail: 'A kind manager who worked with me and managed projects at Trust Venture International Pte Ltd.',
  },
];

const languages = [
  { name: 'English', rating: 3 },
  { name: 'Burmese', rating: 5 },
  { name: 'Chinese', rating: 4 },
  { name: 'Korean', rating: 2 },
];

const caseStudies = [
  {
    number: '01',
    title: 'Dhammapada Reader',
    type: 'Mobile app · Reading experience',
    challenge: 'Myanmar unicode typing is challenging since this is the first time for learning about how to type myanmar keyboard.',
    approach: 'Structured the content around simple navigation, readable typography, and a distraction-free reading flow.',
    outcome: 'A focused mobile reading product with a clear content hierarchy and a gentle, thoughtful interface.',
    stack: 'Android  · iOS  · React · Product design · Logo Drawing',
  },
  {
    number: '02',
    title: 'Planetz',
    type: 'Mobile app · Space education',
    challenge: 'Turn an astronomy topic into an approachable mobile experience for people who want to explore space.',
    approach: 'Combined visual discovery, concise information, and a playful product structure to make exploration feel inviting.',
    outcome: 'An educational space product designed to make complex topics easier to browse and understand.',
    stack: 'Android · Interaction design · Educational UX',
  },
  {
    number: '03',
    title: 'Senlasy',
    type: 'Social product · Currently In progress  · Idea Stage for now',
    challenge: 'Shape a social product concept around useful connections, clear profiles, and a focused community experience.',
    approach: 'Started with the core user journey, then mapped the product foundation for profiles, content, and conversations.',
    outcome: 'A growing product foundation ready for iterative development and feedback from real users.',
    stack: 'Product strategy · Mobile UX · Social features',
  },
];

const blogPosts = [
  {
    category: 'AI Engineer journey',
    date: 'November 20–29, 2026',
    title: 'A memorable night: starting the SENLASY challenge',
    featured: true,
    image: '/blog/senlasy-volunteer-matching.png',
    imageAlt: 'SENLASY AI volunteer-matching platform project artwork',
    summary: 'Tonight marks the beginning of a 10-day development challenge to build a platform that connects people with meaningful volunteer opportunities.',
    body: 'November 20, 2026 is a memorable night in my journey as an AI Engineer. I am starting the SENLASY 10-Day Development Challenge, running from November 20 to 29, to build an AI-powered volunteer-matching platform.\n\nThe challenge brings together Next.js and FastAPI with Python, scikit-learn, machine learning, and AI matching. The goal is to connect people with meaningful opportunities, help organizations find the right volunteers, and build something that can create a real impact.\n\nThis journey will move through project initialization, authentication, volunteer profiles, organizations and projects, opportunities and applications, AI matching, frontend integration, testing, refinement, and launch. I am excited to build, test, learn, and launch SENLASY step by step.',
  },
  {
    category: 'Life · AI at UIT',
    date: 'November 2026',
    title: 'Everyone in the AI Class 1st Batch Is a Hard Worker',
    featured: true,
    summary: 'Our class showed me that hardworking people can build meaningful things, even when they have limited resources and difficult challenges.',
    image: '/blog/uit-project-outstanding-student-award.jpeg',
    imageAlt: 'University of Information Technology Project Outstanding Student Award certificate with student IDs and other team members’ names obscured',
    body: 'Studying AI at the University of Information Technology introduced me to many hardworking people. Everyone in the AI Class 1st Batch had different skills, ideas, and challenges, but we continued to learn and work together.\n\nOur Group 2 received the Project Outstanding Student Award for our project. We were happy and proud, but this award also reminded me that every person in our class worked hard. Each group had its own ideas, effort, and journey.\n\nTo me, everyone in the class is a hero. A hero is not someone who has everything. A hero is someone who keeps trying and builds something useful with what they have. Our class showed that we can create, learn, and solve problems even when the path is difficult.\n\nI am grateful for the people I studied with. Their effort taught me that we should respect everyone, support one another, and never underestimate what someone can do. With courage, teamwork, and continuous learning, people can build more than they imagine.',
  },
  {
    category: 'Dhamma',
    date: 'November 2026',
    title: 'Lessons from building Dhammapada Reader',
    summary: 'At first, I was not sure if I could finish the app because I did not know how to work with Myanmar and Pali fonts.',
    image: '/blog/dhammapada-lotus.svg',
    imageAlt: 'Lotus illustration for the Dhammapada Reader blog post',
    body: 'Building Dhammapada Reader was a meaningful learning experience. At first, I was not sure if I could finish the app because I did not know how to work with Myanmar and Pali fonts. I learned about fonts, text rendering, and readable layouts step by step.\n\nThe project taught me to be patient and keep learning when a problem feels difficult. I also learned that a simple reading experience can help people spend more time with meaningful words. This app became more than a software project; it became a reminder to learn with care and build something useful.',
  },
  {
    category: 'AI products',
    date: 'Coming soon',
    title: 'Building an AI volunteer-matching product',
    summary: 'I believe I can build an AI product that connects volunteers with the right opportunities, even when the path ahead is not clear.',
    image: '/blog/senlasy-volunteer-matching.png',
    imageAlt: 'Senlasy logo for an AI volunteer-matching product',
    body: 'I want to build an AI product that helps match volunteers with organizations and opportunities where they can make a difference. The idea feels meaningful, but the path is not always clear. Sometimes it feels like driving through fog on an unfamiliar road: I can see only a short distance ahead, but I still have to keep moving.\n\nI may not know every answer yet, and I may face problems I have never solved before. However, I believe I can learn, test ideas, and improve the product step by step. I do not need to see the whole road before I begin. I only need enough courage to take the next step.\n\nFeel the fear and do it anyway. Fear can remind me to prepare carefully, but it should not decide what I do. This project is a chance to build something useful for people who want to help and communities that need support.',
  },
];

const moonPhaseNames = ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
const magicSurprises = [
  ['Make it useful.', 'အသုံးဝင်အောင် ဖန်တီးပါ'],
  ['Follow the strange idea.', 'ထူးဆန်းသော အတွေးနောက်ကို လိုက်ပါ'],
  ['Leave room for wonder.', 'အံ့ဩစရာများအတွက် နေရာချန်ထားပါ'],
  ['Start before it feels ready.', 'အဆင်သင့်မဖြစ်ခင် စတင်ပါ'],
  ['Small steps still move worlds.', 'ခြေလှမ်းငယ်များကလည်း ကမ္ဘာများကို ရွှေ့နိုင်သည်'],
  ['Keep the curious part.', 'စူးစမ်းလိုစိတ်ကို ထိန်းသိမ်းပါ'],
  ['A rough sketch is a beginning.', 'ကြမ်းတမ်းသော ပုံကြမ်းက အစတစ်ခုပါ'],
  ['Make space for the unexpected.', 'မမျှော်လင့်ထားသောအရာအတွက် နေရာပေးပါ'],
  ['Ship the little miracle.', 'အံ့ဖွယ်လေးကို ထုတ်လွှင့်ပါ'],
  ['Let the idea breathe.', 'အတွေးကို အသက်ရှူခွင့်ပေးပါ'],
  ['Build what you wish existed.', 'ရှိစေချင်သောအရာကို တည်ဆောက်ပါ'],
];

const finalFantasyQuotes = [
  { quote: 'This is your story.', game: 'Final Fantasy X' },
  { quote: 'A smile better suits a hero.', game: 'Final Fantasy XIV' },
  { quote: 'I will never be a memory.', game: 'Final Fantasy VII' },
];

const finalFantasyWallpapers = [
  {
    title: 'Final Fantasy IX',
    image: 'https://imgix.bustle.com/uploads/image/2025/7/2/fd4e4141/ff9header.jpg?crop=faces&fit=crop&fm=jpg&h=900&w=1600',
    alt: 'Final Fantasy IX party looking toward a glowing tree',
    source: '25th anniversary artwork',
    sourceUrl: 'https://www.inverse.com/gaming/final-fantasy-9-25-year-anniversary',
  },
  {
    title: 'Final Fantasy X',
    image: 'https://renote.net/files/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6NTEyMTUsInB1ciI6ImJsb2JfaWQifX0%3D--47f21002c7a5b25028491b48f658e160f53a64a1/img_2.jpeg',
    alt: 'Final Fantasy X cover artwork with Tidus and Yuna',
    source: 'Spira memories',
    sourceUrl: 'https://renote.net/articles/9409/page/2',
  },
];

const sideQuests = [
  ['Notice one beautiful detail today.', 'ဒီနေ့ လှပသောအသေးစိတ်တစ်ခုကို သတိပြုပါ'],
  ['Make one tiny thing easier for someone.', 'တစ်စုံတစ်ယောက်အတွက် အရာလေးတစ်ခုကို ပိုမိုလွယ်ကူအောင် ဖန်တီးပါ'],
  ['Write down the idea you keep postponing.', 'အမြဲရွှေ့ဆိုင်းနေသော အတွေးကို ချရေးပါ'],
  ['Take a different route and look around.', 'လမ်းကြောင်းအသစ်တစ်ခုကို ရွေးပြီး ပတ်ဝန်းကျင်ကို ကြည့်ပါ'],
  ['Send a kind message without a reason.', 'အကြောင်းပြချက်မရှိဘဲ ကြင်နာသော စာတစ်စောင် ပို့ပါ'],
  ['Give your next rough idea ten minutes.', 'နောက်အတွေးကြမ်းကို ဆယ်မိနစ် အချိန်ပေးပါ'],
];

const getMoonPhase = (date = new Date()) => {
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const lunarCycle = 29.530588853 * 24 * 60 * 60 * 1000;
  const cyclePosition = ((date.getTime() - knownNewMoon) % lunarCycle + lunarCycle) % lunarCycle;
  return moonPhaseNames[Math.floor((cyclePosition / lunarCycle) * moonPhaseNames.length)];
};

function SkillTreeSection({ standalone = false }) {
  const [skillFilter, setSkillFilter] = React.useState('All');
  const skillFilters = ['All', 'Mobile', 'AI & Data', 'Languages'];
  const visiblePaths = skillFilter === 'All'
    ? skillPaths
    : skillPaths.filter((skill) => skill.chapter === skillFilter);

  return (
    <section className={`new-skill-tree${standalone ? ' is-standalone' : ''}`} aria-labelledby="skill-tree-title">
      <div className="new-skill-tree-heading">
        <div>
          <p>Skills · Proficiency & future goals</p>
          <h2 id="skill-tree-title">My tech <em>stack</em></h2>
        </div>
        <p className="new-skill-tree-note">A snapshot of my current skills and technologies I plan to learn next.</p>
      </div>
      <div className="new-skill-path-grid">
        <div className="new-spellbook-filters" aria-label="Filter skills by category">
          {skillFilters.map((filter) => (
            <button
              type="button"
              className={skillFilter === filter ? 'is-active' : ''}
              aria-pressed={skillFilter === filter}
              onClick={() => setSkillFilter(filter)}
              key={filter}
            >
              {filter}
            </button>
          ))}
        </div>
        {visiblePaths.map((skill, index) => (
          <article className={`new-skill-path new-skill-path-${index + 1}`} key={skill.title}>
            <div className="new-skill-path-top">
              <span className="new-skill-path-icon"><FontAwesomeIcon icon={skill.icon} /></span>
              <span className="new-skill-path-period">{skill.period}</span>
            </div>
            <p className="new-skill-path-chapter">{skill.chapter}</p>
            <h3>{skill.title}</h3>
            <p className="new-skill-ability-label">
              {skill.period === 'Future' ? 'Planned to learn' : 'Current proficiency'}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

const favoritePlaylistUrl = 'https://www.youtube.com/watch?v=3uceQnsf7Ug&list=PLSKhqnSOC4dU&pp=8AUB0gcJCX0DOCosWNinsAgC';

const favoriteSongs = [
  {
    title: 'To Zanarkand',
    artist: 'Nobuo Uematsu',
    category: 'Fantasy · Piano',
    description: 'A quiet, reflective Final Fantasy piece for focused work and late-night ideas.',
  },
  {
    title: 'Aerith’s Theme',
    artist: 'Nobuo Uematsu',
    category: 'Fantasy · Orchestral',
    description: 'Warm orchestration with a deeply nostalgic, cinematic feeling.',
  },
  {
    title: 'Melodies of Life',
    artist: 'Shirō Hamaguchi',
    category: 'Fantasy · Vocal',
    description: 'A hopeful song that feels at home in a fantasy-world ending.',
  },
];

const mangaAndAnime = [
  {
    title: 'Naruto',
    type: 'Manga · Anime',
    year: '1999 / 2002',
    description: 'Perseverance, friendship, rivalry, and the long road toward becoming Hokage.',
  },
  {
    title: 'Nana',
    type: 'Manga · Anime',
    year: '2000 / 2006',
    description: 'Dreams, friendship, music, and complicated choices shared by two women named Nana.',
  },
  {
    title: 'Inuyasha',
    type: 'Manga · Anime',
    year: '1996 / 2000',
    description: 'A feudal-fantasy adventure filled with time travel, demons, romance, and friendship.',
  },
  {
    title: 'Sakura',
    type: 'Manga · Anime',
    year: 'Favorite series',
    description: 'A cherished Sakura-themed story with memorable characters and a magical atmosphere.',
  },
  {
    title: 'Tokyo Ghoul',
    type: 'Manga · Anime',
    year: '2011 / 2014',
    description: 'A dark supernatural story about identity, survival, humanity, and life between two worlds.',
  },
  {
    title: 'Fruits Basket',
    type: 'Manga · Anime',
    year: '1998 / 2001',
    description: 'A warm story of friendship, family bonds, acceptance, and gentle emotional healing.',
  },
  {
    title: 'Death Note',
    type: 'Manga · Anime',
    year: '2003 / 2006',
    description: 'A tense psychological battle of intelligence, justice, ambition, and moral choices.',
  },
  {
    title: 'Your Name',
    type: 'Anime film',
    year: '2016',
    description: 'A beautiful fantasy romance about fate, memory, distance, and finding someone across time.',
  },
  {
    title: 'Your Lie in April',
    type: 'Manga · Anime',
    year: '2011 / 2014',
    description: 'An emotional story of music, loss, love, creativity, and learning to feel again.',
  },
  {
    title: 'Pokémon',
    type: 'Manga · Anime',
    year: '1997',
    description: 'A colorful adventure of friendship, discovery, training, teamwork, and becoming a Pokémon master.',
  },
  {
    title: 'Digimon',
    type: 'Manga · Anime',
    year: '1999',
    description: 'A digital-world adventure about friendship, courage, evolution, and chosen partners.',
  },
];

function AnimeRoomSection({ standalone = false }) {
  const [animeFilter, setAnimeFilter] = React.useState('All');
  const animeFilters = ['All', 'Manga', 'Anime', 'Film'];
  const visibleItems = animeFilter === 'All'
    ? mangaAndAnime
    : mangaAndAnime.filter((item) => item.type.includes(animeFilter));

  return (
    <section className={`new-anime-room${standalone ? ' is-standalone' : ''}`} aria-labelledby="anime-room-title">
      <div className="new-anime-room-heading">
        <div>
          <p>Otaku corner · Manga & anime room</p>
          <h2 id="anime-room-title">Stories from another <em>world</em></h2>
        </div>
        <p>A personal room for manga shelves, anime screens, memorable worlds, and the stories that stay with you.</p>
      </div>
      <div className="new-anime-room-layout">
        <div className="new-anime-shelf" aria-label="Manga shelf">
          <div className="new-anime-shelf-heading">
            <span><FontAwesomeIcon icon={faBookOpen} /> Manga shelf</span>
            <span>{String(mangaAndAnime.length).padStart(2, '0')} volumes</span>
          </div>
          <div className="new-manga-books">
            {mangaAndAnime.map((item, index) => (
              <article className={`new-manga-book new-manga-book-${index + 1}`} key={item.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <FontAwesomeIcon icon={index % 2 === 0 ? faDragon : faMasksTheater} />
                <strong>{item.title}</strong>
              </article>
            ))}
            <div className="new-pikachu-toy" aria-label="Pikachu toy" role="img">
              <span className="new-pikachu-ear new-pikachu-ear-left" aria-hidden="true" />
              <span className="new-pikachu-ear new-pikachu-ear-right" aria-hidden="true" />
              <span className="new-pikachu-head" aria-hidden="true">
                <i className="new-pikachu-eye new-pikachu-eye-left" />
                <i className="new-pikachu-eye new-pikachu-eye-right" />
                <i className="new-pikachu-cheek new-pikachu-cheek-left" />
                <i className="new-pikachu-cheek new-pikachu-cheek-right" />
                <i className="new-pikachu-mouth" />
              </span>
              <span className="new-pikachu-body" aria-hidden="true">
                <i className="new-pikachu-arm new-pikachu-arm-left" />
                <i className="new-pikachu-arm new-pikachu-arm-right" />
                <i className="new-pikachu-foot new-pikachu-foot-left" />
                <i className="new-pikachu-foot new-pikachu-foot-right" />
                <i className="new-pikachu-tail" />
              </span>
            </div>
          </div>
        </div>
        <div className="new-anime-screen" aria-label="Anime screen">
          <div className="new-anime-screen-topline">
            <span>NOW EXPLORING</span>
            <span>● LIVE</span>
          </div>
          <div className="new-anime-screen-art" aria-hidden="true">
            <span className="new-anime-moon">☾</span>
            <span className="new-anime-mountain new-anime-mountain-one" />
            <span className="new-anime-mountain new-anime-mountain-two" />
            <FontAwesomeIcon icon={faDragon} />
            <span className="new-anime-stars">✦ · ✧ · ✦</span>
          </div>
        </div>
      </div>
      <div className="new-anime-filters" aria-label="Anime shelf filters">
        {animeFilters.map((filter) => (
          <button
            type="button"
            className={animeFilter === filter ? 'is-active' : ''}
            aria-pressed={animeFilter === filter}
            onClick={() => setAnimeFilter(filter)}
            key={filter}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="new-anime-grid">
        {visibleItems.map((item, index) => {
          const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${item.title} anime trailer`)}`;
          return (
            <article className="new-anime-card" key={item.title}>
              <div className="new-anime-card-number">{String(index + 1).padStart(2, '0')}</div>
              <p>{item.type} · {item.year}</p>
              <h3>{item.title}</h3>
              <span>{item.description}</span>
              <a href={searchUrl} target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faPlay} /> Find a trailer
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function RadioSection({ standalone = false }) {
  const [reactiveMode, setReactiveMode] = React.useState(false);
  return (
    <section className={`new-radio${standalone ? ' is-standalone' : ''} ${reactiveMode ? 'is-reactive' : ''}`} aria-labelledby="radio-title">
      <div className="new-radio-heading">
        <div>
          <p>Personal radio · Listening log</p>
          <h2 id="radio-title">Favorite <em>songs</em></h2>
        </div>
        <button
          type="button"
          className="new-radio-reactive-toggle"
          aria-pressed={reactiveMode}
          onClick={() => setReactiveMode((active) => !active)}
        >
          <FontAwesomeIcon icon={faMusic} /> {reactiveMode ? 'Reactive mode on' : 'Reactive mode off'}
        </button>
        <p>Fantasy soundtracks and music for coding, reading, and quiet moments.</p>
      </div>
      <article className="new-favorite-playlist">
        <div className="new-favorite-playlist-disc" aria-hidden="true">
          <FontAwesomeIcon icon={faHeadphones} />
        </div>
        <div>
          <p>My favorite YouTube playlist</p>
          <h3>Seint Seint Thu · Radio mix</h3>
          <span>PLSKhqnSOC4dU</span>
        </div>
        <a href={favoritePlaylistUrl} target="_blank" rel="noreferrer">
          <FontAwesomeIcon icon={faPlay} /> Open playlist
        </a>
      </article>
      <div className="new-radio-grid">
        {favoriteSongs.map((song, index) => {
          const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${song.title} ${song.artist}`)}`;
          return (
            <article className="new-radio-card" key={`${song.title}-${song.artist}`}>
              <div className="new-radio-disc" aria-hidden="true">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <FontAwesomeIcon icon={faMusic} />
              </div>
              <div className="new-radio-content">
                <p>{song.category}</p>
                <h3>{song.title}</h3>
                <span>{song.artist}</span>
                <p>{song.description}</p>
                <a href={searchUrl} target="_blank" rel="noreferrer">
                  <FontAwesomeIcon icon={faPlay} /> Listen
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function QuoteLogSection({ standalone = false }) {
  return (
    <section className={`new-quote-log${standalone ? ' is-standalone' : ''}`} aria-labelledby="quote-log-title">
      <div className="new-quote-log-heading">
        <div>
          <p>Campfire log · Personal sayings</p>
          <h2 id="quote-log-title">Messages for the <em>journey</em></h2>
        </div>
        <p>Words I keep close as I choose a path, face challenges, and keep learning.</p>
      </div>
      <div className="new-quote-message-grid" aria-label="Personal sayings">
        {personalQuotes.map((quote, index) => (
          <blockquote className="new-quote-message" key={quote}>
            <div className="new-quote-message-bar">
              <span className="new-quote-speaker-mark" aria-hidden="true">S</span>
              <span className="new-quote-speaker">Seint Seint Thu<small>Personal message</small></span>
              <span className="new-quote-number">MSG {String(index + 1).padStart(2, '0')}</span>
            </div>
            <p lang="my">{quote}</p>
            <cite>— Seint Seint Thu</cite>
          </blockquote>
        ))}
      </div>
      <div className="admired-voices-heading">
        <div>
          <p>Voices I admire</p>
          <h3>Words to <em>carry forward.</em></h3>
        </div>
        <p>Selected quotations from Barack Obama, Aung San Suu Kyi, Oprah Winfrey, and Helen Keller.</p>
      </div>
      <div className="new-quote-message-grid admired-voices-grid" aria-label="Admired voices and reflections">
        {admiredVoiceNotes.map((entry, index) => (
          <blockquote className="new-quote-message is-admired-voice" key={entry.person}>
            <div className="new-quote-message-bar">
              <span className="new-quote-speaker-mark" aria-hidden="true">{entry.person.charAt(0)}</span>
              <span className="new-quote-speaker">{entry.person}<small>{entry.kind}</small></span>
              <span className="new-quote-number">VOICE {String(index + 1).padStart(2, '0')}</span>
            </div>
            <p lang="en">{entry.message}</p>
            <cite>— {entry.attribution}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function BookShelfSection({ standalone = false }) {
  return (
    <section className={`new-reading-log${standalone ? ' is-standalone' : ''}`} aria-labelledby="reading-log-title">
      <div className="new-reading-log-intro">
        <div className="new-reading-log-heading">
          <div>
            <p>Save-point library · Reading record</p>
            <h2 id="reading-log-title">Books from my <em>shelf</em></h2>
          </div>
          <p>Stories and teachings that have stayed with me along the way.</p>
        </div>
        <figure className="new-reading-pajama-art">
          <img src="/cozy-reading-pajama.png" alt="Blue-haired character reading in pajamas beside a sleeping cat and books" />
        </figure>
      </div>
      <div className="new-book-grid">
        {favoriteBooks.map((book, index) => (
          <article className={`new-book-card new-book-card-${index + 1}`} key={book.title}>
            <div className="new-book-cover" aria-hidden="true">
              <span>VOLUME {String(index + 1).padStart(2, '0')}</span>
              <FontAwesomeIcon icon={faBookOpen} />
              <i />
            </div>
            <div className="new-book-content">
              <p>Reading journal · Entry {String(index + 1).padStart(2, '0')}</p>
              <h3>{book.title}</h3>
              <span>{book.author}</span>
              <p>{book.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const certificationRecords = [
  {
    category: 'University degree',
    title: 'Bachelor of Computer Technology (Honours)',
    issuer: 'University of Computer Studies, Yangon',
    detail: 'Graduated 2011 · Second Class · Division 1',
    images: [
      {
        src: '/certificates/b.c.tech(hons).jpg',
        label: 'B.C.Tech. (Hons.) degree certificate',
        alt: 'Bachelor of Computer Technology honours certificate with registration numbers obscured',
      },
    ],
  },
  {
    category: 'International diploma',
    title: 'International Advanced Diploma in Computer Studies',
    issuer: 'NCC Education · Myanmar Computer Company, Yangon',
    detail: 'Major in Advanced Programming · Awarded 22 July 2011',
    skills: ['Advanced Java', 'Computer Forensics', 'Database Design & Development', 'Enterprise Networking'],
    images: [
      {
        src: '/certificates/ncc_iadcs.png',
        label: 'NCC International Advanced Diploma certificate',
        alt: 'NCC Education International Advanced Diploma in Computer Studies certificate',
      },
      {
        src: '/certificates/ncc_iadcs_marks-redacted.jpg',
        label: 'Academic transcript · issued 24 April 2024',
        alt: 'NCC academic transcript with personal student ID numbers obscured',
      },
    ],
  },
  {
    category: 'Professional training',
    title: 'Mobile Application Development On-Job Training',
    issuer: 'KMD Education Centre',
    detail: '4 September–20 November 2025 · 3 months',
    skills: ['PHP', 'MySQL', 'Android Studio', 'Hotel Booking System'],
    images: [
      {
        src: '/certificates/viber_image_2026-03-15_15-25-31-083.jpg',
        label: 'KMD on-job training completion letter',
        alt: 'KMD Mobile Application Development On-Job Training completion letter with national registration number obscured',
      },
    ],
  },
  {
    category: 'Course certificate',
    title: 'Professional Web Developer Course',
    issuer: 'Fairway School of Technology',
    detail: 'Issued 16 December 2025',
    skills: ['JavaScript', 'React', 'React Native', 'Express', 'Next.js'],
    images: [
      {
        src: '/certificates/viber_image_2026-03-15_15-25-35-035.jpg',
        label: 'Web development certificate · JavaScript and React',
        alt: 'Fairway Professional Web Developer Course certificate listing JavaScript, React, React Native, Express, and Next.js',
      },
    ],
  },
  {
    category: 'Course certificate',
    title: 'Professional Web Developer Course',
    issuer: 'Fairway School of Technology',
    detail: 'Issued 12 October 2025',
    skills: ['HTML/CSS', 'JavaScript', 'Bootstrap', 'PHP/MySQL', 'Laravel'],
    images: [
      {
        src: '/certificates/viber_image_2026-03-15_15-25-37-805.jpg',
        label: 'Web development certificate · HTML, PHP, and Laravel',
        alt: 'Fairway Professional Web Developer Course certificate listing HTML/CSS, JavaScript, Bootstrap, PHP/MySQL, and Laravel',
      },
    ],
  },
  {
    category: 'Project award',
    title: 'Project Outstanding Student Award',
    issuer: 'University of Information Technology · Professional Diploma in Artificial Intelligence',
    detail: 'Awarded November 2026 · Group 2',
    summary: 'Recognized for the team project “Smart Motorcycle Safety Monitoring: Helmet and Passenger Violation Detection with Number Plate Recognition.”',
    images: [
      {
        src: '/certificates/1794283107131.jpeg',
        label: 'UIT Project Outstanding Student Award · November 2026',
        alt: 'University of Information Technology award certificate with student IDs and other team members’ names obscured',
      },
    ],
  },
];

function CertificationArchive() {
  return (
    <section className="new-certification-archive" aria-labelledby="certification-archive-title">
      <div className="new-certification-heading">
        <div>
          <p>Guild records · Credentials & training</p>
          <h2 id="certification-archive-title">Qualifications <em>& training</em></h2>
        </div>
        <p>Scanned records from my education and professional learning journey. Sensitive personal details, including registration numbers and other students’ names, are hidden in the displayed copies.</p>
      </div>
      <div className="new-certification-grid">
        {certificationRecords.map((record) => (
          <article className="new-certification-card" key={`${record.title}-${record.detail}`}>
            <div className="new-certification-media">
              {record.images.map((image) => (
                <figure className="new-certification-document" key={image.src}>
                  <a
                    className="new-certification-image-link"
                    href={image.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open full-size image: ${image.label}`}
                  >
                    <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                  </a>
                  <figcaption>{image.label}</figcaption>
                </figure>
              ))}
            </div>
            <div className="new-certification-content">
              <p>{record.category}</p>
              <h3>{record.title}</h3>
              <span>{record.issuer}</span>
              <p className="new-certification-detail">{record.detail}</p>
              {record.summary && <p className="new-certification-detail">{record.summary}</p>}
              {record.skills && (
                <ul className="new-certification-skills" aria-label="Course topics">
                  {record.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function BrandMark() {
  return (
    <svg className="brand-mark-svg garnet-mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path className="garnet-aura" d="M32 2 57 17l5 29-20 14H22L2 46l5-29Z" />
      <path className="garnet-crown" d="M32 7 48 18 42 34H22l-6-16Z" />
      <path className="garnet-left-facet" d="M32 7 22 34 7 18Z" />
      <path className="garnet-right-facet" d="M32 7 57 18 42 34Z" />
      <path className="garnet-top-facet" d="M32 7 42 34H22Z" />
      <path className="garnet-pavilion" d="m22 34 10 23 10-23Zm-15-16 15 16H7Zm50 0L42 34h15Z" />
      <path className="garnet-center" d="m22 34 10-9 10 9-10 23Z" />
      <path className="garnet-glint" d="m24 14 6-4-2 12Z" />
      <circle className="garnet-spark" cx="50" cy="10" r="2" />
    </svg>
  );
}

const chineseFortunes = [
  { chinese: '今日有喜，所行皆顺。', english: 'Good things are near; may your steps go smoothly.' },
  { chinese: '心定则事成，静候好消息。', english: 'Stay steady; good news is on its way.' },
  { chinese: '新机在前，勇敢迈步。', english: 'A new opportunity is ahead; take the next step with courage.' },
  { chinese: '云开月明，好运将至。', english: 'The clouds are clearing; brighter days are near.' },
  { chinese: '所念皆有回响，所行终有收获。', english: 'Your care will be felt, and your efforts will bear fruit.' },
  { chinese: '不必匆忙，自有好事发生。', english: 'There is no need to rush; good things can unfold in their own time.' },
  { chinese: '一念向前，路自渐宽。', english: 'A willing step forward can open the way.' },
  { chinese: '春风入户，旧忧渐散。', english: 'A gentle season arrives; old worries begin to ease.' },
  { chinese: '良友相伴，难事可商。', english: 'With a good friend beside you, difficult matters can be shared.' },
  { chinese: '细水长流，所求渐近。', english: 'Steady effort brings your hopes closer in time.' },
  { chinese: '心有暖意，家有安宁。', english: 'A warm heart helps make a peaceful home.' },
  { chinese: '云程待启，先修脚下。', english: 'A wider journey awaits; tend to the step before you.' },
  { chinese: '今日播种，来日见青。', english: 'What you plant today may grow greener in time.' },
  { chinese: '以诚待人，善意相逢。', english: 'Meet others with sincerity, and kindness may meet you.' },
  { chinese: '暂缓一步，反得清明。', english: 'A short pause can bring a clearer view.' },
  { chinese: '花期不误，静待其时。', english: 'Each flower has its season; let yours unfold in time.' },
  { chinese: '勤学有进，旧题新解。', english: 'Steady learning can reveal fresh answers to old questions.' },
  { chinese: '心灯不灭，夜路可行。', english: 'Keep your inner light; it can guide you through a dark stretch.' },
  { chinese: '远行有伴，归途有家。', english: 'There is companionship on the road and comfort in returning home.' },
  { chinese: '善缘渐聚，欢声可期。', english: 'Good connections gather little by little; joyful moments may follow.' },
  { chinese: '先安其心，再定其行。', english: 'Settle your heart before choosing your next move.' },
  { chinese: '小成亦喜，积步成远。', english: 'Celebrate small wins; many steps carry you far.' },
  { chinese: '旧事放下，新页可书。', english: 'Release what has passed; a new page is yours to write.' },
  { chinese: '花开有信，努力有声。', english: 'Blossoms announce their season; effort leaves its mark.' },
  { chinese: '以柔克难，转机将现。', english: 'Meet difficulty gently; a turning point may emerge.' },
  { chinese: '明月照心，所择有光。', english: 'Let clarity guide you; a bright choice will follow.' },
  { chinese: '休养蓄力，来日更强。', english: 'Rest and gather strength; you will be ready for what comes.' },
  { chinese: '家人同心，平凡亦甜。', english: 'With family united, ordinary days can be sweet.' },
  { chinese: '才思渐长，所作生辉。', english: 'Your skills are growing; your work can shine.' },
  { chinese: '不问速成，但问笃行。', english: 'Seek steady commitment, not instant results.' },
];

const spokenLanguages = [
  { name: 'Chinese', level: 'HSK 3' },
  { name: 'Korean', level: 'Intermediate' },
  { name: 'English', level: 'B1' },
  { name: 'Burmese', level: 'Native' },
];

function MagicFortuneGlass() {
  const [fortuneIndex, setFortuneIndex] = React.useState(0);
  const fortune = chineseFortunes[fortuneIndex];

  const revealFortune = () => {
    setFortuneIndex((current) => (current + 1 + Math.floor(Math.random() * (chineseFortunes.length - 1))) % chineseFortunes.length);
  };

  return (
    <button
      type="button"
      className="new-contact-fortune-glass"
      aria-label="Reveal a magic fortune"
      title="Reveal a magic fortune"
      onClick={revealFortune}
    >
      <span className="new-fortune-glass-stars" aria-hidden="true">✦ · ✧ · ✦</span>
      <span className="new-fortune-glass-orb" aria-hidden="true">
        <i>{fortune.chinese.charAt(0)}</i>
      </span>
      <span className="new-fortune-glass-base" aria-hidden="true" />
      <span className="new-fortune-glass-message" aria-live="polite">{fortune.english}</span>
    </button>
  );
}

function FortuneStickSection() {
  const [fortuneIndex, setFortuneIndex] = React.useState(null);
  const fortune = fortuneIndex === null ? null : chineseFortunes[fortuneIndex];

  const drawFortune = () => {
    setFortuneIndex((currentIndex) => {
      if (currentIndex === null) return Math.floor(Math.random() * chineseFortunes.length);
      const nextIndex = Math.floor(Math.random() * (chineseFortunes.length - 1));
      return nextIndex >= currentIndex ? nextIndex + 1 : nextIndex;
    });
  };

  return (
    <section className="new-section new-fortune-section" aria-labelledby="fortune-heading">
      <div className="new-section-heading new-heading-row">
        <div>
          <p>Good fortune · A small pause</p>
          <h2 id="fortune-heading">Draw a little <em>luck.</em></h2>
        </div>
        <p className="new-heading-note">Choose a fortune stick and take a thoughtful message with you.</p>
      </div>
      <div className={`new-fortune-panel ${fortune ? 'has-fortune' : ''}`}>
        <div className="new-fortune-vessel" aria-hidden="true">
          <div className="new-fortune-sticks"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="new-fortune-drawn-stick"><span>签</span></div>
          <div className="new-fortune-cup"><span>福</span></div>
        </div>
        <div className="new-fortune-result" aria-live="polite">
          <p className="new-fortune-kicker">
            {fortune ? `Fortune stick ${String(fortuneIndex + 1).padStart(2, '0')}` : 'Your fortune awaits'}
          </p>
          {fortune ? (
            <article className="new-fortune-slip">
              <div className="new-fortune-slip-heading">
                <span>Fortune reading · 今日签语</span>
                <span>{String(fortuneIndex + 1).padStart(2, '0')}</span>
              </div>
              <div className="new-fortune-slip-message">
                <span aria-hidden="true">签</span>
                <h3>{fortune.chinese}</h3>
              </div>
              <p className="new-fortune-slip-translation">{fortune.english}</p>
            </article>
          ) : (
            <div className="new-fortune-empty">
              <h3>Take a moment. Draw a stick.</h3>
              <p>A small wish of luck, chosen just for you.</p>
            </div>
          )}
          <button type="button" className="new-fortune-button" onClick={drawFortune}>
            {fortune ? 'Draw another stick' : 'Draw a fortune stick'}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function ProfilePage({ yangonTime }) {
  return (
    <>
      <section className="new-hero" id="profile">
        <div className="new-hero-copy">
          <p className="new-eyebrow"><span /> Available for selected projects</p>
          <h1>
            Mobile App
            <em>Developer</em>
          </h1>
          <p className="new-intro">
            My real name is <strong>Seint Seint Thu</strong>. My Chinese name is <strong>Xiao Yuan Lv</strong>. I’m a Mobile App Developer, AI Engineer, and maker hobbyist who builds good products and solves problems across app development, backend systems, AI/ML, and hardware projects.
            <span className="new-personal-belief">I believe in moving forward with curiosity, staying gentle through uncertainty, and keeping a strong heart through every journey. Like a jellyfish flowing through the ocean, I embrace change. Like garnet, I carry passion and determination within me.</span>
          </p>
          <div className="new-hero-actions">
            <a className="new-primary-button" href="/#work">View selected work <FontAwesomeIcon icon={faArrowDownLong} /></a>
            <a className="new-text-button" href="https://seintseintthu-cv.web.app" target="_blank" rel="noreferrer">View résumé <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
          </div>
          <div className="new-social-row" aria-label="Social profiles">
            <a href="https://github.com/xydevlab" target="_blank" rel="noreferrer" aria-label="GitHub"><FontAwesomeIcon icon={faGithub} /></a>
            <a href="https://linkedin.com/in/seintseintthu" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedinIn} /></a>
            <a href="mailto:xiaoyuandevlab@gmail.com" aria-label="Email"><FontAwesomeIcon icon={faEnvelope} /></a>
          </div>
        </div>

        <div className="new-portrait-wrap">
          <div className="new-portrait-frame">
            <img src="/profile-image.jpg" alt="Real profile portrait of Seint Seint Thu" />
            <div className="new-profile-plate">
              <span>Field record <b>001</b></span>
              <strong>Seint Seint Thu</strong>
              <small>Product engineer · Yangon, Myanmar</small>
            </div>
            <div className="new-status-card">
              <span className="status-dot" />
              <div>
                <small>Availability</small>
                <strong>Open to thoughtful projects</strong>
              </div>
            </div>
          </div>
          <div className="new-location"><FontAwesomeIcon icon={faMapPin} /> Yangon, Myanmar <span>16.8409° N</span></div>
        </div>
      </section>

      <section className="new-trust-strip" aria-label="Profile highlights">
        {highlights.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
        <div className="new-clock">
          <FontAwesomeIcon icon={faClock} />
          <div><strong>{yangonTime || '—'}</strong><span>Yangon time</span></div>
        </div>
      </section>

      <section className="new-origin-record" aria-labelledby="origin-record-title">
        <div className="new-origin-heading">
          <div>
            <p>Astral archive · Personal lore</p>
            <h2 id="origin-record-title">Celestial <em>profile</em></h2>
          </div>
          <span>Origin record / 01</span>
        </div>
        <dl className="new-origin-grid">
          <div><dt>Name</dt><dd>Seint Seint Thu</dd></div>
          <div><dt>Chinese name</dt><dd>Xiao Yuan Lv</dd></div>
          <div><dt>Birth date</dt><dd>31 January 1989</dd></div>
          <div><dt>Birthplace</dt><dd>Yangon, Myanmar</dd></div>
          <div><dt>Race</dt><dd>Chinese-Myanmar</dd></div>
          <div><dt>Religion</dt><dd>Buddhism</dd></div>
          <div><dt>Gender</dt><dd>Non-binary</dd></div>
          <div><dt>Star</dt><dd><span aria-hidden="true">🐉 🧧 🎎 🌙 🕸️ 🏙️</span></dd></div>
          <div><dt>Sun sign</dt><dd><span className="new-origin-symbol" aria-hidden="true">♒</span>Aquarius</dd></div>
          <div><dt>Rising sign</dt><dd><span className="new-origin-symbol" aria-hidden="true">♋</span>Cancer</dd></div>
          <div><dt>Moon sign</dt><dd><span className="new-origin-symbol" aria-hidden="true">♏</span>Scorpio</dd></div>
          <div><dt>Chinese zodiac</dt><dd><span className="new-origin-symbol new-origin-symbol-dragon" aria-hidden="true">龍</span>Earth Dragon</dd></div>
        </dl>
      </section>

      <section className="new-life-timeline" aria-labelledby="life-timeline-title">
        <div className="new-life-timeline-heading">
          <p>Personal timeline</p>
          <h2 id="life-timeline-title">In this <em>life time</em></h2>
        </div>
        <div className="new-life-timeline-layout">
          <figure className="new-life-character">
            <img src="/life-timeline-character.png" alt="Blue-haired fantasy character reaching toward a glowing star" />
          </figure>
          <div className="new-life-timeline-list">
            <div><span>2025 June</span><strong>App developer</strong></div>
            <div><span>2022 — 2025 May</span><strong>I am a nun</strong></div>
            <div><span>2012 — 2016</span><strong>Worked as programmer at companies</strong></div>
            <div><span>2006 — 2011</span><strong>Studied computer programming</strong></div>
            <div><span>1995 — 2005</span><strong>High school life</strong></div>
            <div><span>1989</span><strong>I was born</strong></div>
          </div>
        </div>
      </section>

      <section className="new-section new-about" id="about">
        <div className="new-section-heading">
          <p>About</p>
          <h2>Useful products,<br /><em>made with care.</em></h2>
          <img className="new-about-mascot" src="/mascot-jellyfish.png" alt="Jellyfish mascot" />
        </div>
        <div className="new-about-copy">
          <p>My real name is <strong>Seint Seint Thu</strong>, and my Chinese name is <strong>Xiao Yuan Lv</strong>. I’m a software developer passionate about building good products and solving problems across app development, backend systems, AI/ML, and hardware projects.</p>
          <p>I believe in moving forward with curiosity, staying gentle through uncertainty, and keeping a strong heart through every journey. Like a jellyfish flowing through the ocean, I embrace change. Like garnet, I carry passion and determination within me.</p>
          <ul className="new-about-list">
            <li>Native Android &amp; iOS Mobile Developer</li>
            <li>Interested in AI-powered applications and intelligent systems</li>
            <li>Lifelong learner who enjoys experimenting and building</li>
            <li>Based in Myanmar</li>
          </ul>
          <a className="new-text-button" href="https://seintseintthu-cv.web.app" target="_blank" rel="noreferrer">More about my experience <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
        </div>
        <div className="new-education-records" aria-labelledby="education-record-title">
          <div className="new-education-layout">
            <figure className="new-education-art">
              <img src="/academic-milestones-art.png" alt="Blue-haired character studying among books, stars, and digital screens" />
            </figure>
            <div className="new-education-content">
              <div className="new-education-heading">
                <p>Guild record · Education</p>
                <h3 id="education-record-title">Academic <em>milestones</em></h3>
              </div>
              <div className="new-education-grid">
                <article className="new-education-card">
                  <p>Graduated 2005</p>
                  <h4>Practising High School, Yangon Institute of Education</h4>
                  <span>High school</span>
                </article>
                <article className="new-education-card">
                  <p>Graduated 2011</p>
                  <h4>University of Computer Studies, Yangon</h4>
                  <span>B.C.Tech. (Hons.) · Computer Technology</span>
                </article>
                <article className="new-education-card">
                  <p>Graduated 2026</p>
                  <h4>University of Information Technology (UIT)</h4>
                  <span>Professional Diploma in Artificial Intelligence</span>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="new-section new-values" aria-labelledby="personal-values-title">
        <div className="new-section-heading new-heading-row">
          <div>
            <p>Personal principles</p>
            <h2 id="personal-values-title">What guides <em>me.</em></h2>
          </div>
          <p className="new-heading-note">Values I aim to carry into daily life and the way I treat others.</p>
        </div>
        <div className="new-values-layout">
          <div className="new-values-grid">
            <article className="new-value-card">
             
              <h3>Buddhist Five Precepts</h3>
            </article>
            <article className="new-value-card">
             
              <h3>Honesty</h3>
            </article>
            <article className="new-value-card">
              
              <h3>Metta <em>(loving-kindness)</em></h3>
            </article>
          </div>
          <figure className="new-values-art">
            <img src="/personal-principles-art.png" alt="Red-haired character holding a glowing jellyfish" />
          </figure>
        </div>
      </section>

      <section className="new-section new-languages" aria-labelledby="spoken-languages-title">
        <div className="new-section-heading new-heading-row">
          <div>
            <p>Communication · Languages</p>
            <h2 id="spoken-languages-title">Languages I <em>speak.</em></h2>
          </div>
          <p className="new-heading-note">Languages I use to connect, learn, and collaborate across cultures.</p>
        </div>
        <div className="new-language-grid">
          {spokenLanguages.map((language, index) => (
            <article className="new-language-card" key={language.name}>
              <span className="new-language-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{language.name}</h3>
              <span className="new-language-level">{language.level}</span>
            </article>
          ))}
        </div>
        
      </section>
      
  
    </>
  );
}

function FlipPhoneClockCanvas() {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    const width = 460;
    const height = 520;
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    context.scale(pixelRatio, pixelRatio);

    const timeFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Yangon',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    const timePartsFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Yangon',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    });
    const dateFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Yangon',
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    const romanNumerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

    const roundRect = (x, y, rectWidth, rectHeight, radius) => {
      context.beginPath();
      context.roundRect(x, y, rectWidth, rectHeight, radius);
    };

    const renderClock = () => {
      const now = new Date();
      const dateParts = Object.fromEntries(timePartsFormatter.formatToParts(now).map(({ type, value }) => [type, value]));
      const hour = Number(dateParts.hour) % 12;
      const minute = Number(dateParts.minute);
      const second = Number(dateParts.second);
      const timeText = timeFormatter.format(now);
      const dateText = dateFormatter.format(now);

      context.clearRect(0, 0, width, height);
      context.save();
      context.translate(width / 2, height / 2);

      context.strokeStyle = 'rgba(207, 160, 97, 0.18)';
      context.lineWidth = 1;
      [174, 202].forEach((radius) => {
        context.beginPath();
        context.arc(0, 0, radius, 0, Math.PI * 2);
        context.stroke();
      });

      const glintPoints = [[-188, -148], [174, -178], [-192, 154], [184, 176], [-155, 4], [151, 28]];
      glintPoints.forEach(([x, y], index) => {
        context.fillStyle = index % 2 ? 'rgba(255, 226, 166, 0.75)' : 'rgba(240, 199, 94, 0.62)';
        context.font = `${index % 2 ? 13 : 17}px serif`;
        context.textAlign = 'center';
        context.fillText(index % 2 ? '✦' : '✧', x, y);
      });

      context.rotate(-Math.PI / 5.2);
      context.shadowColor = 'rgba(0, 0, 0, 0.48)';
      context.shadowBlur = 28;
      context.shadowOffsetX = 0;
      context.shadowOffsetY = 20;

      const bodyGradient = context.createLinearGradient(-115, -205, 115, 205);
      bodyGradient.addColorStop(0, '#ff7371');
      bodyGradient.addColorStop(0.2, '#c71922');
      bodyGradient.addColorStop(0.58, '#8e0712');
      bodyGradient.addColorStop(0.83, '#e32e32');
      bodyGradient.addColorStop(1, '#70040c');
      roundRect(-115, -205, 230, 410, 34);
      context.fillStyle = bodyGradient;
      context.fill();
      context.shadowColor = 'transparent';
      context.shadowBlur = 0;
      context.shadowOffsetY = 0;
      context.lineWidth = 2;
      context.strokeStyle = 'rgba(255, 169, 149, 0.76)';
      context.stroke();

      roundRect(-105, -195, 210, 390, 28);
      context.fillStyle = '#090a0d';
      context.fill();
      roundRect(-98, -188, 196, 376, 23);
      const screenGradient = context.createLinearGradient(-98, -188, 98, 188);
      screenGradient.addColorStop(0, '#292b30');
      screenGradient.addColorStop(0.52, '#101114');
      screenGradient.addColorStop(1, '#050608');
      context.fillStyle = screenGradient;
      context.fill();

      context.save();
      roundRect(-98, -188, 196, 376, 23);
      context.clip();
      const sheen = context.createLinearGradient(-100, -130, 110, 30);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.13)');
      sheen.addColorStop(0.46, 'rgba(255, 255, 255, 0.035)');
      sheen.addColorStop(0.48, 'rgba(255, 255, 255, 0)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      context.fillStyle = sheen;
      context.fillRect(-98, -188, 196, 376);
      context.restore();

      context.textAlign = 'center';
      context.fillStyle = '#d5b9a2';
      context.font = '700 9px ui-sans-serif, system-ui, sans-serif';
      context.letterSpacing = '1.8px';
      context.fillText('YANGON  ·  MMT', 0, -151);

      context.fillStyle = '#7798ff';
      context.font = '500 14px ui-sans-serif, system-ui, sans-serif';
      context.letterSpacing = '0.5px';
      context.fillText(dateText.split(',')[0], 0, -125);
      context.fillStyle = '#d7cc66';
      context.font = '500 12px ui-sans-serif, system-ui, sans-serif';
      context.fillText(dateText.split(',').slice(1).join(',').trim(), 0, -106);

      const clockCenterY = 7;
      const numeralRadius = 79;
      context.fillStyle = '#f0edf0';
      context.font = 'italic 19px "Times New Roman", Georgia, serif';
      romanNumerals.forEach((numeral, index) => {
        const angle = (index * Math.PI) / 6;
        const x = Math.sin(angle) * numeralRadius;
        const y = clockCenterY - Math.cos(angle) * numeralRadius;
        context.fillText(numeral, x, y + 6);
      });

      context.strokeStyle = 'rgba(239, 229, 213, 0.38)';
      context.lineWidth = 1;
      for (let tick = 0; tick < 60; tick += 1) {
        const angle = (tick * Math.PI) / 30;
        const inner = tick % 5 === 0 ? 93 : 99;
        const outer = 104;
        context.beginPath();
        context.moveTo(Math.sin(angle) * inner, clockCenterY - Math.cos(angle) * inner);
        context.lineTo(Math.sin(angle) * outer, clockCenterY - Math.cos(angle) * outer);
        context.stroke();
      }

      const drawHand = (angle, length, lineWidth, color) => {
        context.beginPath();
        context.moveTo(-Math.sin(angle) * 9, clockCenterY + Math.cos(angle) * 9);
        context.lineTo(Math.sin(angle) * length, clockCenterY - Math.cos(angle) * length);
        context.lineWidth = lineWidth;
        context.lineCap = 'round';
        context.strokeStyle = color;
        context.stroke();
      };
      drawHand(((hour + minute / 60) * Math.PI) / 6, 43, 4, '#e9e3dc');
      drawHand(((minute + second / 60) * Math.PI) / 30, 62, 2.5, '#a9c5ff');
      drawHand((second * Math.PI) / 30, 70, 1, '#e7b648');
      context.beginPath();
      context.arc(0, clockCenterY, 5, 0, Math.PI * 2);
      context.fillStyle = '#e7b648';
      context.fill();
      context.beginPath();
      context.arc(0, clockCenterY, 2, 0, Math.PI * 2);
      context.fillStyle = '#f7f1e7';
      context.fill();

      context.fillStyle = '#f4f0e9';
      context.font = '600 19px ui-monospace, SFMono-Regular, Menlo, monospace';
      context.letterSpacing = '0.5px';
      context.fillText(timeText, 0, 144);
      context.fillStyle = '#b9a890';
      context.font = '500 9px ui-sans-serif, system-ui, sans-serif';
      context.letterSpacing = '1.4px';
      context.fillText('MYANMAR STANDARD TIME', 0, 163);

      context.restore();
      canvas.setAttribute('aria-label', `Red flip-phone clock showing ${timeText}, ${dateText}, Yangon time.`);
    };

    renderClock();
    const timer = window.setInterval(renderClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <figure className="new-flip-phone-art">
      <canvas ref={canvasRef} className="new-flip-phone-canvas" role="img">
        Live Yangon time shown on an angled red flip-phone clock.
      </canvas>
      <figcaption>Flip Phone · Yangon, Myanmar</figcaption>
    </figure>
  );
}

function App() {
  const isFunPage = window.location.pathname.replace(/\/+$/, '') === '/fun';
  const isNotesPage = window.location.pathname.replace(/\/+$/, '') === '/notes';
  const isAboutPage = window.location.pathname.replace(/\/+$/, '') === '/about';
  const isWorkPage = window.location.pathname.replace(/\/+$/, '') === '/work';
  const isBlogPage = window.location.pathname.replace(/\/+$/, '') === '/blog';
  const isBooksPage = window.location.pathname.replace(/\/+$/, '') === '/books';
  const isQuotesPage = window.location.pathname.replace(/\/+$/, '') === '/quotes';
  const isCalendarPage = window.location.pathname.replace(/\/+$/, '') === '/calendar';
  const isRadioPage = window.location.pathname.replace(/\/+$/, '') === '/radio';
  const isAnimeRoomPage = window.location.pathname.replace(/\/+$/, '') === '/anime-room';
  const isPaintGalleryPage = window.location.pathname.replace(/\/+$/, '') === '/paint-gallery';
  const isFortunePage = window.location.pathname.replace(/\/+$/, '') === '/fortune-stick';
  const isTechStackPage = window.location.pathname.replace(/\/+$/, '') === '/tech-stack';
  const isCertificationsPage = window.location.pathname.replace(/\/+$/, '') === '/certifications';
  const isProfilePage = window.location.pathname.replace(/\/+$/, '') === '/profile';
  const isProjectsPage = window.location.pathname.replace(/\/+$/, '') === '/projects';
  const isExperiencePage = window.location.pathname.replace(/\/+$/, '') === '/experience';
  const isArchivePage = isCalendarPage || isTechStackPage || isCertificationsPage || isBooksPage || isQuotesPage || isFortunePage || isRadioPage || isAnimeRoomPage || isPaintGalleryPage;
  const isDedicatedPage = isBooksPage || isQuotesPage || isCalendarPage || isTechStackPage || isCertificationsPage || isProfilePage || isProjectsPage || isExperiencePage || isFortunePage || isRadioPage || isAnimeRoomPage || isPaintGalleryPage;
  const isHomePage = !isFunPage && !isNotesPage && !isAboutPage && !isWorkPage && !isBlogPage && !isBooksPage && !isQuotesPage && !isCalendarPage && !isRadioPage && !isAnimeRoomPage && !isTechStackPage && !isCertificationsPage && !isProfilePage && !isProjectsPage && !isExperiencePage && !isFortunePage && !isPaintGalleryPage;
  const homeSectionUrl = (section) => (isHomePage ? `#${section}` : `/#${section}`);
  React.useEffect(() => {
    document.title = isFunPage
      ? 'Seint Seint Thu — Fun'
      : isNotesPage
        ? 'Seint Seint Thu — Notes'
        : isAboutPage
          ? 'Seint Seint Thu — About'
          : isWorkPage
            ? 'Seint Seint Thu — Work'
            : isBlogPage
              ? 'Seint Seint Thu — Blog'
                : isCalendarPage
                  ? 'Seint Seint Thu — Myanmar Holiday Calendar'
                  : isRadioPage
                    ? 'Seint Seint Thu — Favorite Radio'
                  : isAnimeRoomPage
                    ? 'Seint Seint Thu — Manga & Anime Room'
                  : isPaintGalleryPage
                    ? 'Seint Seint Thu — Paint Gallery'
                  : isFortunePage
                    ? 'Seint Seint Thu — Fortune Sticks'
                  : isBooksPage
                    ? 'Seint Seint Thu — Reading Shelf'
                    : isQuotesPage
                      ? 'Seint Seint Thu — Quotes'
                      : isTechStackPage
                        ? 'Seint Seint Thu — Future Tech Stack'
                       : isCertificationsPage
                         ? 'Seint Seint Thu — Certifications'
                         : isProfilePage
                             ? 'Seint Seint Thu — Profile & About'
                             : isProjectsPage
                               ? 'Seint Seint Thu — Projects'
                               : isExperiencePage
                                 ? 'Seint Seint Thu — Experience'
        : 'Seint Seint Thu — Mobile App Developer';
  }, [isFunPage, isNotesPage, isAboutPage, isWorkPage, isBlogPage, isCalendarPage, isRadioPage, isAnimeRoomPage, isPaintGalleryPage, isFortunePage, isBooksPage, isQuotesPage, isTechStackPage, isCertificationsPage, isProfilePage, isProjectsPage, isExperiencePage]);
  const [isDark, setIsDark] = React.useState(() => {
    const savedTheme = window.localStorage.getItem('seint-seint-thu-theme-editorial');
    return savedTheme === 'dark';
  });
  const [fantasyTheme, setFantasyTheme] = React.useState(() => window.localStorage.getItem('seint-fantasy-theme') || 'crystal');
  const [companionKind, setCompanionKind] = React.useState('dragon');
  const [isCompanionOpen, setIsCompanionOpen] = React.useState(false);
  const [easterEggActive, setEasterEggActive] = React.useState(false);
  const [language, setLanguage] = React.useState('en');
  const [desktopRobotTopic, setDesktopRobotTopic] = React.useState(0);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState(null);
  const navRef = React.useRef(null);
  const menuToggleRef = React.useRef(null);
  const portfolioDropdownRef = React.useRef(null);
  const archivesDropdownRef = React.useRef(null);
  const [yangonTime, setYangonTime] = React.useState('');
  const [activeSection, setActiveSection] = React.useState('home');
  const scrollProgressRef = React.useRef(null);
  const [isAssistantOpen, setIsAssistantOpen] = React.useState(false);
  const [isNameCardFlipped, setIsNameCardFlipped] = React.useState(false);
  const [isMagicBoxOpen, setIsMagicBoxOpen] = React.useState(false);
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [assistantQuestion, setAssistantQuestion] = React.useState('');
  const [moonPhaseData, setMoonPhaseData] = React.useState({ phase: getMoonPhase(), illumination: null, loading: true });
  const [magicSurprise, setMagicSurprise] = React.useState(0);
  const [finalFantasySlide, setFinalFantasySlide] = React.useState(0);
  const [sideQuest, setSideQuest] = React.useState(0);
  const assistantMessagesEndRef = React.useRef(null);
  const [assistantMessages, setAssistantMessages] = React.useState([
    {
      role: 'assistant',
      text: 'Hi! I can answer questions about services, timelines, availability, and payments.',
    },
  ]);

  React.useEffect(() => {
    window.localStorage.setItem('seint-seint-thu-theme-editorial', isDark ? 'dark' : 'light');
  }, [isDark]);

  React.useEffect(() => {
    window.localStorage.setItem('seint-fantasy-theme', fantasyTheme);
  }, [fantasyTheme]);

  React.useEffect(() => {
    const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let progress = 0;
    const handleEasterEgg = (event) => {
      if (event.key.toLowerCase() === sequence[progress].toLowerCase()) {
        progress += 1;
        if (progress === sequence.length) {
          setEasterEggActive(true);
          progress = 0;
        }
      } else {
        progress = event.key.toLowerCase() === sequence[0].toLowerCase() ? 1 : 0;
      }
    };
    window.addEventListener('keydown', handleEasterEgg);
    return () => window.removeEventListener('keydown', handleEasterEgg);
  }, []);

  const text = (english, myanmar) => (language === 'my' ? myanmar : english);

  React.useEffect(() => {
    if (!openDropdown && !isMenuOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      const clickedNavigation = navRef.current?.contains(event.target);
      const clickedMenuToggle = menuToggleRef.current?.contains(event.target);
      if (!clickedNavigation && !clickedMenuToggle) {
        setOpenDropdown(null);
        setIsMenuOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      if (openDropdown) {
        setOpenDropdown(null);
        const trigger = openDropdown === 'portfolio' ? portfolioDropdownRef.current : archivesDropdownRef.current;
        trigger?.focus();
      } else if (isMenuOpen) {
        setIsMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [openDropdown, isMenuOpen]);

  React.useEffect(() => {
    const localDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Yangon' }).format(new Date());
    const moonApiUrl = `https://aa.usno.navy.mil/api/rstt/oneday?date=${localDate}&coords=16.8409,96.1735&tz=6.5`;

    fetch(moonApiUrl)
      .then((response) => {
        if (!response.ok) throw new Error('Moon phase request failed');
        return response.json();
      })
      .then((data) => {
        setMoonPhaseData({
          phase: data?.properties?.data?.curphase || getMoonPhase(),
          illumination: data?.properties?.data?.fracillum || null,
          loading: false,
        });
      })
      .catch(() => {
        setMoonPhaseData({ phase: getMoonPhase(), illumination: null, loading: false });
      });
  }, []);

  const desktopRobotUpdates = [
    {
      label: text('WEATHER / YANGON', 'ရာသီဥတု / ရန်ကုန်'),
      message: text('Warm today. Keep a little water nearby.', 'ဒီနေ့ ပူပါတယ်။ ရေဘူးလေး အနီးမှာထားပါ။'),
      value: '28°',
      detail: text('Light rain later · MMT', 'နောက်ပိုင်း မိုးဖွဲဖွဲ · MMT'),
    },
    {
      label: text('X FEED PREVIEW', 'X FEED အကြိုကြည့်ရှုမှု'),
      message: text('I found a few fresh conversations about AI and product design.', 'AI နှင့် ထုတ်ကုန်ဒီဇိုင်းအကြောင်း ဆွေးနွေးချက်အသစ်အချို့ တွေ့ထားပါတယ်။'),
      value: '03',
      detail: text('Topics to explore · x.com', 'လေ့လာရန် ခေါင်းစဉ်များ · x.com'),
    },
  ];

  React.useEffect(() => {
    const robotTicker = window.setInterval(() => {
      setDesktopRobotTopic((topic) => (topic + 1) % desktopRobotUpdates.length);
    }, 4200);
    return () => window.clearInterval(robotTicker);
  }, [desktopRobotUpdates.length]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const closeNavigation = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const saveNameCard = () => {
    const contact = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Thu;Seint Seint;;;',
      'FN:Seint Seint Thu',
      'ORG:Seint Seint Thu',
      'TITLE:Mobile App Developer',
      'TEL;TYPE=CELL:+959899130317',
      'EMAIL;TYPE=INTERNET:xiaoyuandevlab@gmail.com',
      'URL:https://seintseintthu.com',
      'ADR;TYPE=WORK:;;Yangon;;;Myanmar',
      'END:VCARD',
    ].join('\r\n');
    const contactBlob = new Blob([contact], { type: 'text/vcard;charset=utf-8' });
    const downloadUrl = URL.createObjectURL(contactBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = downloadUrl;
    downloadLink.download = 'seint-seint-thu.vcf';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    URL.revokeObjectURL(downloadUrl);
  };

  const answerAssistant = (question, answer) => {
    const normalizedQuestion = question.toLowerCase();
    const matchedKnowledge = assistantKnowledge
      .map((item) => ({
        ...item,
        score: item.keywords.reduce(
          (score, keyword) => score + (normalizedQuestion.includes(keyword) ? keyword.length : 0),
          0,
        ),
      }))
      .sort((first, second) => second.score - first.score)[0];
    const response = answer || (
      matchedKnowledge?.score
        ? matchedKnowledge.answer
        : 'I can help with UI/UX design, Mobile MVP development, AI model building, timelines, availability, and support. Try a suggested question or contact me directly.'
    );

    setAssistantMessages((messages) => [
      ...messages,
      { role: 'user', text: question },
      { role: 'assistant', text: response },
    ]);
    setAssistantQuestion('');
  };

  const handleAssistantSubmit = (event) => {
    event.preventDefault();
    if (assistantQuestion.trim()) {
      answerAssistant(assistantQuestion.trim());
    }
  };

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) return;

    const subject = encodeURIComponent('Newsletter subscription request');
    const body = encodeURIComponent(`Please add ${email} to the Seint Seint Thu newsletter.`);
    window.location.href = `mailto:xiaoyuandevlab@gmail.com?subject=${subject}&body=${body}`;
  };

  React.useEffect(() => {
    if (isAssistantOpen) {
      assistantMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [assistantMessages, isAssistantOpen]);

  React.useEffect(() => {
    initAnalytics();
  }, []);

  React.useEffect(() => {
    const updateYangonTime = () => {
      setYangonTime(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Yangon',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date()));
    };

    updateYangonTime();
    const clock = window.setInterval(updateYangonTime, 1000);
    return () => window.clearInterval(clock);
  }, []);

  React.useEffect(() => {
    const sectionIds = isFunPage
      ? ['magic-box', 'playlist', 'final-fantasy', 'side-quest']
      : isNotesPage
        ? ['reading', 'quotes']
        : isAboutPage
          ? ['about', 'experience', 'achievements', 'referees', 'languages']
          : isWorkPage
            ? ['stack', 'services', 'availability', 'work', 'blog', 'newsletter']
            : isBlogPage
              ? ['blog']
            : ['home', 'robot', 'about', 'experience', 'achievements', 'referees', 'languages'];
    let frameId;

    const updateScrollState = () => {
      frameId = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
        scrollProgressRef.current?.style.setProperty('width', `${progress}%`);

        const currentSection = sectionIds
          .map((id) => document.getElementById(id))
          .filter(Boolean)
          .filter((section) => section.getBoundingClientRect().top <= 150)
          .at(-1);

        setActiveSection((previousSection) => {
          const nextSection = currentSection?.id || 'home';
          return previousSection === nextSection ? previousSection : nextSection;
        });
      });
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      window.cancelAnimationFrame(frameId);
    };
  }, [isFunPage, isNotesPage, isAboutPage, isWorkPage, isBlogPage]);


  /* remove fun part */

  const renderHome = () => (
    // <>
      {/* <main className={isFunPage ? 'fun-page-main' : isNotesPage ? 'notes-page-main' : isAboutPage ? 'about-page-main' : isWorkPage ? 'work-page-main' : isBlogPage ? 'blog-page-main' : 'home-page-main'}>
        {isFunPage && (
          <section className="fun-page-intro section-wrap">
            <div>
              <p className="eyebrow">04 / {text('A small corner of the internet', 'အင်တာနက်၏ ထောင့်လေးတစ်ခု')}</p>
              <h1>{text('Welcome to the', 'ပျော်စရာ')} <span>{text('fun side.', 'ဘက်သို့ ကြိုဆိုပါတယ်')}</span></h1>
              <p>{text('A little room for the things that make building, learning, and being curious feel more human.', 'တည်ဆောက်ခြင်း၊ လေ့လာခြင်းနှင့် စူးစမ်းလိုစိတ်ကို ပိုမိုလူသားဆန်စေသော အရာလေးများအတွက် နေရာတစ်ခု။')}</p>
            </div>
              <a className="secondary-btn" href="/">← {text('Back to portfolio', 'Portfolio သို့ ပြန်ရန်')}</a>
          </section>
        )}
        {isNotesPage && (
          <section className="notes-page-intro section-wrap">
            <div>
              <p className="eyebrow">05 / {text('Personal notes', 'ကိုယ်ပိုင်မှတ်စုများ')}</p>
              <h1>{text('Books, thoughts,', 'စာအုပ်များ၊ အတွေးများ၊')} <span>{text('and quiet words.', 'တိတ်ဆိတ်သော စကားများ')}</span></h1>
              <p>{text('A slower page for the things I read, the ideas I keep close, and the words that help me move with a clear mind.', 'ဖတ်ရှုသောအရာများ၊ အနီးကပ်ထိန်းသိမ်းထားသော အတွေးများနှင့် စိတ်ရှင်းလင်းစွာ ရှေ့ဆက်ရန် ကူညီပေးသော စကားများအတွက် တိတ်ဆိတ်သော စာမျက်နှာတစ်ခု။')}</p>
            </div>
              <a className="secondary-btn" href="/">← {text('Back to portfolio', 'Portfolio သို့ ပြန်ရန်')}</a>
          </section>
        )}
        {isAboutPage && (
          <section className="page-intro section-wrap">
            <div>
              <p className="eyebrow">02 / {text('The person behind the work', 'အလုပ်နောက်က လူတစ်ယောက်')}</p>
              <h1>{text('A little more', 'နည်းနည်းပို')} <span>{text('context.', 'အကြောင်းအရာ')}</span></h1>
              <p>{text('The people, practice, and perspective behind Seint Seint Thu — organized in one calm place.', 'Seint Seint Thu ရဲ့ အလုပ်လုပ်ပုံ၊ အတွေ့အကြုံနဲ့ ရှုမြင်ပုံတွေကို တစ်နေရာတည်းမှာ ရှင်းလင်းစွာ စုစည်းထားပါတယ်။')}</p>
            </div>
            <a className="secondary-btn" href="/">← {text('Back to home', 'ပင်မစာမျက်နှာသို့ ပြန်ရန်')}</a>
          </section>
        )}
        {isWorkPage && (
          <section className="page-intro section-wrap">
            <div>
              <p className="eyebrow">03 / {text('Selected work and services', 'ရွေးချယ်ထားသော အလုပ်များနှင့် ဝန်ဆောင်မှုများ')}</p>
              <h1>{text('Useful work,', 'အသုံးဝင်သော အလုပ်များ၊')} <span>{text('carefully made.', 'ဂရုတစိုက် ဖန်တီးထားသည်')}</span></h1>
              <p>{text('From first product thought to a working digital experience, here is how I can help.', 'ထုတ်ကုန်အတွေးကနေ အသုံးပြုနိုင်တဲ့ ဒစ်ဂျစ်တယ်အတွေ့အကြုံအထိ ကူညီပေးနိုင်တဲ့အရာတွေကို ဒီမှာ ကြည့်နိုင်ပါတယ်။')}</p>
            </div>
            <a className="secondary-btn" href="/">← {text('Back to home', 'ပင်မစာမျက်နှာသို့ ပြန်ရန်')}</a>
          </section>
        )}
        {isBlogPage && (
          <section className="page-intro section-wrap">
            <div>
              <p className="eyebrow">04 / {text('Notes from the build', 'တည်ဆောက်မှုထဲက မှတ်စုများ')}</p>
              <h1>{text('Ideas worth', 'မျှဝေသင့်သော')} <span>{text('sharing.', 'အတွေးများ')}</span></h1>
              <p>{text('Short notes on product thinking, mobile craft, AI experiments, and the lessons hiding between launches.', 'ထုတ်ကုန်အတွေးအခေါ်၊ မိုဘိုင်းဖန်တီးမှု၊ AI စမ်းသပ်မှုများနှင့် ထုတ်ဝေမှုများကြားက သင်ခန်းစာများအကြောင်း မှတ်စုတိုများ။')}</p>
            </div>
            <a className="secondary-btn" href="/">← {text('Back to home', 'ပင်မစာမျက်နှာသို့ ပြန်ရန်')}</a>
          </section>
        )}
        <section className="hero wrap home-hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> {text('Available for selected projects', 'ရွေးချယ်ထားသော ပရောဂျက်များအတွက် ရရှိနိုင်ပါသည်')}
            </p>
            <h1>
              {text('Mobile App', 'မိုဘိုင်းအက်ပ်')}
              <span> {text('Developer.', 'ဆော့ဖ်ဝဲရေးသားသူ')}</span>
            </h1>
            <p className="intro">
              {text('My real name is', 'ကျွန်တော်၏ အမည်ရင်းမှာ')} <strong>Seint Seint Thu</strong>. {text('My Chinese name is', 'ကျွန်တော်၏ တရုတ်အမည်မှာ')} <strong>Xiao Yuan Lv</strong>. {text('I build thoughtful mobile apps and useful digital products, from the first idea through launch.', 'ကျွန်တော်သည် စိတ်ကူးအစမှ စတင်ထုတ်ဝေချိန်အထိ အသုံးဝင်သော မိုဘိုင်းအက်ပ်များနှင့် ဒစ်ဂျစ်တယ်ထုတ်ကုန်များကို တည်ဆောက်ပါတယ်။')}
            </p>

            <div className="hero-availability hero-thought" role="status">
              <span className="status-dot" />
              <span><strong>{text('Currently building SENLASY', 'လက်ရှိ SENLASY ကို တည်ဆောက်နေသည်')}</strong> · {text('open to thoughtful collaborations', 'အဓိပ္ပာယ်ရှိသော ပူးပေါင်းလုပ်ဆောင်မှုများအတွက် ဖွင့်လှစ်ထားသည်')}</span>
            </div>

            <div className="home-hero-explore" role="group" aria-label="Explore the portfolio">
              <a className="home-hero-explore-link" href="/experience">
                <span className="home-hero-explore-number">01</span>
                <span className="home-hero-explore-copy">
                  <strong>Experience</strong>
                  <small>Career &amp; projects</small>
                </span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
              </a>
              <a className="home-hero-explore-link" href="/projects">
                <span className="home-hero-explore-number">02</span>
                <span className="home-hero-explore-copy">
                  <strong>Projects</strong>
                  <small>Selected work</small>
                </span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
              </a>
              <a className="home-hero-explore-link" href="/profile">
                <span className="home-hero-explore-number">03</span>
                <span className="home-hero-explore-copy">
                  <strong>Profile</strong>
                  <small>About me</small>
                </span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
              </a>
            </div>

           
             <svg
              className="hero-mountain-svg"
              viewBox="0 0 360 290"
              role="img"
              aria-label="Decorative mountain artwork"
            >
              <defs>
                <linearGradient id="mountain-mark-gradient" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#fbe27d" />
                  <stop offset="0.5" stopColor="#f6c94d" />
                  <stop offset="1" stopColor="#d79d15" />
                </linearGradient>
                <linearGradient id="mountain-sun-gradient" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#f8dc6c" />
                  <stop offset="1" stopColor="#d39d16" />
                </linearGradient>
              </defs>
              <circle cx="180" cy="92" r="69" fill="url(#mountain-sun-gradient)" opacity="0.94" />
              <path
                d="M66 177 126 132q15-12 26-22 12-10 21-10t22 12l26 22q12 10 23 9l45 33-61-20q-13-4-26-17l-24-21q-4-4-8 0l-27 24q-14 12-30 17Z"
                fill="url(#mountain-mark-gradient)"
              />
              <path
                d="M111 191q34 0 48 5t-12 10q-39 8-24 15t105 15q-79 8-119 0t-21-18q11-10 41-16t-18-11Z"
                fill="url(#mountain-mark-gradient)"
              />
            </svg>
          </div>

          <div className="hero-visual" aria-label="Website mascot character">
            <img
              className="hero-mascot-character"
              src="/jellyboy.png"
              alt="Jellyboy mascot character"
            />
            <div className="art-note note-bottom">
              Yangon, MM <span>↗</span>
            </div>
          </div>

        </section>

        <section className="desktop-robot-section section-wrap" id="robot">
          <div className="section-kicker">01 / {text('Desktop companion', 'Desktop အဖော်')}</div>
          <div className="desktop-robot-section-grid">
            <div className="desktop-robot-section-copy">
              <h2>{text('A small desk for', 'သတင်းအချက်အလက်များကို')} <span>{text('big ideas.', 'စောင့်ကြည့်ရန်')}</span></h2>
              <p>{text('My little desktop companion keeps an eye on the Yangon weather and opens a window into conversations happening around AI and product design on X.', 'ကျွန်တော့် desktop အဖော်လေးက ရန်ကုန်ရာသီဥတုကို စောင့်ကြည့်ပေးပြီး X ပေါ်က AI နှင့် ထုတ်ကုန်ဒီဇိုင်း ဆွေးနွေးချက်များကိုလည်း ဖွင့်ပြပေးပါတယ်။')}</p>
              <small>{text('The X panel is a preview and opens the public topic search.', 'X panel သည် အကြိုကြည့်ရှုမှုဖြစ်ပြီး အများပြည်သူကြည့်ရှုနိုင်သော ခေါင်းစဉ်ရှာဖွေမှုကို ဖွင့်ပေးသည်။')}</small>
            </div>
            <div className="desktop-robot-stage">
              <div className="desktop-robot lumi-robot" role="img" aria-label={text('Animated Lumi AI robot discussing weather and X feed topics', 'ရာသီဥတုနှင့် X feed ခေါင်းစဉ်များကို ဆွေးနွေးနေသော Lumi AI စက်ရုပ်')}>
                <div className="lumi-aura" />
                <div className="lumi-orbit lumi-orbit-one" />
                <div className="lumi-orbit lumi-orbit-two" />
                <div className="lumi-top-bump" />
                <div className="lumi-head">
                  <i className="lumi-ear lumi-ear-left" />
                  <i className="lumi-ear lumi-ear-right" />
                  <div className="lumi-face-screen">
                    <i className="lumi-eye lumi-eye-left" />
                    <i className="lumi-eye lumi-eye-right" />
                    <b className="lumi-mouth" />
                  </div>
                </div>
                <div className="lumi-neck" />
                <div className="lumi-body" />
                <div className="lumi-arm lumi-arm-left" />
                <div className="lumi-arm lumi-arm-right" />
                <div className="desktop-robot-panel">
                  <span className="desktop-panel-label">{desktopRobotUpdates[desktopRobotTopic].label}</span>
                  <strong>{desktopRobotUpdates[desktopRobotTopic].value}</strong>
                  <small>{desktopRobotUpdates[desktopRobotTopic].detail}</small>
                  <p>{desktopRobotUpdates[desktopRobotTopic].message}</p>
                  {desktopRobotTopic === 1 && (
                    <div className="x-feed-topics" aria-label="X feed topic preview">
                      {xFeedTopics.map((item) => (
                        <span key={item.topic}>
                          <b>{item.topic}</b>
                          <small>{item.detail} · {item.count}</small>
                        </span>
                      ))}
                    </div>
                  )}
                  <a href="https://x.com/search?q=AI%20product%20design&src=typed_query" target="_blank" rel="noreferrer">{text('Open X topics ↗', 'X ခေါင်းစဉ်များဖွင့်ရန် ↗')}</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`magic-box-section section-wrap ${isMagicBoxOpen ? 'is-open' : ''}`} id="magic-box">
          <div className="section-kicker">02 / {text('Magic box', 'မှော်သေတ္တာ')}</div>
          <div className="magic-box-layout">
            <div className="magic-box-copy">
              <p className="label">{text('A little room for wonder', 'အံ့ဩစရာများအတွက် နေရာလေး')}</p>
              <h2>{text('Where ideas', 'အတွေးများ')} <span>{text('come to play.', 'ကစားရန် ရောက်လာသည်')}</span></h2>
              <p>{text('Not every idea needs a roadmap yet. This is a small corner for half-formed thoughts, curious experiments, and the strange little sparks that might become something useful later.', 'အတွေးတိုင်းအတွက် လမ်းပြမြေပုံတစ်ခု ချက်ချင်းမလိုအပ်ပါ။ မပြည့်စုံသေးသော အတွေးများ၊ စမ်းသပ်မှုများနှင့် နောက်တစ်နေ့တွင် အသုံးဝင်လာနိုင်သော စိတ်ကူးစိတ်သန်းလေးများအတွက် နေရာတစ်ခုပါ။')}</p>
              <button type="button" className="magic-box-button" onClick={() => { if (!isMagicBoxOpen) setMagicSurprise((index) => (index + 1) % magicSurprises.length); setIsMagicBoxOpen((open) => !open); }} aria-expanded={isMagicBoxOpen}>
                {isMagicBoxOpen ? text('Close the box', 'သေတ္တာပိတ်ရန်') : text('Open the box', 'သေတ္တာဖွင့်ရန်')}
                <span aria-hidden="true">{isMagicBoxOpen ? '−' : '+'}</span>
              </button>
            </div>

            <div className="magic-box-art" aria-label={text('A playful magic box illustration', 'ပျော်စရာ မှော်သေတ္တာပုံရိပ်')}>
              <span className="magic-spark spark-one">✦</span>
              <span className="magic-spark spark-two">✧</span>
              <span className="magic-spark spark-three">·</span>
              <div className="magic-glow" />
              <div className="magic-lid" />
              <div className="magic-box-body">
                <span className="magic-box-ribbon" />
                <span className="magic-box-label">idea<br />inside</span>
              </div>
              <div className="magic-idea-card">
                <span>{text('today’s spark', 'ဒီနေ့၏ အတွေး')}</span>
                <strong>{isMagicBoxOpen ? text(magicSurprises[magicSurprise][0], magicSurprises[magicSurprise][1]) : text('Open gently.', 'နူးညံ့စွာ ဖွင့်ပါ။')}</strong>
              </div>
              <div className="magic-orbit" />
            </div>
          </div>

          <div className="magic-moon-row">
            <span className="moon-phase-icon" aria-hidden="true" />
            <div>
              <span className="magic-note-label">{text('The moon tonight', 'ဒီည၏ လ')}</span>
              <strong>{text(moonPhaseData.phase, moonPhaseData.phase)}</strong>
              {moonPhaseData.illumination && <small className="moon-illumination">{moonPhaseData.illumination} illuminated</small>}
            </div>
          </div>

          <div className="magic-cosmic-header">
            <span>{text('Personal sky map', 'ကိုယ်ပိုင် ကောင်းကင်မြေပုံ')}</span>
            <h3>{text('My zodiac signs', 'ကျွန်တော့် ရာသီခွင်များ')}</h3>
          </div>

          <div className="magic-cosmic-notes">
            <div className="scorpio-note">
              <span className="scorpio-symbol" aria-hidden="true">♏</span>
              <div>
                <span className="magic-note-label">{text('Zodiac moon', 'ရာသီခွင်လ')}</span>
                <strong>{text('Scorpio moon', 'Scorpio လ')}</strong>
              </div>
              <span className="scorpio-stars" aria-hidden="true">·  ˚  ·  ✦</span>
            </div>
            <div className="cancer-note">
              <span className="cancer-symbol" aria-hidden="true">♋</span>
              <div>
                <span className="magic-note-label">{text('Rising sign', 'တက်ကြွရာသီခွင်')}</span>
                <strong>{text('Cancer rising', 'Cancer တက်ကြွရာသီခွင်')}</strong>
              </div>
              <span className="cancer-stars" aria-hidden="true">·  ✧  ·</span>
            </div>
            <div className="aquarius-note">
              <span className="aquarius-symbol" aria-hidden="true">♒</span>
              <div>
                <span className="magic-note-label">{text('Guiding star', 'လမ်းညွှန်ကြယ်')}</span>
                <strong>{text('Aquarius star', 'Aquarius ကြယ်')}</strong>
              </div>
              <span className="aquarius-dots" aria-hidden="true">✦ ·  ·</span>
            </div>
          </div>

          <div className="magic-box-notes" aria-live="polite">
            <span>01 / {text('Curiosity', 'စူးစမ်းလိုစိတ်')}</span>
            <span>02 / {text('Play', 'ကစားခြင်း')}</span>
            <span>03 / {text('Useful things', 'အသုံးဝင်သောအရာများ')}</span>
          </div>
        </section>

        <section className="playlist-section section-wrap" id="playlist">
          <div className="section-kicker">03 / {text('Playlist for fun', 'ပျော်စရာ သီချင်းစာရင်း')}</div>
          <div className="playlist-card">
            <div className="playlist-copy">
              <p className="label">{text('Press play, make something', 'Play နှိပ်ပြီး တစ်ခုခု ဖန်တီးပါ')}</p>
              <h2>{text('A little soundtrack for', 'ဖန်တီးနေစဉ်')} <span>{text('making things.', 'နားထောင်ရန် သီချင်းများ')}</span></h2>
              <p>{text('For quiet coding, late-night ideas, and the moment when a rough thought starts to feel real.', 'တိတ်ဆိတ်စွာ coding လုပ်ချိန်၊ ညဘက်အတွေးများနှင့် ကြမ်းတမ်းသောအတွေးတစ်ခု အမှန်တကယ်ဖြစ်လာသည့်အချိန်အတွက်။')}</p>
              <a className="playlist-link" href="https://www.youtube.com/results?search_query=lofi+coding+playlist" target="_blank" rel="noreferrer">
                {text('Open the YouTube playlist', 'YouTube သီချင်းစာရင်းဖွင့်ရန်')} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </a>
            </div>
            <div className="playlist-player" aria-label={text('Playlist mood preview', 'သီချင်းစာရင်း အကြိုကြည့်ရှုမှု')}>
              <div className="playlist-player-topline"><span>NOW PLAYING</span><span>03:33</span></div>
              <div className="playlist-disc"><span>♪</span></div>
              <div className="playlist-equalizer" aria-hidden="true">
                <i /><i /><i /><i /><i /><i /><i /><i />
              </div>
              <div className="playlist-track"><strong>Soft focus / open window</strong><span>lo-fi · night mode · good ideas</span></div>
              <div className="playlist-progress"><span /></div>
            </div>
          </div>
        </section>

        <section className="final-fantasy-section section-wrap" id="final-fantasy">
          <div className="section-kicker">04 / {text('Final Fantasy', 'Final Fantasy')}</div>
          <div className="final-fantasy-header">
            <div>
              <p className="label">{text('A personal save point', 'ကိုယ်ပိုင် save point')}</p>
              <h2>{text('For the stories that', 'ဇာတ်လမ်းများအတွက်')} <span>{text('stay with me.', 'ကျွန်တော့်နှင့်အတူ ကျန်ရှိနေသည်')}</span></h2>
            </div>
            <p>{text('The Final Fantasy series reminds me that every journey needs a party, a little courage, and one more step toward the light.', 'Final Fantasy ဇာတ်လမ်းတွဲက ခရီးတိုင်းတွင် အဖွဲ့တစ်ဖွဲ့၊ သတ္တိအနည်းငယ်နှင့် အလင်းဘက်သို့ နောက်ထပ်ခြေလှမ်းတစ်လှမ်း လိုအပ်ကြောင်း သတိပေးပါတယ်။')}</p>
          </div>

          <div className="final-fantasy-grid">
            <div className="final-fantasy-slider-column">
              <figure className="final-fantasy-art">
              <img src={finalFantasyWallpapers[finalFantasySlide].image} alt={finalFantasyWallpapers[finalFantasySlide].alt} loading="lazy" />
              <div className="final-fantasy-slider-controls">
                <button type="button" onClick={() => setFinalFantasySlide((slide) => (slide - 1 + finalFantasyWallpapers.length) % finalFantasyWallpapers.length)} aria-label="Previous Final Fantasy wallpaper">←</button>
                <span>{String(finalFantasySlide + 1).padStart(2, '0')} / {String(finalFantasyWallpapers.length).padStart(2, '0')}</span>
                <button type="button" onClick={() => setFinalFantasySlide((slide) => (slide + 1) % finalFantasyWallpapers.length)} aria-label="Next Final Fantasy wallpaper">→</button>
              </div>
              <figcaption>
                <strong>{finalFantasyWallpapers[finalFantasySlide].title}</strong> · {text(finalFantasyWallpapers[finalFantasySlide].source, 'ခရီး၏ အမှတ်တရ')} · <a href={finalFantasyWallpapers[finalFantasySlide].sourceUrl} target="_blank" rel="noreferrer">Image source ↗</a>
              </figcaption>
              </figure>
              <div className="final-fantasy-slide-dots" aria-label="Final Fantasy wallpaper selection">
                {finalFantasyWallpapers.map((wallpaper, index) => (
                  <button type="button" className={index === finalFantasySlide ? 'is-active' : ''} onClick={() => setFinalFantasySlide(index)} aria-label={`Show ${wallpaper.title} wallpaper`} aria-pressed={index === finalFantasySlide} key={wallpaper.title} />
                ))}
              </div>
            </div>
            <div className="final-fantasy-quotes" aria-label="Favourite Final Fantasy quotes">
              {finalFantasyQuotes.map((item, index) => (
                <blockquote key={item.quote}>
                  <span>0{index + 1}</span>
                  <div>
                    <p>“{item.quote}”</p>
                    <cite>{item.game}</cite>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="side-quest-section section-wrap" id="side-quest">
          <div className="side-quest-card">
            <div className="side-quest-emblem" aria-hidden="true">✦</div>
            <div className="side-quest-copy">
              <span className="magic-note-label">{text('Optional side quest', 'ရွေးချယ်နိုင်သော side quest')}</span>
              <h2>{text('A tiny mission for', 'ဒီနေ့အတွက်')} <span>{text('today.', 'တာဝန်လေးတစ်ခု')}</span></h2>
              <p>{text(sideQuests[sideQuest][0], sideQuests[sideQuest][1])}</p>
            </div>
            <button type="button" className="side-quest-button" onClick={() => setSideQuest((quest) => (quest + 1) % sideQuests.length)}>
              {text('New quest', 'တာဝန်အသစ်')} <span aria-hidden="true">↻</span>
            </button>
          </div>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-kicker">01 / {text('About', 'အကြောင်း')}</div>
          <div className="about-grid">
            <div className="about-panel">
              <p className="label">{text('About', 'အကြောင်း')}</p>
              <h2>
                {text('Building useful products', 'အသုံးဝင်သော ထုတ်ကုန်များကို')} 
                <span>{text(' with care.', 'ဂရုတစိုက် တည်ဆောက်ခြင်း')}</span>
              </h2>
              <svg
                className="about-mountain-svg"
                viewBox="0 0 360 290"
                role="img"
                aria-label="Decorative mountain artwork"
              >
                <circle cx="180" cy="92" r="69" fill="#f2c94c" opacity="0.86" />
                <path
                  d="M66 177 126 132q15-12 26-22 12-10 21-10t22 12l26 22q12 10 23 9l45 33-61-20q-13-4-26-17l-24-21q-4-4-8 0l-27 24q-14 12-30 17Z"
                  fill="#d69b19"
                />
                <path
                  d="M111 191q34 0 48 5t-12 10q-39 8-24 15t105 15q-79 8-119 0t-21-18q11-10 41-16t-18-11Z"
                  fill="#f2c94c"
                />
              </svg>
            </div>

            <div className="about-copy">
              <p>
                {text('I bring more than three years of experience in software development, with a strong focus on mobile products that feel intuitive, reliable, and easy to use.', 'ဆော့ဖ်ဝဲဖွံ့ဖြိုးတိုးတက်ရေး အတွေ့အကြုံ သုံးနှစ်ကျော်ရှိပြီး နားလည်ရလွယ်ကူ၊ ယုံကြည်စိတ်ချရကာ အသုံးပြုရလွယ်ကူသော မိုဘိုင်းထုတ်ကုန်များကို အဓိကထား လုပ်ဆောင်ပါတယ်။')}
              </p>
              <div className="location">
                <FontAwesomeIcon icon={faMapPin} />
                {text('Based in Yangon, Myanmar', 'ရန်ကုန်၊ မြန်မာနိုင်ငံတွင် အခြေစိုက်သည်')}
              </div>
              <div className="personal-values">
                <span className="availability-label">{text('A few things I value', 'ကျွန်တော်တန်ဖိုးထားသော အရာများ')}</span>
                <div className="personal-value-list">
                  <div className="personal-value">
                    <FontAwesomeIcon icon={faLeaf} aria-hidden="true" />
                    <span>{text('Vegetarian living', 'သက်သတ်လွတ်နေထိုင်ခြင်း')}</span>
                  </div>
                  <div className="personal-value">
                    <FontAwesomeIcon icon={faBookOpen} aria-hidden="true" />
                    <span>{text('Reading good books', 'စာကောင်းများ ဖတ်ရှုခြင်း')}</span>
                  </div>
                  <div className="personal-value">
                    <FontAwesomeIcon icon={faShieldHalved} aria-hidden="true" />
                    <span>{text('Practicing the Buddhist Five Precepts', 'ဗုဒ္ဓဘာသာ ငါးပါးသီလကို ကျင့်သုံးခြင်း')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="learning-path">
            <div className="learning-path-heading">
              <div>
                <p className="label">Learning path</p>
                <h3>Always learning, <span>step by step.</span></h3>
              </div>
              <p>From school foundations to focused AI study, each chapter has shaped how I build.</p>
            </div>
            <div className="learning-timeline" aria-label="Education timeline">
              {learningPath.map((item) => (
                <article className={`learning-item ${item.current ? 'is-current' : ''}`} key={`${item.place}-${item.title}`}>
                  <div className="learning-marker" aria-hidden="true" />
                  <div className="learning-item-content">
                    <span className="learning-period">{item.period}</span>
                    <span className="learning-place">{item.place}</span>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience section-wrap" id="experience">
          <div className="section-kicker">02 / {text('Experience', 'အတွေ့အကြုံ')}</div>
          <div className="experience-header">
            <div>
              <h2>{text('Built through', 'လက်တွေ့အလုပ်မှတစ်ဆင့်')} <span>{text('real work.', 'တည်ဆောက်ခဲ့သည်')}</span></h2>
            </div>
            <p>{text('Professional experience across Android development, mobile products, APIs, and business software.', 'Android ဖွံ့ဖြိုးတိုးတက်ရေး၊ မိုဘိုင်းထုတ်ကုန်များ၊ API များနှင့် စီးပွားရေးဆော့ဖ်ဝဲများတွင် လုပ်ငန်းအတွေ့အကြုံရှိပါတယ်။')}</p>
          </div>

          <div className="experience-timeline" aria-label="Employment experience">
            {employmentExperience.map((item) => (
              <article className={`experience-card ${item.current ? 'is-current' : ''}`} key={`${item.company}-${item.role}`}>
                <div className="experience-card-topline">
                  <span>{item.period}</span>
                  {item.current && <span className="experience-status">Current</span>}
                </div>
                <div className="experience-marker" aria-hidden="true" />
                <p className="experience-company">{item.company}</p>
                <h3>{item.role}</h3>
                <p className="experience-detail">{item.detail}</p>
                <RelatedExperienceProjects experienceId={item.id} />
              </article>
            ))}
          </div>
        </section>

        <section className="achievements section-wrap" id="achievements">
          <div className="section-kicker">03 / {text('Achievements', 'အောင်မြင်မှုများ')}</div>
          <div className="achievements-header">
            <div>
              <h2>{text('Moments worth', 'မှတ်သားထိုက်သော')} <span>{text('remembering.', 'အချိန်များ')}</span></h2>
            </div>
            <p>Recognition for the effort, curiosity, and care I bring to each learning journey.</p>
          </div>

          <div className="achievements-grid" aria-label="Achievements">
            {achievements.map((achievement) => (
              <article className="achievement-card" key={achievement.title}>
                <span className="achievement-year">{achievement.year}</span>
                <div>
                  <p className="achievement-organization">{achievement.organization}</p>
                  <h3>{achievement.title}</h3>
                  <p className="achievement-detail">{achievement.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="referees section-wrap" id="referees">
          <div className="section-kicker">04 / {text('Referees', 'ရည်ညွှန်းသူများ')}</div>
          <div className="referees-header">
            <div>
              <h2>{text('People who can', 'ကျွန်တော့်ကို')} <span>{text('recommend me.', 'အကြံပြုနိုင်သူများ')}</span></h2>
            </div>
            <p>Professional and personal references who know my work, character, and experience. Contact details are available upon request.</p>
          </div>

          <div className="referees-grid" aria-label="Professional referees">
            {referees.map((referee) => (
              <article className="referee-card" key={referee.name}>
                <span className="referee-mark" aria-hidden="true"><FontAwesomeIcon icon={faUserTie} /></span>
                <div>
                  <p className="referee-relationship">{referee.relationship}</p>
                  <h3>{referee.name}</h3>
                  <p className="referee-organization">{referee.organization}</p>
                  <p className="referee-detail">{referee.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="languages section-wrap" id="languages">
          <div className="section-kicker">05 / {text('Languages', 'ဘာသာစကားများ')}</div>
          <div className="languages-header">
            <div>
              <h2>{text('Words that help me', 'ဆက်သွယ်နိုင်ရန် ကူညီပေးသော')} <span>{text('connect.', 'စကားလုံးများ')}</span></h2>
            </div>
            <p>Languages I use to learn, collaborate, and communicate with people from different backgrounds.</p>
          </div>

          <div className="languages-grid" aria-label="Language speaking abilities">
            {languages.map((language) => (
              <article className="language-card" key={language.name}>
                <div>
                  <h3>{language.name}</h3>
                  <span className="language-level">{language.rating} / 5</span>
                </div>
                <div className="language-stars" aria-label={`${language.name}: ${language.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <span className={index < language.rating ? 'is-filled' : ''} aria-hidden="true" key={index}>★</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="reading section-wrap" id="reading">
          <div className="section-kicker">06 / {text('Reading', 'စာဖတ်ခြင်း')}</div>

          <div className="reading-header">
            <div>
              <h2>
                {text('Favourite books', 'ကျွန်တော်ဖတ်သော အကြိုက်ဆုံးစာအုပ်များ')} 
                <span>{text(' I read.', '')}</span>
              </h2>
            </div>
            <p>
              Books that give me space to reflect, learn, and see everyday life with more care.
            </p>
          </div>

          <div className="reading-grid">
            {favoriteBooks.map((book) => (
              <article className="book-card" key={book.title}>
                <div className="book-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={faBookOpen} />
                </div>
                <div>
                  <h3>{book.title}</h3>
                  <p>{book.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="quotes section-wrap" id="quotes">
          <div className="section-kicker">07 / {text('My words', 'ကျွန်တော့်စကားများ')}</div>

          <div className="quotes-header">
            <div>
              <h2>
                {text('Quiet thoughts,', 'ငြိမ်သက်သော အတွေးများ၊')}
                <span> {text('clear direction.', 'ရှင်းလင်းသော လမ်းညွှန်မှု')}</span>
              </h2>
            </div>
            <p>
              {text('A few words I keep close while choosing a path, meeting difficulty, and learning to move with a clear mind.', 'လမ်းရွေးချယ်ခြင်း၊ အခက်အခဲများကို ရင်ဆိုင်ခြင်းနှင့် စိတ်ရှင်းလင်းစွာ ရှေ့ဆက်လေ့လာခြင်းတို့တွင် ကျွန်တော်အမြဲမှတ်ထားသော စကားလုံးအချို့။')}
            </p>
          </div>

          <div className="quotes-grid" aria-label="Personal quotes">
            {personalQuotes.map((quote, index) => (
              <blockquote className={`quote-card quote-card-${(index % 3) + 1}`} key={quote}>
                <span className="quote-mark" aria-hidden="true">“</span>
                <p>{quote}</p>
                <cite>— Seint Seint Thu · {String(index + 1).padStart(2, '0')}</cite>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="services section-wrap" id="services">
            <div className="services-header">
              <div>
                <p className="section-kicker">09 / {text('Services', 'ဝန်ဆောင်မှုများ')}</p>
                <h2>{text('A focused path from', 'အကြံမှ')} <span>{text('idea to launch.', 'စတင်အသုံးပြုနိုင်သည်အထိ')}</span></h2>
              </div>
              <p>{text('Choose the kind of help you need now. I will keep the scope clear, the interface thoughtful, and the next step practical.', 'လက်ရှိလိုအပ်သော အကူအညီအမျိုးအစားကို ရွေးချယ်ပါ။ အလုပ်အတိုင်းအတာကို ရှင်းလင်းစွာ ထိန်းသိမ်းပြီး လက်တွေ့ကျသော နောက်တစ်ဆင့်ကို အတူတကွ ရှာဖွေပါမည်။')}</p>
            </div>

            <div className="service-grid" aria-label="Services">
              {servicePackages.map((service) => (
                <article className={`service-card ${service.featured ? 'is-featured' : ''}`} key={service.name}>
                  <div className="service-card-topline">
                    <span>{service.number} / 03</span>
                    {service.recommended && <span className="service-badge">Most requested</span>}
                  </div>
                  <div className="service-card-content">
                    <div className="service-icon" aria-hidden="true"><FontAwesomeIcon icon={service.icon} /></div>
                    <h3>{service.name}</h3>
                    <p>{service.summary}</p>
                    <ul>
                      {service.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </div>
                  <a className="service-link" href="#contact">{text('Discuss this service', 'ဤဝန်ဆောင်မှုအကြောင်း ဆွေးနွေးရန်')} <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
                </article>
              ))}
            </div>

        </section>

        <section className="availability section-wrap" id="availability">
          <div className="section-kicker">10 / Availability</div>

          <div className="availability-header">
            <div>
              <h2>
                Ready when
                <span> you are.</span>
              </h2>
            </div>
            <p>
              I work with local teams in Yangon and collaborate remotely with clients around the
              world. We can keep communication simple and work around a clear shared schedule.
            </p>
          </div>

          <div className="availability-grid">
            <article className="availability-card">
              <FontAwesomeIcon icon={faMapPin} />
              <div>
                <span className="availability-label">Work location</span>
                <h3>Yangon onsite · International remote</h3>
                <p>Available for in-person collaboration in Yangon and remote projects worldwide.</p>
              </div>
            </article>
            <article className="availability-card">
              <FontAwesomeIcon icon={faClock} />
              <div>
                <span className="availability-label">Working hours</span>
                <h3>09:00 – 16:00 Yangon time</h3>
                <p>Monday to Friday, Myanmar Time (MMT / UTC+6:30).</p>
              </div>
            </article>
            <article className="availability-card">
              <FontAwesomeIcon icon={faWallet} />
              <div>
                <span className="availability-label">Payment methods</span>
                <h3>Flexible payment options</h3>
                <p>PayPal, KPay, and Western Union are available for project payments.</p>
              </div>
            </article>
          </div>

          <div className="location-map-card">
            <div className="location-map-heading">
              <div>
                <span className="availability-label">Based in</span>
                <h3>Yangon, Myanmar</h3>
              </div>
              <a
                className="secondary-btn"
                href="https://www.google.com/maps/search/?api=1&query=Yangon%2C%20Myanmar"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </a>
            </div>
            <iframe
              className="location-map"
              title="Map showing Yangon, Myanmar"
              src="https://www.google.com/maps?q=Yangon%2C%20Myanmar&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="premade section-wrap is-hidden" id="premade">
          <div className="section-kicker">10 / Premade products</div>

          <div className="premade-header">
            <div>
              <h2>
                Ready-made tools for
                <span> real businesses.</span>
              </h2>
            </div>
            <p>
              Choose a working product foundation, launch sooner, and add custom features as your
              business grows. Each product can be branded and tailored to your workflow.
            </p>
          </div>

          <div className="premade-note">
            <span className="status-dot" />
            Available as ready-made products with customization available.
          </div>

          <div className="premade-grid">
            {premadeProducts.map((product) => (
              <article className={`premade-card ${product.featured ? 'is-featured' : ''}`} key={product.number}>
                <div className="premade-card-topline">
                  <span>{product.number} / 04</span>
                  {product.featured && <span className="service-badge">Best value</span>}
                </div>
                <div className="premade-card-content">
                  <h3>{product.name}</h3>
                  <strong>{product.price}</strong>
                  <p>{product.summary}</p>
                  <ul>
                    {product.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <a className="service-link" href="#contact">
                  Ask about this product
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="faq section-wrap is-hidden" id="faq">
          <div className="section-kicker">11 / FAQ</div>

          <div className="faq-header">
            <div>
              <h2>
                Before we build,
                <span> let’s be clear.</span>
              </h2>
            </div>
            <p>
              Here are simple answers to the questions that usually come up before starting a
              software project.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details className="faq-item" key={faq.question} open={index === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="faq-toggle" aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="work section-wrap" id="work">
          <div className="work-header">
            <div>
              <div className="section-kicker">11 / Projects</div>
              <h2>
                Things I’ve <span>built</span>
              </h2>
            </div>
            <a href="#contact" className="text-link">
              Have something in mind?
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </a>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className={`project-card ${project.current ? 'is-current' : ''} ${project.accent}`}
                key={project.number}
              >
                <div className="project-art">
                  <div className="project-topline">
                    <span>{project.number} / 03</span>
                    {project.current && <span className="project-status">Current</span>}
                  </div>
                  <span className="project-mark">{project.mark}</span>
                </div>

                <div className="project-meta">
                  <div>
                    <h3>{project.title}</h3>
                    <p>
                      {project.type}
                      {project.current && <span className="current-label"> · In progress</span>}
                    </p>
                  </div>

                  <div className="project-links" aria-label={`${project.title} links`}>
                    <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} website`}>
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                    </a>
                    {project.androidLink && (
                      <a href={project.androidLink} target="_blank" rel="noreferrer" aria-label={`Download ${project.title} for Android`}>
                        <FontAwesomeIcon icon={faAndroid} />
                      </a>
                    )}
                    {project.developerLink && (
                      <a href={project.developerLink} target="_blank" rel="noreferrer" aria-label="View APKPure developer profile">
                        <FontAwesomeIcon icon={faUserTie} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="blog section-wrap" id="blog">
          <div className="section-kicker">12 / Blog</div>
          <div className="blog-header">
            <div>
              <h2>
                Notes on building
                <span> with purpose.</span>
              </h2>
            </div>
            <p>Short thoughts about product design, mobile development, and practical AI.</p>
          </div>

          <div className="blog-grid">
            {blogPosts.map((post) => (
              <details className={`blog-card ${post.featured ? 'is-featured' : ''} ${post.image ? 'has-image' : ''}`} key={post.title}>
                <summary>
                  {post.image && (
                    <img className="blog-image" src={post.image} alt={post.imageAlt} />
                  )}
                  <div className="blog-summary-row">
                    <div>
                      <span className="blog-meta">{post.category} · {post.date}</span>
                      <h3>{post.title}</h3>
                      <p>{post.summary}</p>
                    </div>
                    <span className="blog-toggle" aria-hidden="true">+</span>
                  </div>
                </summary>
                <div className="blog-body">
                  <p>{post.body}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="newsletter section-wrap" id="newsletter">
          <div className="newsletter-card">
            <div>
              <div className="section-kicker">Stay in the loop</div>
              <h2>Notes from the <span>build.</span></h2>
              <p>Occasional updates about AI experiments, mobile products, SENLASY progress, and lessons from building useful things.</p>
            </div>

            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <label htmlFor="newsletter-email">Your email address</label>
              <div className="newsletter-input-row">
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(event) => setNewsletterEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                />
                <button type="submit" className="primary-btn">
                  Subscribe
                  <FontAwesomeIcon icon={faEnvelope} />
                </button>
              </div>
              <small>No spam. Just thoughtful updates when there is something worth sharing.</small>
            </form>
          </div>
        </section>

        <section className="legal section-wrap" aria-label="Legal information">
              <div className="section-kicker">13 / Legal</div>
          <div className="legal-grid">
            <article className="legal-card" id="privacy">
              <div className="legal-icon" aria-hidden="true"><FontAwesomeIcon icon={faShieldHalved} /></div>
              <p className="case-study-type">Privacy Policy</p>
              <h2>Your privacy matters.</h2>
              <p>
                This website may use Google Analytics 4 and Google Tag Manager to understand
                anonymous website activity, such as page visits and general traffic sources.
                Analytics is only loaded when configured for this site.
              </p>
              <p>
                If you contact me by email, your message and email address will be used to respond
                to your request.
              </p>
              <p>
                This site does not intentionally sell personal information. You can contact me to
                ask about information shared in your email or request its removal.
              </p>
            </article>

            <article className="legal-card" id="terms">
              <div className="legal-icon" aria-hidden="true"><FontAwesomeIcon icon={faFileContract} /></div>
              <p className="case-study-type">Terms of Use</p>
              <h2>Use the site respectfully.</h2>
              <p>
                The content, design, project descriptions, downloadable files, and code examples
                on this website are provided for personal and informational use. Please do not
                copy, redistribute, or present them as your own work without permission.
              </p>
              <p>
                External links, app downloads, and third-party services are provided for
                convenience. Their availability, security, and content are controlled by their
                respective owners.
              </p>
              <p>
                Website content and availability may change without notice. Nothing on this site
                creates a client relationship or guarantees a particular project result. Contact
                me directly to discuss a project or permission request.
              </p>
            </article>
          </div>
        </section>
        <div className="new-contact-gift-divider" aria-label="Gift">
          <FontAwesomeIcon icon={faGift} />
          <span>A thoughtful start can become something useful.</span>
        </div>
      </main>

      <footer className="footer section-wrap">
        <div className="footer-contact" id="name-card">
          <div className="section-kicker">01 / {text('Connect', 'ဆက်သွယ်ရန်')}</div>
          <div className="name-card-intro">
            <div>
              <h2>{text('Leave a little', 'အမှတ်တရ')} <span>{text('signal.', 'လေးတစ်ခု ချန်ထားပါ')}</span></h2>
              <p>{text('A small digital card for the moments when a good conversation turns into a possible collaboration.', 'ကောင်းမွန်သော စကားဝိုင်းတစ်ခုက ပူးပေါင်းလုပ်ဆောင်မှုအဖြစ် ပြောင်းလဲနိုင်သည့်အချိန်များအတွက် ဒစ်ဂျစ်တယ်ကတ်လေးတစ်ခု။')}</p>
            </div>
            <button
              type="button"
              className="name-card-flip-button"
              onClick={() => setIsNameCardFlipped((flipped) => !flipped)}
              aria-pressed={isNameCardFlipped}
            >
              <span>{isNameCardFlipped ? text('Show front', 'ရှေ့ဘက်ပြရန်') : text('Turn the card', 'ကတ်ကိုလှည့်ရန်')}</span>
              <span aria-hidden="true">↻</span>
            </button>
          </div>

          <div className="name-card-stage">
            <div
              className={`name-card-scene ${isNameCardFlipped ? 'is-flipped' : ''}`}
              role="button"
              tabIndex="0"
              onClick={() => setIsNameCardFlipped((flipped) => !flipped)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setIsNameCardFlipped((flipped) => !flipped);
                }
              }}
              aria-label={isNameCardFlipped ? 'Show front of name card' : 'Show back of name card'}
            >
              <span className="name-card-face name-card-front">
                <span className="card-orbit card-orbit-one" />
                <span className="card-orbit card-orbit-two" />
                <span className="card-corner card-corner-top" />
                <span className="card-corner card-corner-bottom" />
                <span className="card-front-copy">
                  <span className="card-monogram">XIAO YUAN</span>
                  <strong>Seint Seint Thu</strong>
                  <small>@xiaoyuanlv</small>
                  <span className="card-rule" />
                  <em>Mobile App Developer</em>
                </span>
                <span className="card-front-index">01 / 01</span>
              </span>

              <span className="name-card-face name-card-back">
                <span className="back-mark">XIAO YUAN</span>
                <span className="back-copy">
                  <small>Let’s build something useful.</small>
                  <a href="tel:+959899130317" onClick={(event) => event.stopPropagation()}><FontAwesomeIcon icon={faPhone} /> +959 899 130 317</a>
                  <a href="mailto:xiaoyuandevlab@gmail.com" onClick={(event) => event.stopPropagation()}><FontAwesomeIcon icon={faEnvelope} /> xiaoyuandevlab@gmail.com</a>
                  <a href="https://seintseintthu.com" target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}><FontAwesomeIcon icon={faGlobe} /> seintseintthu.com</a>
                  <button type="button" className="save-card-button" onClick={(event) => { event.stopPropagation(); saveNameCard(); }}><FontAwesomeIcon icon={faDownload} /> Save contact</button>
                </span>
                <span className="back-footer">YANGON · MYANMAR <span>↗</span></span>
              </span>
            </div>

            <div className="name-card-caption">
              <span className="caption-line" />
              <p>Tap the card to reveal<br />the connection details.</p>
              <span className="caption-line" />
            </div>
          </div>

          <div className="contact-panel" id="contact">
            <div className="section-kicker">02 / Contact</div>
            <div className="footer-main">
              <div>
                <h2>
                  Have a project
                  <span> in mind?</span>
                </h2>
              </div>

              <div className="messenger-links" aria-label="Contact options">
                <a className="messenger-link email-link" href="mailto:xiaoyuandevlab@gmail.com">
                  <FontAwesomeIcon icon={faEnvelope} />
                  Email me
                  <span>xiaoyuandevlab@gmail.com</span>
                </a>
                <a className="messenger-link whatsapp-link" href="https://wa.me/959899130317" target="_blank" rel="noreferrer">
                  <FontAwesomeIcon icon={faWhatsapp} />
                  WhatsApp
                  <span>+959 899 130 317</span>
                </a>
                <a className="messenger-link viber-link" href="viber://chat?number=%2B959899130317">
                  <FontAwesomeIcon icon={faViber} />
                  Viber
                  <span>+959 899 130 317</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="wordmark wordmark-footer" href={homeSectionUrl('home')}>
            Seint Seint Thu
          </a>
          <span>Built in Yangon, Myanmar</span>
          <div className="legal-links" aria-label="Legal links">
            <a href={homeSectionUrl('privacy')}>Privacy</a>
            <a href={homeSectionUrl('terms')}>Terms</a>
          </div>

          <div className="socials" aria-label="Social links">
            <a href="https://github.com/xydevlab" target="_blank" rel="noreferrer" aria-label="Github">
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <a href="https://linkedin.com/in/seintseintthu" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
            <a href="https://x.com/_seintseintthu" target="_blank" rel="noreferrer" aria-label="X">
              <FontAwesomeIcon icon={faXTwitter} />
            </a>
            <a href="https://facebook.com/seintseintthu.dev" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
          </div>

          <a href={homeSectionUrl('home')} className="back-top">
            Back to top ↑
          </a>
        </div>
      </footer>

      <aside className={`faq-assistant ${isAssistantOpen ? 'is-open' : ''}`} aria-label="Service chat">
        {isAssistantOpen && (
          <div className="assistant-panel">
            <div className="assistant-header">
              <div className="assistant-avatar"><FontAwesomeIcon icon={faComments} /></div>
              <div>
                <strong>FAQ</strong>
                <span>Service guide</span>
              </div>
              <button
                type="button"
                className="assistant-close"
                onClick={() => setIsAssistantOpen(false)}
                aria-label="Close service chat"
              >
                ×
              </button>
            </div>

            <div className="assistant-messages" aria-live="polite">
              {assistantMessages.map((message, index) => (
                <p className={`assistant-message ${message.role}`} key={`${message.role}-${index}`}>
                  {message.text}
                </p>
              ))}
              <div ref={assistantMessagesEndRef} />
            </div>

            <div className="assistant-prompts">
              {assistantKnowledge.slice(0, 5).map((faq) => (
                <button
                  type="button"
                  key={faq.question}
                  onClick={() => answerAssistant(faq.question, faq.answer)}
                >
                  {faq.question}
                </button>
              ))}
            </div>

            <form className="assistant-form" onSubmit={handleAssistantSubmit}>
              <input
                type="text"
                value={assistantQuestion}
                onChange={(event) => setAssistantQuestion(event.target.value)}
                placeholder="Ask about a service..."
                aria-label="Ask the FAQ assistant"
              />
              <button type="submit" aria-label="Ask question">↑</button>
            </form>
          </div>
        )}

        <button
          type="button"
          className="assistant-toggle"
          onClick={() => setIsAssistantOpen((open) => !open)}
          aria-expanded={isAssistantOpen}
          aria-label={isAssistantOpen ? 'Close service chat' : 'Open service chat'}
        >
          <FontAwesomeIcon icon={faComments} />
          <span>FAQ</span>
        </button>
      </aside> */}

    // </>
  );

  return (
    <div className={`page-shell new-page ${isDark ? 'theme-dark' : 'theme-light'} fantasy-${fantasyTheme} language-${language} ${isPaintGalleryPage ? 'paint-gallery-page' : ''} ${isProjectsPage ? 'project-types-page' : ''}`} lang={language === 'my' ? 'my' : 'en'}>
      <div className="scroll-progress" ref={scrollProgressRef} aria-hidden="true" />
      <header className="new-header">
        <a href="/" className="new-wordmark" aria-label="Seint Seint Thu home">
          <span aria-hidden="true">
            <BrandMark />
          </span>
          <b>Seint Seint Thu</b>
        </a>
        <button
          ref={menuToggleRef}
          type="button"
          className="new-menu-toggle"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="site-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
        </button>
        <nav id="site-navigation" ref={navRef} className={isMenuOpen ? 'is-open' : ''} aria-label="Main navigation">
          <a className={isHomePage ? 'is-current' : ''} href="/" aria-current={isHomePage ? 'page' : undefined} onClick={closeNavigation}>
            <FontAwesomeIcon className="new-nav-item-icon" icon={faHouse} aria-hidden="true" />
            Home
          </a>
          <div className={`new-nav-dropdown ${openDropdown === 'portfolio' ? 'is-open' : ''} ${isProfilePage || isProjectsPage || isExperiencePage ? 'has-current' : ''}`}>
            <button
              ref={portfolioDropdownRef}
              type="button"
              className="new-nav-dropdown-trigger"
              aria-expanded={openDropdown === 'portfolio'}
              aria-controls="portfolio-nav-menu"
              onClick={() => setOpenDropdown((open) => (open === 'portfolio' ? null : 'portfolio'))}
            >
              <FontAwesomeIcon className="new-nav-item-icon" icon={faUserTie} aria-hidden="true" />
              Portfolio <span aria-hidden="true">⌄</span>
            </button>
            <div className="new-nav-dropdown-menu" id="portfolio-nav-menu" role="group" aria-label="Portfolio pages" hidden={openDropdown !== 'portfolio'}>
              <a className={isProjectsPage ? 'is-current' : ''} href="/projects" aria-current={isProjectsPage ? 'page' : undefined} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faPenRuler} aria-hidden="true" />Projects I’ve worked on</a>
              <a className={isExperiencePage ? 'is-current' : ''} href="/experience" aria-current={isExperiencePage ? 'page' : undefined} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faClock} aria-hidden="true" />Experience</a>
              <a className={isProfilePage ? 'is-current' : ''} href={isProfilePage ? '#profile' : '/profile'} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faUserTie} aria-hidden="true" />Profile &amp; About</a>
              <a href={homeSectionUrl('services')} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faCompassDrafting} aria-hidden="true" />Services</a>
              <a href={homeSectionUrl('work')} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faArrowUpRightFromSquare} aria-hidden="true" />Work</a>
            </div>
          </div>
          <div className={`new-nav-dropdown ${openDropdown === 'archives' ? 'is-open' : ''} ${isArchivePage ? 'has-current' : ''}`}>
            <button
              ref={archivesDropdownRef}
              type="button"
              className="new-nav-dropdown-trigger"
              aria-expanded={openDropdown === 'archives'}
              aria-controls="archives-nav-menu"
              onClick={() => setOpenDropdown((open) => (open === 'archives' ? null : 'archives'))}
            >
              <FontAwesomeIcon className="new-nav-item-icon" icon={faBookOpen} aria-hidden="true" />
              Archives <span aria-hidden="true">⌄</span>
            </button>
            <div className="new-nav-dropdown-menu" id="archives-nav-menu" role="group" aria-label="Archive pages" hidden={openDropdown !== 'archives'}>
              <a className={isCalendarPage ? 'is-current' : ''} href="/calendar" aria-current={isCalendarPage ? 'page' : undefined} onClick={closeNavigation}><CalendarDays className="new-nav-item-icon" aria-hidden="true" />Calendar</a>
              <a className={isRadioPage ? 'is-current' : ''} href="/radio" aria-current={isRadioPage ? 'page' : undefined} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faHeadphones} aria-hidden="true" />Favorite radio</a>
              <a className={isAnimeRoomPage ? 'is-current' : ''} href="/anime-room" aria-current={isAnimeRoomPage ? 'page' : undefined} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faMasksTheater} aria-hidden="true" />Manga &amp; anime</a>
              <a className={isPaintGalleryPage ? 'is-current' : ''} href="/paint-gallery" aria-current={isPaintGalleryPage ? 'page' : undefined} onClick={closeNavigation}><Palette className="new-nav-item-icon" aria-hidden="true" />Paint gallery</a>
              <a className={isTechStackPage ? 'is-current' : ''} href="/tech-stack" aria-current={isTechStackPage ? 'page' : undefined} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faMicrochip} aria-hidden="true" />Tech stack</a>
              <a className={isQuotesPage ? 'is-current' : ''} href="/quotes" aria-current={isQuotesPage ? 'page' : undefined} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faComments} aria-hidden="true" />Quotes</a>
              <a className={isBooksPage ? 'is-current' : ''} href="/books" aria-current={isBooksPage ? 'page' : undefined} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faBookOpen} aria-hidden="true" />Books</a>
              <a className={isFortunePage ? 'is-current' : ''} href="/fortune-stick" aria-current={isFortunePage ? 'page' : undefined} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faMagicWandSparkles} aria-hidden="true" />Fortune sticks</a>
              <a className={isCertificationsPage ? 'is-current' : ''} href="/certifications" aria-current={isCertificationsPage ? 'page' : undefined} onClick={closeNavigation}><FontAwesomeIcon className="new-nav-item-icon" icon={faFileContract} aria-hidden="true" />Certifications</a>
            </div>
          </div>
          <div className="new-nav-actions" role="group" aria-label="Site actions">
            <button
              type="button"
              className="new-fantasy-theme-button"
              onClick={() => setFantasyTheme((theme) => theme === 'crystal' ? 'sakura' : theme === 'sakura' ? 'lighthouse' : 'crystal')}
              aria-label={`Change fantasy theme; currently ${fantasyTheme}`}
              title="Crystal · Sakura · Lighthouse"
            >
              <FontAwesomeIcon icon={faSun} />
            </button>
            <button
              type="button"
              className="new-icon-button"
              onClick={() => {
                setIsDark((prev) => !prev);
                setOpenDropdown(null);
              }}
              aria-label="Toggle color theme"
            >
              <FontAwesomeIcon icon={isDark ? faSun : faMoon} />
            </button>
            <a className="new-nav-cta" href="mailto:xiaoyuandevlab@gmail.com" onClick={closeNavigation}>
              Start a project <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </a>
          </div>
        </nav>
      </header>

      <main className={isDedicatedPage ? 'new-dedicated-main' : ''}>
        {isProfilePage ? (
          <ProfilePage yangonTime={yangonTime} />
        ) : isProjectsPage ? (
          <ProjectsPage />
        ) : isExperiencePage ? (
          <ExperiencePage />
        ) : isCalendarPage ? (
          <MyanmarHolidayCalendar />
        ) : isRadioPage ? (
          <>
            <section className="new-subpage-hero new-radio-hero">
              <div className="radio-hero-copy">
                <p>Personal listening room · Favorite radio</p>
                <h1>Songs for the <em>journey.</em></h1>
                <p>Fantasy soundtracks and music for coding, reading, and quiet moments.</p>
              </div>
              <img
                className="radio-hero-host"
                src="/radio-host.png"
                alt="Blue-haired radio host at a mixing desk"
              />
            </section>
            <RadioSection standalone />
          </>
        ) : isAnimeRoomPage ? (
          <>
            <section className="new-subpage-hero new-anime-room-hero">
              <p>Otaku archive · Manga & anime room</p>
              <h1>Stories from <em>another world.</em></h1>
              <p>A collection shelf for manga, anime, memorable worlds, and favorite characters.</p>
            </section>
            <AnimeRoomSection standalone />
          </>
        ) : isPaintGalleryPage ? (
          <>
            <section className="new-subpage-hero paint-gallery-hero">
              <p>Quiet corner · Paint gallery</p>
              <h1>Small studies in <em>color.</em></h1>
              <p>Original digital paintings inspired by soft light, imagined places, and the colors in between.</p>
            </section>
            <PaintGallery />
          </>
        ) : isFortunePage ? (
          <>
            <section className="new-subpage-hero new-fortune-hero">
              <p>Chinese tradition · Fortune sticks</p>
              <h1>A small draw, <em>a little luck.</em></h1>
              <p>Pause, draw a fortune stick, and take an original Chinese message with you—along with its English translation.</p>
            </section>
            <FortuneStickSection />
          </>
        ) : isTechStackPage ? (
          <>
            <section className="new-subpage-hero">
              <p>Tech stack · Skills snapshot</p>
              <h1>My current <em>skills.</em></h1>
              <p>A snapshot of my current technology skills and the languages I plan to learn next.</p>
              <a className="new-text-button" href="/profile">Return to profile <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
            </section>
            <SkillTreeSection standalone />
          </>
        ) : isBooksPage ? (
          <>
            <section className="new-subpage-hero">
              <p>Save-point library · Reading record</p>
              <h1>Books from <em>my shelf</em></h1>
              <p>A small reading journal of stories and teachings that have shaped my perspective.</p>
              <a className="new-text-button" href="/profile">Return to profile <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
            </section>
            <BookShelfSection standalone />
          </>
        ) : isQuotesPage ? (
          <>
            <section className="new-subpage-hero">
              <p>Campfire archive · Personal sayings</p>
              <h1>Words carried <em>forward</em></h1>
              <p>A collection of words I keep close as I choose a path, face challenges, and keep learning.</p>
              <a className="new-text-button" href="/profile">Return to profile <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
            </section>
            <QuoteLogSection standalone />
          </>
        ) : isCertificationsPage ? (
          <>
            <section className="new-subpage-hero">
              <p>Guild records · Credential archive</p>
              <h1>Learning <em>milestones</em></h1>
              <p>Degrees, training, and course certificates gathered along my path in technology.</p>
              <a className="new-text-button" href="/profile">Return to profile <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
            </section>
            <CertificationArchive />
          </>
        ) : (
          <>
        <section className="new-title-screen" aria-labelledby="home-title">
          <div className="new-title-screen-copy">
            <p className="new-title-eyebrow">Portfolio quest · Title screen</p>
            <div className="new-title-logo">
              <span className="new-title-seal" aria-hidden="true"><BrandMark /></span>
              <h1 id="home-title">
                Seint Seint Thu
                <span className="new-title-alias">@ Xiao Yuan Lv</span>
              </h1>
            </div>
            <p className="new-title-tagline">Mobile App Developer</p>
            <div className="new-home-tech-stack" aria-label={text('Tech stack', 'အသုံးပြုသော နည်းပညာများ')}>
              <span>{text('Tech stack', 'နည်းပညာ')}</span>
              <a href="/tech-stack">Kotlin <b>·</b> KMP <b>·</b> Swift</a>
            </div>
            <div className="new-title-path-links" role="group" aria-label="Explore the portfolio">
              <a href="/experience" className="new-title-path-link">
                <strong>Experience</strong>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
              </a>
              <a href="/projects" className="new-title-path-link">
                <strong>Projects</strong>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
              </a>
              <a href="/profile" className="new-title-path-link">
                <strong>Profile</strong>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure className="new-title-portrait">
            <img
              className="title-mascot-character"
              src="/hero-jellyfish-scene.png"
              alt="Blue-haired character reading among glowing jellyfish"
            />
            <figcaption>
              <strong>Seint Seint Thu</strong>
              <span>Mobile App Developer · Yangon, Myanmar</span>
            </figcaption>
          </figure>
        </section>

        <section className="new-section" id="services">
          <div className="new-section-heading new-heading-row">
            <div>
              <p>Services</p>
              <h2>What I can <em>build.</em></h2>
            </div>

            <p className="new-heading-note">A focused, end-to-end partnership for ideas that need both clarity and execution.</p>
          </div>
          <div className="new-service-grid">
          
          <figure>
            <img
              className="title-mascot-character"
              src="/phoenix_rising_moon.png"
             />
          </figure>

            {servicePackages.map((service) => (
              <article className={`new-service-card ${service.featured ? 'is-featured' : ''}`} key={service.name}>
                <div className="new-card-top">
                  <span>{service.number}</span>
                  <FontAwesomeIcon icon={service.icon} />
                </div>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
                <ul>
                  {service.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                {service.recommended && <span className="new-recommended">Recommended</span>}
              </article>
            ))}
          </div>
        </section>

        <section className="new-section" id="work">
          <div className="new-section-heading new-heading-row">
            <div>
              <p>Selected work</p>
              <h2>Built for <em>real use.</em></h2>
            </div>
            <a className="new-text-button" href="mailto:xiaoyuandevlab@gmail.com">Discuss a project <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
          </div>
          <div className="new-app-grid">
            {completedApps.map((app) => (
              <article className="new-app-card" key={app.name}>
                <div className={`new-app-art new-app-art-${app.artwork}`}>
                  <div className="new-app-icon">
                    {app.artwork === 'lotus' ? (
                      <img src="/blog/dhammapada-lotus.svg" alt="" loading="lazy" />
                    ) : (
                      <span className="new-planet-illustration" aria-hidden="true" />
                    )}
                  </div>
                </div>
                <div className="new-app-content">
                  <p className="new-app-category">{app.category}</p>
                  <h3>{app.name}</h3>
                  <p className="new-app-description">{app.description}</p>
                  <div className="new-tags">{app.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a className="new-text-button" href={app.href} target="_blank" rel="noreferrer" aria-label={`Explore ${app.name} in a new tab`}>
                    Explore <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                  </a>
                  {app.downloadHref && (
                    <a className="new-download-button" href={app.downloadHref} download="Dhammapada-macOS.zip">
                      <FontAwesomeIcon icon={faApple} aria-hidden="true" />
                      <span>Download for macOS</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="new-section new-flip-phone-section" id="flip-phone" aria-labelledby="flip-phone-title">
          <div className="new-section-heading new-heading-row">
            <div>
              <p>Personal corner · Flip Phone</p>
              <h2 id="flip-phone-title">A little message <em>for you.</em></h2>
            </div>
            <p className="new-heading-note">The red phone keeps Yangon time and carries a little note from Wan Ann.</p>
          </div>
          <div className="new-flip-phone-layout">
            <FlipPhoneClockCanvas />
            <div className="new-flip-phone-messages">
              <p className="new-flip-phone-label">Incoming message</p>
              <h3>Message from Xiao Yuan</h3>
              <article className="new-flip-phone-chat" aria-label="Chat message from Xiao Yuan">
                <div className="new-flip-phone-chat-sender">
                  <span aria-hidden="true">X</span>
                  <strong>Xiao Yuan</strong>
                </div>
                <p className="new-flip-phone-chat-bubble" lang="my">
                  မင်္ဂလာပါ 🌸
                </p>
                <p className="new-flip-phone-chat-bubble"  lang="my">
                  Have a nice day! I hope this message finds you well. If you have any questions or need assistance, feel free to reach out.
                </p>
                 <p className="new-flip-phone-chat-bubble" lang="my">
                  Wan Ann 
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="new-section new-contact" id="contact">
          <p> Start a conversation</p>
          <h2>
            Have an idea?<br />
            <em><FontAwesomeIcon className="new-contact-paper-plane" icon={faPaperPlane} /> Let’s make it useful.</em>
          </h2>
          <div className="new-postcard-scene">
            <div className="new-contact-fireflies" aria-hidden="true">
              {Array.from({ length: 20 }, (_, index) => (
                <span className="new-contact-firefly" key={index} />
              ))}
            </div>
            <div className="new-contact-fantasy-stars" aria-hidden="true">
              <span>✦</span><span>·</span><span>✧</span><span>·</span><span>✦</span>
            </div>
            <MagicFortuneGlass />
            <article className="new-postcard" aria-label="Contact postcard">
              <div className="new-postcard-topline">
                <span>SEASON'S GREETINGS</span>
                <span className="new-postcard-stamp" aria-label="Jellyfish mascot postage stamp">
                  <img src="/mascot-jellyfish.png" alt="" />
                </span>
              </div>
              <div className="new-postcard-body">
                <div className="new-postcard-message">
                  <p>FROM YANGON, MYANMAR</p>
                  <h3>Let’s build something <em>remarkable.</em></h3>
                  <span>Onsite in Yangon · Remote worldwide</span>
                </div>
                <address className="new-postcard-address">
                  <span>XIAO YUAN</span>
                  <a href="tel:+959899130317">+959 899 130 317</a>
                  <a href="mailto:xiaoyuandevlab@gmail.com">xiaoyuandevlab@gmail.com</a>
                  <strong>YANGON · MYANMAR</strong>
                </address>
              </div>
              <div className="new-contact-links">
                <a className="new-primary-button" href="mailto:xiaoyuandevlab@gmail.com?subject=New%20project%20enquiry">
                  Email <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </a>
                <a className="new-primary-button" href="https://wa.me/959899130317" target="_blank" rel="noreferrer">
                  <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp
                </a>
                <a className="new-primary-button" href="viber://chat?number=%2B959899130317">
                  <FontAwesomeIcon icon={faViber} /> Viber
                </a>
              </div>
              <div className="new-contact-icon-strip" aria-label="Games, mobile apps, books, and technology">
                <span title="Games"><FontAwesomeIcon icon={faGamepad} /><small>Games</small></span>
                <span title="Mobile apps"><FontAwesomeIcon icon={faMobileScreenButton} /><small>Mobile</small></span>
                <span title="Books"><FontAwesomeIcon icon={faBookOpen} /><small>Books</small></span>
                <span title="AI and technology"><FontAwesomeIcon icon={faMicrochip} /><small>AI</small></span>
                <span title="Web browser"><FontAwesomeIcon icon={faGlobe} /><small>Web</small></span>
              </div>
            </article>

            <div className="new-christmas-tree" aria-label="Decorated Christmas tree with a gift underneath" role="img">
              <span className="new-tree-star" aria-hidden="true">✦</span>
              <span className="new-tree-layer new-tree-layer-one" aria-hidden="true" />
              <span className="new-tree-layer new-tree-layer-two" aria-hidden="true" />
              <span className="new-tree-layer new-tree-layer-three" aria-hidden="true" />
              <span className="new-tree-trunk" aria-hidden="true" />
              <span className="new-tree-light new-tree-light-one" aria-hidden="true" />
              <span className="new-tree-light new-tree-light-two" aria-hidden="true" />
              <span className="new-tree-light new-tree-light-three" aria-hidden="true" />
              <span className="new-tree-gift" aria-hidden="true">
                <span />
              </span>
            </div>
            <div className="new-postcard-train" aria-label="Festive train" role="img">
              <span className="new-train-smoke new-train-smoke-one" aria-hidden="true" />
              <span className="new-train-smoke new-train-smoke-two" aria-hidden="true" />
              <span className="new-train-engine" aria-hidden="true">
                <i className="new-train-window" />
                <i className="new-train-cowcatcher" />
              </span>
              <span className="new-train-carriage" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span className="new-train-wheel new-train-wheel-one" aria-hidden="true" />
              <span className="new-train-wheel new-train-wheel-two" aria-hidden="true" />
              <span className="new-train-wheel new-train-wheel-three" aria-hidden="true" />
              <span className="new-train-track" aria-hidden="true" />
            </div>
            <div className="new-fantasy-lighthouse" aria-label="Fantasy lighthouse" role="img">
              <span className="new-lighthouse-beam" aria-hidden="true" />
              <span className="new-lighthouse-roof" aria-hidden="true" />
              <span className="new-lighthouse-lantern" aria-hidden="true">
                <i />
              </span>
              <span className="new-lighthouse-tower" aria-hidden="true">
                <i className="new-lighthouse-window-one" />
                <i className="new-lighthouse-window-two" />
              </span>
              <span className="new-lighthouse-rock" aria-hidden="true" />
            </div>
          </div>
        </section>
          </>
        )}
      </main>

      {easterEggActive && (
        <div className="new-easter-egg-banner" role="status">
          <FontAwesomeIcon icon={faDragon} />
          <strong>Secret quest unlocked</strong>
          <span>The crystal dragon has joined your journey.</span>
          <button type="button" onClick={() => setEasterEggActive(false)} aria-label="Close secret quest">×</button>
        </div>
      )}
      <aside className={`new-world-guide ${isCompanionOpen ? 'is-open' : ''}`} aria-label="Fantasy site guide">
        {isCompanionOpen && (
          <div className="new-world-guide-panel">
            <div className="new-world-guide-heading">
              <div>
                <span>{companionKind === 'dragon' ? 'Dragon guide' : 'Lighthouse guide'}</span>
                <strong>Where should we go?</strong>
              </div>
              <button type="button" onClick={() => setIsCompanionOpen(false)} aria-label="Close companion guide">×</button>
            </div>
            <nav aria-label="Companion quick links">
              <a href="/fortune-stick"><FontAwesomeIcon icon={faMagicWandSparkles} /> Fortune</a>
              <a href="/radio"><FontAwesomeIcon icon={faHeadphones} /> Radio</a>
              <a href="/anime-room"><FontAwesomeIcon icon={faDragon} /> Anime room</a>
              <a href="/tech-stack"><FontAwesomeIcon icon={faMicrochip} /> Spellbook</a>
            </nav>
            <div className="new-world-guide-actions">
              <button type="button" onClick={() => window.location.href = '/#contact'}>Contact guide</button>
              <button type="button" onClick={() => setCompanionKind((kind) => kind === 'dragon' ? 'lighthouse' : 'dragon')}>
                Switch to {companionKind === 'dragon' ? 'lighthouse' : 'dragon'}
              </button>
            </div>
          </div>
        )}
        <button
          type="button"
          className={`new-world-companion is-${companionKind}`}
          onClick={() => setIsCompanionOpen((open) => !open)}
          aria-expanded={isCompanionOpen}
          aria-label={isCompanionOpen ? 'Close fantasy guide' : `Open ${companionKind} fantasy guide`}
        >
          <img className="personal-assistant-avatar" src="/personal-assistant.png" alt="" />
        </button>
      </aside>
      <footer className="new-footer">
        <a href="/" className="new-wordmark" aria-label="Seint Seint Thu home">
          <span aria-hidden="true"><BrandMark /></span>
          <b>Seint Seint Thu</b>
        </a>
        <div className="new-footer-center">
          <p>AI, mobile, and thoughtful digital products.</p>
          <nav className="new-footer-links" aria-label="Creative links">
            <a href="https://github.com/xypik" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faGithub} aria-hidden="true" /> Creative code playground ↗</a>
            <a href="https://motephoe.com/live/seintseintthu" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faGift} aria-hidden="true" /> Support my creativity ↗</a>
          </nav>
        </div>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
    //   <header className="topbar wrap">
    //     <a href={isFunPage || isNotesPage || isAboutPage || isWorkPage || isBlogPage ? '/' : '#home'} className="wordmark" aria-label="Seint Seint Thu home">
    //       Seint Seint Thu
    //     </a>

    //     <button
    //       type="button"
    //       className="menu-toggle"
    //       aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
    //       aria-expanded={isMenuOpen}
    //       onClick={() => setIsMenuOpen((open) => !open)}
    //     >
    //       <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
    //     </button>

    //     <nav
    //       className={isMenuOpen ? 'is-open' : ''}
    //       aria-label="Main navigation"
    //       onClick={(event) => {
    //         if (event.target.closest('a')) {
    //           setIsMenuOpen(false);
    //           setOpenDropdown(null);
    //         }
    //       }}
    //     >
    //       <a href={isFunPage || isNotesPage || isAboutPage || isWorkPage || isBlogPage ? '/' : '#home'} className={`nav-link ${!isFunPage && !isNotesPage && !isAboutPage && !isWorkPage && !isBlogPage && activeSection === 'home' ? 'is-active' : ''}`}>{text('Home', 'ပင်မစာမျက်နှာ')}</a>
    //       <div className={`nav-dropdown ${openDropdown === 'about' ? 'is-open' : ''}`}>
    //         <button
    //           type="button"
    //           className={`nav-group-trigger ${isAboutPage ? 'is-active' : ''}`}
    //           aria-haspopup="true"
    //           aria-expanded={openDropdown === 'about'}
    //           onClick={() => setOpenDropdown((open) => (open === 'about' ? null : 'about'))}
    //         >
    //           {text('About', 'အကြောင်း')} <span aria-hidden="true">⌄</span>
    //         </button>
    //         <div className="nav-dropdown-menu">
    //           <a href="/#about">{text('About overview', 'အကြောင်းအရာ အနှစ်ချုပ်')}</a>
    //           <a href="/#about" className={activeSection === 'about' ? 'is-active' : ''}>{text('Profile', 'ကိုယ်ရေးအကျဉ်း')}</a>
    //           <a href="/#experience" className={activeSection === 'experience' ? 'is-active' : ''}>{text('Experience', 'အတွေ့အကြုံ')}</a>
    //           <a href="/#achievements" className={activeSection === 'achievements' ? 'is-active' : ''}>{text('Achievements', 'အောင်မြင်မှုများ')}</a>
    //           <a href="/#referees" className={activeSection === 'referees' ? 'is-active' : ''}>{text('Referees', 'ရည်ညွှန်းသူများ')}</a>
    //           <a href="/#languages" className={activeSection === 'languages' ? 'is-active' : ''}>{text('Languages', 'ဘာသာစကားများ')}</a>
    //           <a href="/notes#reading" className={activeSection === 'reading' ? 'is-active' : ''}>{text('Reading', 'စာဖတ်ခြင်း')}</a>
    //           <a href="/notes#quotes" className={activeSection === 'quotes' ? 'is-active' : ''}>{text('Quotes', 'အတွေးများ')}</a>
    //         </div>
    //       </div>
    //       <div className={`nav-dropdown ${openDropdown === 'work' ? 'is-open' : ''}`}>
    //         <button
    //           type="button"
    //           className={`nav-group-trigger ${isWorkPage || isBlogPage ? 'is-active' : ''}`}
    //           aria-haspopup="true"
    //           aria-expanded={openDropdown === 'work'}
    //           onClick={() => setOpenDropdown((open) => (open === 'work' ? null : 'work'))}
    //         >
    //           {text('Work', 'လုပ်ငန်းများ')} <span aria-hidden="true">⌄</span>
    //         </button>
    //         <div className="nav-dropdown-menu">
    //           <a href="/work#services" className={activeSection === 'services' ? 'is-active' : ''}>{text('Services', 'ဝန်ဆောင်မှုများ')}</a>
    //           <a href="/work#work" className={activeSection === 'work' ? 'is-active' : ''}>{text('Projects', 'ပရောဂျက်များ')}</a>
    //         </div>
    //       </div>
    //       <a href="/notes" className={`nav-link ${isNotesPage ? 'is-active' : ''}`}>{text('Notes', 'မှတ်စုများ')}</a>
    //       <a href="https://seintseintthu-cv.web.app" className="nav-link" target="_blank" rel="noreferrer">{text('View CV', 'CV ကြည့်ရန်')}</a>
    //       <div className={`nav-dropdown ${openDropdown === 'fun' ? 'is-open' : ''}`}>
    //         <button
    //           type="button"
    //           className="nav-group-trigger"
    //           aria-haspopup="true"
    //           aria-expanded={openDropdown === 'fun'}
    //           onClick={() => setOpenDropdown((open) => (open === 'fun' ? null : 'fun'))}
    //         >
    //           {text('Fun', 'ပျော်စရာ')} <span aria-hidden="true">⌄</span>
    //         </button>
    //         <div className="nav-dropdown-menu">
    //           <a href="/fun#magic-box" className={activeSection === 'magic-box' ? 'is-active' : ''}>{text('Magic box', 'မှော်သေတ္တာ')}</a>
    //           <a href="/fun#playlist" className={activeSection === 'playlist' ? 'is-active' : ''}>{text('Playlist', 'သီချင်းစာရင်း')}</a>
    //           <a href="/fun#final-fantasy" className={activeSection === 'final-fantasy' ? 'is-active' : ''}>{text('Final Fantasy', 'Final Fantasy')}</a>
    //         </div>
    //       </div>
    //       <span className="nav-time" aria-live="polite" title="Yangon time">
    //         {yangonTime || '—'} MMT
    //       </span>
    //       <button
    //         type="button"
    //         className="language-toggle"
    //         onClick={() => setLanguage((current) => (current === 'en' ? 'my' : 'en'))}
    //         aria-label={language === 'en' ? 'မြန်မာဘာသာသို့ ပြောင်းရန်' : 'Switch to English'}
    //       >
    //         {language === 'en' ? 'မြန်မာ' : 'English'}
    //       </button>
    //       <button
    //         type="button"
    //         className="theme-toggle"
    //         aria-label="Toggle dark mode"
    //         onClick={() => setIsDark((prev) => !prev)}
    //       >
    //         <FontAwesomeIcon icon={isDark ? faSun : faMoon} />
    //         {isDark ? text('Light', 'အလင်း') : text('Dark', 'အမှောင်')}
    //       </button>
    //       <a href="#contact" className="nav-contact">
    //         {text('Say hello', 'နှုတ်ဆက်ရန်')}
    //         <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
    //       </a>
    //     </nav>
    //   </header>

      // {renderHome()}
    // </div>
  // );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

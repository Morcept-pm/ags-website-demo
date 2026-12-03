/* AGS demo — archive data.
   Titles, categories and descriptions are placeholders for layout review only.
   Replace with confirmed AGS projects before launch. Images: Unsplash (demo use). */

window.AGS_IMG = function (id, w) {
  return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 1600) + '&q=80';
};

window.AGS_CATEGORIES = ['Lifestyle', 'Athletic', 'Boots', 'Leather'];

window.AGS_WORKS = [
  { id: 'contrast-court-low',      title: 'Contrast Court Low',      cat: 'Lifestyle', img: '1780824946973-ab4e10ec90f6', pos: 'center 60%' },
  { id: 'chelsea-boot-study',      title: 'Chelsea Boot Study',      cat: 'Boots',     img: '1777987601423-f350ac29b3e9', pos: 'center 55%' },
  { id: 'platform-leather-sneaker',title: 'Platform Leather Sneaker',cat: 'Leather',   img: '1793993519699-9777083bf268', pos: 'center' },
  { id: 'training-runner-sample',  title: 'Training Runner Sample',  cat: 'Athletic',  img: '1560769629-975ec94e6a86',     pos: 'center 35%' },
  { id: 'split-panel-runner',      title: 'Split-Panel Runner',      cat: 'Athletic',  img: '1664551585759-8a6259161936', pos: 'center' },
  { id: 'heritage-lace-up',        title: 'Heritage Lace-Up Boot',   cat: 'Boots',     img: '1608256246200-53e635b5b65f', pos: 'center 60%' },
  { id: 'clean-heel-court',        title: 'Clean Heel Court',        cat: 'Lifestyle', img: '1780824946649-839079583955', pos: 'center 60%' },
  { id: 'trail-boot-concept',      title: 'Trail Boot Concept',      cat: 'Boots',     img: '1760817074821-329c6a9e78d9', pos: 'center 60%' },
  { id: 'derby-tan-leather',       title: 'Derby in Tan Leather',    cat: 'Leather',   img: '1550998358-08b4f83dc345',     pos: 'center' },
  { id: 'two-tone-everyday',       title: 'Two-Tone Everyday',       cat: 'Lifestyle', img: '1603808033192-082d6919d3e1', pos: 'center 55%' },
  { id: 'zip-ankle-boot',          title: 'Zip Ankle Boot',          cat: 'Leather',   img: '1605732440685-d0654d81aa30', pos: 'center 65%' },
  { id: 'strap-knit-slip-on',      title: 'Strap Knit Slip-On',      cat: 'Athletic',  img: '1669634704992-ea28b589bc0b', pos: 'center' }
];

/* Process imagery used on project detail pages (rotated per project). */
window.AGS_PROCESS = {
  portrait: [
    { img: '1477517787936-70ba786643fd', cap: 'Shaping — form and last study' },
    { img: '1784887882035-bc40d7eb6618', cap: 'Outsole — tread and colour review' },
    { img: '1539019490370-155ea559d513', cap: 'Cutting — upper components' }
  ],
  landscape: [
    { img: '1653307633753-c75da59ce9e9', cap: 'Sampling — pattern and fit check' },
    { img: '1563433337461-5b65f0834f3a', cap: 'Material — leather selection' },
    { img: '1548801133-da353ebb1d97',    cap: 'Bottom unit — sole construction' },
    { img: '1723549645196-ee1e1ad1c239', cap: 'Development — sample pair' }
  ],
  wide: [
    { img: '1768550005921-8782adcb798c', cap: 'Workshop — development bench' },
    { img: '1795963252449-478388497673', cap: 'Detail — outsole tread' }
  ]
};

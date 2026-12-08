
const MAKS_ZGLOSZEN = 1000;
let numerKolejny = 1;


function zrobNoweId() {
  numerKolejny = numerKolejny + 1;
  return 'zgl-' + Date.now() + '-' + numerKolejny;
}

function wczytajStartoweZgloszenia() {
  return [
    { id: 'id-1', tytul: 'Awaria drukarki', priorytet: 'high', status: 'new' },
    { id: 'id-2', tytul: 'Awaria drukarki', priorytet: 'low', status: 'in-progress' }
  ];
}

function dodajZgloszenie(lista, tytul, priorytet) {
  if (lista.length >= MAKS_ZGLOSZEN) {
    return { ok: false, blad: 'Osiągnięto limit 1000 zgłoszeń.', lista: lista };
  }

  const przycietyTytul = String(tytul).trim();


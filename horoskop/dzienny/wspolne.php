<?php
// Horoskop dzienny: wspólne funkcje stron. Dane na każdy dzień są policzone wcześniej (zbuduj.mjs → dane/RRRR-MM.json),
// więc serwer tylko wybiera dzisiejszy dzień i składa stronę. Nic nie jest zapisywane, nie ma bazy danych ani formularzy.
// Zgodne z PHP 7.0+.
date_default_timezone_set('Europe/Warsaw');
define('HD_V', '1');
define('HD_SITE', 'https://platform.expert/horoskop/dzienny/');

function hd_e($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }

function hd_slownik() {
  static $s = null;
  if ($s === null) $s = json_decode(file_get_contents(__DIR__ . '/slownik.json'), true);
  return $s;
}

function hd_dzien($iso) {
  static $cache = array();
  $m = substr($iso, 0, 7);
  if (!array_key_exists($m, $cache)) {
    $f = __DIR__ . '/dane/' . $m . '.json';
    $cache[$m] = is_file($f) ? json_decode(file_get_contents($f), true) : null;
  }
  return ($cache[$m] && isset($cache[$m][$iso])) ? $cache[$m][$iso] : null;
}

// wybór dnia: dziś albo ?d=jutro / wczoraj / RRRR-MM-DD
function hd_wybierz_dzien() {
  $dzis = new DateTime('today');
  $d = clone $dzis; $param = isset($_GET['d']) ? (string)$_GET['d'] : '';
  if ($param === 'jutro') $d->modify('+1 day');
  elseif ($param === 'wczoraj') $d->modify('-1 day');
  elseif (preg_match('/^\d{4}-\d{2}-\d{2}$/', $param)) {
    $x = DateTime::createFromFormat('!Y-m-d', $param);
    if ($x && $x->format('Y-m-d') === $param) $d = $x;
  }
  $roznica = (int)round(($d->getTimestamp() - $dzis->getTimestamp()) / 86400);
  return array('iso' => $d->format('Y-m-d'), 'dt' => $d, 'roznica' => $roznica, 'param' => $param !== '', 'dzis' => $dzis);
}

function hd_przesun($dt, $n) { $x = clone $dt; $x->modify(($n >= 0 ? '+' : '') . $n . ' day'); return $x->format('Y-m-d'); }

function hd_gwiazdki($n, $klasa = '') {
  $n = max(1, min(5, (int)$n)); $h = '';
  for ($i = 1; $i <= 5; $i++) $h .= $i <= $n ? '<i>★</i>' : '<i class="x">★</i>';
  return '<span class="gw' . ($klasa ? ' ' . $klasa : '') . '" role="img" aria-label="' . $n . ' z 5">' . $h . '</span>';
}

$HD_SYM = array('♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓');
$HD_ZAKR = array('21.03–19.04', '20.04–20.05', '21.05–20.06', '21.06–22.07', '23.07–22.08', '23.08–22.09', '23.09–22.10', '23.10–21.11', '22.11–21.12', '22.12–19.01', '20.01–18.02', '19.02–20.03');
function hd_zn($i) { global $HD_SYM; return '<span class="zn" aria-hidden="true">' . $HD_SYM[$i] . '&#xFE0E;</span>'; }

function hd_ksiezyc_svg($p, $faza) {
  $k = max(0, min(100, (int)$p)) / 100; $r = 15; $c = 17; $rx = round(abs(1 - 2 * $k) * $r, 2);
  $rosnie = $faza <= 4 && $faza != 0;
  $s1 = $rosnie ? 1 : 0;
  $s2 = $rosnie ? ($k > 0.5 ? 1 : 0) : ($k > 0.5 ? 0 : 1);
  $sciezka = $k < 0.02 ? '' : ($k > 0.98 ? '<circle cx="17" cy="17" r="15" fill="#f2e4c4"/>' : '<path d="M' . $c . ' ' . ($c - $r) . ' A' . $r . ' ' . $r . ' 0 0 ' . $s1 . ' ' . $c . ' ' . ($c + $r) . ' A' . $rx . ' ' . $r . ' 0 0 ' . $s2 . ' ' . $c . ' ' . ($c - $r) . 'Z" fill="#f2e4c4"/>');
  return '<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="#3a1220" stroke="#5c2434"/>' . $sciezka . '</svg>';
}

$HD_IC = array(
  '<svg class="ic" viewBox="0 0 24 24" fill="#ff7a5c" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.3 5 6.6 5c2 0 3.4 1.1 4.4 2.6l1 1.4 1-1.4C14 6.1 15.4 5 17.4 5c3.3 0 5.6 3.3 4.1 6.8C19.5 16.4 12 21 12 21Z"/></svg>',
  '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#e2bf6e" stroke-width="2" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
  '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#e2bf6e" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.8 0-3 .9-3 2s1 1.7 3 2 3 .9 3 2-1.2 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2m0 8v2"/></svg>',
  '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="#9fd39a" stroke-width="2" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
);
$HD_KAT = array('Miłość', 'Praca', 'Pieniądze', 'Zdrowie i energia');

// ---------- szkielet strony ----------
function hd_naglowek($o) {
  // $o: tytul, opis, kanon, r (ścieżka do /horoskop/), noindex, ld (tablica), on
  $r = $o['r']; $css = file_get_contents(__DIR__ . '/styl.css');
  header('Content-Type: text/html; charset=utf-8');
  header('Cache-Control: public, max-age=900');
  echo '<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>' . hd_e($o['tytul']) . '</title>
<meta name="description" content="' . hd_e($o['opis']) . '">
<link rel="canonical" href="' . hd_e($o['kanon']) . '">
' . (!empty($o['noindex']) ? '<meta name="robots" content="noindex,follow">
' : '') . '<meta property="og:type" content="article">
<meta property="og:title" content="' . hd_e($o['tytul']) . '">
<meta property="og:description" content="' . hd_e($o['opis']) . '">
<meta property="og:url" content="' . hd_e($o['kanon']) . '">
<meta property="og:locale" content="pl_PL">
<meta name="theme-color" content="#200810">
<link rel="icon" href="' . $r . 'ikona.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap" rel="stylesheet">
<style>' . $css . '</style>
';
  foreach ($o['ld'] as $x) echo '<script type="application/ld+json">' . str_replace('<', '<', json_encode($x, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)) . '</script>' . "\n";
  echo '</head>
<body>
<header><div class="hd"><a class="logo" href="' . $r . '"><svg viewBox="0 0 40 40" fill="none" stroke="#e2bf6e" stroke-width="2"><circle cx="20" cy="20" r="16"/><path d="M26 8a13 13 0 1 0 0 24a10 10 0 1 1 0-24Z" fill="#e2bf6e"/><path d="M12 13l1 2 2 .5-2 .7-1 2-.7-2-2-.7 2-.5Z" fill="#e2bf6e" stroke="none"/></svg><span>Horoskop</span></a>
<nav aria-label="Główne"><a href="' . $r . 'dzienny/" class="on">Na dziś</a><a href="' . $r . '#znaki">Rok 2027</a><a href="' . $r . '#chinski">Chiński</a><a href="' . $r . '../wrozka/">Wróżka</a><a href="' . $r . '../sennik/">Sennik</a><a href="' . $r . '../ksiezyc/">Księżyc</a><a href="' . $r . '../zgodnosc/">Zgodność</a><a href="' . $r . '../taknie/">Tak czy nie</a><a href="' . $r . '../wrozby/">Wróżby</a></nav></div></header>
<main>
';
}

function hd_stopka($r) {
  echo '</main>
<footer><p>Horoskop dzienny liczony z rzeczywistych pozycji Księżyca i planet na każdy dzień (biblioteka Astronomy Engine), metodą domów słonecznych. Wszystkie opisy są autorskie. Horoskop służy refleksji i rozrywce, nie zastępuje porady lekarza, prawnika ani doradcy finansowego.</p>
<p><a href="' . $r . 'dzienny/">Horoskop dzienny</a> · <a href="' . $r . '">Horoskop 2027</a> · <a href="' . $r . '../wrozka/">Wróżka: tarot, runy, horoskop urodzeniowy</a> · <a href="' . $r . '../sennik/">Sennik</a> · <a href="' . $r . '../ksiezyc/">Kalendarz księżycowy</a> · <a href="' . $r . '../liczby/">Godziny lustrzane</a> · <a href="' . $r . '../imiona/">Imiennik</a> · <a href="' . $r . '../zgodnosc/">Zgodność w parze</a> · <a href="' . $r . '../taknie/">Tak czy nie</a> · <a href="' . $r . '../wrozby/">Wróżby na andrzejki i sylwestra</a></p></footer>
<script src="' . $r . 'dzienny/app.js?v=' . HD_V . '" defer></script>
</body>
</html>
';
}

function hd_brak($r, $kanon) {
  http_response_code(404);
  hd_naglowek(array('tytul' => 'Horoskop dzienny', 'opis' => 'Horoskop dzienny dla 12 znaków zodiaku.', 'kanon' => $kanon, 'r' => $r, 'noindex' => true, 'ld' => array()));
  echo '<h1>Horoskop dzienny</h1><p class="lead">Na ten dzień horoskop nie jest jeszcze dostępny.</p><p><a class="btn" href="' . $r . 'dzienny/">Wróć do dzisiejszego horoskopu</a></p>';
  hd_stopka($r);
}

function hd_przelacznik($w, $baza) {
  $opc = array(array(-1, 'wczoraj', 'Wczoraj'), array(0, '', 'Dziś'), array(1, 'jutro', 'Jutro'));
  $h = '<div class="dni" role="navigation" aria-label="Wybierz dzień">';
  foreach ($opc as $o) {
    $href = $baza . ($o[1] ? '?d=' . $o[1] : '');
    $h .= $w['roznica'] === $o[0] ? '<span class="on" aria-current="page">' . $o[2] . '</span>' : '<a href="' . $href . '" rel="nofollow">' . $o[2] . '</a>';
  }
  return $h . '</div>';
}

function hd_kiedy($w) {
  if ($w['roznica'] === 0) return 'dziś';
  if ($w['roznica'] === 1) return 'jutro';
  if ($w['roznica'] === -1) return 'wczoraj';
  return '';
}

// ---------- strona znaku ----------
function hd_strona_znaku($s) {
  global $HD_IC, $HD_KAT, $HD_ZAKR;
  $S = hd_slownik(); $Z = $S['ZNAKI']; $zn = $Z[$s];
  $r = '../../'; $baza = './';
  $kanon = HD_SITE . $zn['id'] . '/';
  $w = hd_wybierz_dzien(); $D = hd_dzien($w['iso']);
  if (!$D) { hd_brak($r, $kanon); return; }
  $x = $D['z'][$s];
  $kiedy = hd_kiedy($w);
  $tyt = 'Horoskop dzienny ' . $zn['n'] . ' – horoskop na ' . ($kiedy === 'jutro' ? 'jutro' : 'dziś') . ', ' . $D['dt'];
  if ($kiedy !== 'dziś' && $kiedy !== 'jutro') $tyt = 'Horoskop ' . $zn['n'] . ' na ' . $D['dt'];
  $opis = $zn['n'] . ', ' . $D['wd'] . ' ' . $D['dt'] . ': ' . $x['h'] . '. Miłość, praca, pieniądze i zdrowie, rada dnia, szczęśliwe liczby i najlepsza pora dnia. Horoskop liczony z prawdziwego ruchu Księżyca i planet.';
  $ld = array(array('@context' => 'https://schema.org', '@type' => 'Article', 'headline' => 'Horoskop dzienny ' . $zn['n'] . ': ' . $x['h'], 'datePublished' => $w['iso'], 'dateModified' => $w['iso'], 'inLanguage' => 'pl', 'mainEntityOfPage' => $kanon, 'author' => array('@type' => 'Organization', 'name' => 'platform.expert'), 'publisher' => array('@type' => 'Organization', 'name' => 'platform.expert')),
    array('@context' => 'https://schema.org', '@type' => 'BreadcrumbList', 'itemListElement' => array(array('@type' => 'ListItem', 'position' => 1, 'name' => 'Horoskop', 'item' => 'https://platform.expert/horoskop/'), array('@type' => 'ListItem', 'position' => 2, 'name' => 'Horoskop dzienny', 'item' => HD_SITE), array('@type' => 'ListItem', 'position' => 3, 'name' => $zn['n'], 'item' => $kanon))));
  hd_naglowek(array('tytul' => $tyt, 'opis' => $opis, 'kanon' => $kanon, 'r' => $r, 'noindex' => $w['param'], 'ld' => $ld));

  echo '<p class="crumbs"><a href="' . $r . '">Horoskop</a> › <a href="../">Horoskop dzienny</a> › ' . hd_e($zn['n']) . '</p>';
  echo '<h1>Horoskop dzienny: ' . hd_e($zn['n']) . '</h1>';
  echo hd_przelacznik($w, $baza);
  echo '<section class="dzis" aria-label="Najważniejsze">';
  echo '<div><p class="data">' . hd_e($D['wd'] . ', ' . $D['dt']) . '</p>';
  echo '<p class="hl">' . hd_e($x['h']) . '</p>';
  echo '<div class="ogol">' . hd_gwiazdki($x['o'], 'd') . '<span>ocena dnia dla znaku ' . hd_e($zn['gen']) . '</span></div>';
  echo '<p class="skrot">' . hd_e($x['s']) . '</p>';
  echo '<button class="moj" type="button" data-znak="' . hd_e($zn['id']) . '" aria-pressed="false">☆ To mój znak</button></div>';
  echo '<div class="badge">' . hd_zn($s) . '</div>';
  echo '</section>';

  echo '<div class="k4">';
  foreach ($x['t'] as $i => $t) echo '<section class="card"><h2>' . $HD_IC[$i] . hd_e($HD_KAT[$i]) . hd_gwiazdki($x['r'][$i]) . '</h2><p>' . hd_e($t) . '</p></section>';
  echo '</div>';

  echo '<div class="radad"><svg viewBox="0 0 40 40" fill="none" stroke="#e2bf6e" stroke-width="2" aria-hidden="true"><path d="M20 4l4 10 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1Z" fill="#e2bf6e33"/></svg><p><b>RADA DNIA</b>' . hd_e($x['rada']) . '</p></div>';

  // na dziś
  $p = $x['para']; $a = min($s, $p); $b = max($s, $p);
  echo '<h2>Na ' . ($kiedy ? hd_e($kiedy) : 'ten dzień') . ' w skrócie</h2><ul class="nd">';
  echo '<li><small>Szczęśliwe liczby</small><b>' . (int)$x['l'][0] . ' i ' . (int)$x['l'][1] . '</b></li>';
  echo '<li><small>Kolor dnia</small><b>' . hd_e($x['kol']) . '</b></li>';
  echo '<li><small>Najlepsza pora</small><b>' . hd_e($x['pora'] ? $x['pora'] : 'bez wyraźnych szczytów, działaj w swoim rytmie') . '</b></li>';
  if ($x['uw']) echo '<li><small>Uważaj</small><b>' . hd_e($x['uw']) . '</b></li>';
  echo '<li><small>Najlepiej dogadasz się z</small><b><a href="' . $r . '../zgodnosc/' . $Z[$a]['id'] . '-' . $Z[$b]['id'] . '.html">' . hd_zn($p) . ' ' . hd_e($Z[$p]['inst']) . '</a></b></li>';
  $k = $D['k'];
  echo '<li><small>Księżyc</small><b><a href="' . $r . '../ksiezyc/">' . hd_e($k['fn']) . ', ' . (int)$k['p'] . '%, w znaku ' . hd_e($Z[$k['z']]['gen']) . '</a></b></li>';
  echo '</ul>';

  // najbliższe dni
  echo '<h2>Najbliższe dni dla znaku ' . hd_e($zn['gen']) . '</h2><div class="tyd">';
  $start = $w['roznica'] >= 0 && $w['roznica'] <= 1 ? $w['dzis'] : $w['dt'];
  for ($i = 0; $i < 7; $i++) {
    $iso = hd_przesun($start, $i); $Dn = hd_dzien($iso); if (!$Dn) break;
    $dd = new DateTime($iso); $rz = (int)round(($dd->getTimestamp() - $w['dzis']->getTimestamp()) / 86400);
    $href = $rz === 0 ? $baza : ($rz === 1 ? '?d=jutro' : '?d=' . $iso);
    $lab = $rz === 0 ? 'dziś' : ($rz === 1 ? 'jutro' : $Dn['wd'] . ' ' . $dd->format('j.m'));
    echo '<a href="' . $href . '" rel="nofollow"' . ($iso === $w['iso'] ? ' class="on" aria-current="page"' : '') . '><small>' . hd_e($lab) . '</small>' . hd_gwiazdki($Dn['z'][$s]['o']) . '<span>' . hd_e($Dn['z'][$s]['h']) . '</span></a>';
  }
  echo '</div>';

  // niebo
  echo '<h2>Na niebie ' . ($kiedy ? hd_e($kiedy) : 'tego dnia') . '</h2>';
  if (count($D['n'])) {
    echo '<ul class="nieb">';
    foreach ($D['n'] as $i => $t) echo '<li>' . hd_e($t) . ($x['u'][$i] ? '<em>' . hd_e($x['u'][$i]) . '</em>' : '') . '</li>';
    echo '</ul>';
  } else echo '<p>Planety nie tworzą dziś ważnych układów między sobą, więc nastrój dnia nadaje głównie Księżyc w znaku ' . hd_e($Z[$k['z']]['gen']) . '.</p>';

  // tło
  $TL = array('v' => array('Wenus', 'WENUS'), 'm' => array('Mars', 'MARS'), 'j' => array('Jowisz', 'JOWISZ'), 'r' => array('Merkury wsteczny', 'MERKURY_RX'));
  echo '<h2>Tło najbliższych tygodni</h2><ul class="tlo">';
  foreach ($x['tlo'] as $t) {
    $n = $TL[$t[0]]; $txt = $S[$n[1]][$t[1]];
    $lab = $t[0] === 'j' ? 'Jowisz' : ($t[0] === 'r' ? 'Merkury wsteczny w twoim ' . (int)$t[1] . '. domie' : $n[0] . ' w twoim ' . (int)$t[1] . '. domie');
    echo '<li><b>' . $lab . ($t[2] ? ' (do ' . hd_e($t[2]) . ')' : '') . ':</b> ' . hd_e($txt) . (substr($txt, -1) === '.' ? '' : '.') . '</li>';
  }
  echo '</ul>';

  echo '<div class="cta"><p><b>Chcesz odpowiedzi tylko dla siebie?</b> Horoskop dla znaku to ogólny obraz. We Wróżce policzysz „Mój dzień” z własnej daty i godziny urodzenia albo zadasz pytanie kartom.</p><div class="akc"><a class="btn" href="' . $r . '../wrozka/#horoskop">Mój dzień we Wróżce</a><a class="btn o" href="' . $r . '../wrozka/#tarot">Karta dnia</a><a class="btn o" href="' . $r . '../taknie/">Tak czy nie</a></div></div>';

  echo '<h2>Horoskop na dziś dla innych znaków</h2><div class="grid12">';
  $Dd = hd_dzien($w['dzis']->format('Y-m-d'));
  foreach ($Z as $i => $z) {
    echo '<a class="zc' . ($i === $s ? ' on' : '') . '" href="../' . $z['id'] . '/">' . hd_zn($i) . '<b>' . hd_e($z['n']) . '</b><span>' . ($Dd ? hd_gwiazdki($Dd['z'][$i]['o']) . ' ' . hd_e($Dd['z'][$i]['h']) : $HD_ZAKR[$i]) . '</span></a>';
  }
  echo '</div>';
  echo '<p class="small mut" style="margin-top:14px">Cały rok: <a href="' . $r . '2027/' . $zn['id'] . '.html">horoskop roczny 2027 dla znaku ' . hd_e($zn['gen']) . '</a> · <a href="' . $r . '../zgodnosc/' . $zn['id'] . '.html">' . hd_e($zn['n']) . ' w miłości i zgodność</a></p>';
  hd_jak();
  hd_stopka($r);
}

function hd_jak() {
  echo '<details class="jak"><summary>Jak powstaje ten horoskop?</summary><p>Każdego dnia sprawdzamy, gdzie naprawdę są Księżyc i planety (z dokładnością do minut, w czasie polskim). Księżyc zmienia znak co dwa, trzy dni i to on najmocniej nadaje ton dniu, dlatego liczymy, przez który dom twojego znaku przechodzi (metoda domów słonecznych, gdy nie znamy godziny urodzenia). Do tego dochodzą aspekty Księżyca z planetami w ciągu dnia, faza Księżyca, dokładne układy planet, ich wejścia w nowe znaki i ruch wsteczny. Z tych danych powstają oceny w gwiazdkach i opisy. Horoskop odświeża się sam o północy.</p><p>Dokładniejszy obraz daje horoskop liczony z twojej daty, godziny i miejsca urodzenia: znajdziesz go we Wróżce jako „Mój dzień”.</p></details>';
}

// ---------- strona główna działu ----------
function hd_strona_glowna() {
  global $HD_ZAKR, $HD_KAT;
  $S = hd_slownik(); $Z = $S['ZNAKI'];
  $r = '../'; $baza = './'; $kanon = HD_SITE;
  $w = hd_wybierz_dzien(); $D = hd_dzien($w['iso']);
  if (!$D) { hd_brak($r, $kanon); return; }
  $kiedy = hd_kiedy($w);
  $tyt = $kiedy === 'jutro' ? 'Horoskop na jutro, ' . $D['dt'] . ' – wszystkie znaki zodiaku' : 'Horoskop dzienny na dziś, ' . $D['dt'] . ' – wszystkie znaki zodiaku';
  $opis = 'Horoskop dzienny na ' . $D['wd'] . ' ' . $D['dt'] . ' dla 12 znaków: miłość, praca, pieniądze, zdrowie i rada dnia. Liczony codziennie z prawdziwego ruchu Księżyca i planet.';
  $ld = array(array('@context' => 'https://schema.org', '@type' => 'WebPage', 'name' => $tyt, 'datePublished' => $w['iso'], 'inLanguage' => 'pl', 'url' => $kanon));
  hd_naglowek(array('tytul' => $tyt, 'opis' => $opis, 'kanon' => $kanon, 'r' => $r, 'noindex' => $w['param'], 'ld' => $ld));
  $k = $D['k'];
  echo '<p class="crumbs"><a href="' . $r . '">Horoskop</a> › Horoskop dzienny</p>';
  echo '<h1>Horoskop dzienny</h1>';
  echo hd_przelacznik($w, $baza);
  echo '<p class="ks">' . hd_ksiezyc_svg($k['p'], $k['f']) . '<span><b class="dd" style="color:var(--parch)">' . hd_e($D['wd'] . ', ' . $D['dt']) . '</b><br>Księżyc w znaku ' . hd_e($Z[$k['z']]['gen']) . ', ' . hd_e($k['fn']) . ' (' . (int)$k['p'] . '% tarczy)' . ($k['ing'] ? ', o ' . hd_e($k['ing']['t']) . ' przechodzi do znaku ' . hd_e($Z[$k['ing']['z']]['gen']) : '') . '.</span></p>';
  echo '<div id="twoj"></div>';
  echo '<form class="znajdz" id="znajdz" action="#" onsubmit="return false"><label for="zd">Nie znasz swojego znaku? Data urodzenia:</label><select id="zd" aria-label="Dzień"><option value="">dzień</option>';
  for ($i = 1; $i <= 31; $i++) echo '<option>' . $i . '</option>';
  echo '</select><select id="zm" aria-label="Miesiąc"><option value="">miesiąc</option>';
  foreach (array('stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia') as $i => $m) echo '<option value="' . ($i + 1) . '">' . $m . '</option>';
  echo '</select></form>';
  echo '<div class="zd" id="znaki">';
  foreach ($Z as $i => $z) {
    $x = $D['z'][$i];
    $best = 0; foreach ($x['r'] as $j => $v) if ($v > $x['r'][$best]) $best = $j;
    $zt = preg_split('/(?<=[.!?])\s/u', $x['t'][$best]);
    echo '<a class="zk" id="z-' . $z['id'] . '" data-znak="' . $z['id'] . '" href="' . $z['id'] . '/' . ($kiedy === 'jutro' ? '?d=jutro' : '') . '"><span class="top">' . hd_zn($i) . '<span><b>' . hd_e($z['n']) . '</b><small>' . $HD_ZAKR[$i] . '</small></span>' . hd_gwiazdki($x['o']) . '</span>';
    echo '<span class="hl">' . hd_e($x['h']) . '</span><p>' . hd_e($x['og'] . ' ' . $zt[0]) . '</p>';
    echo '<span class="m4">';
    foreach ($HD_KAT as $j => $n) echo '<span>' . hd_e($j === 3 ? 'Zdrowie' : $n) . ' ' . hd_gwiazdki($x['r'][$j]) . '</span>';
    echo '</span><span class="dal">Cały horoskop ' . hd_e($z['gen']) . ' →</span></a>';
  }
  echo '</div>';
  if (count($D['n'])) {
    echo '<h2>Na niebie ' . ($kiedy ? hd_e($kiedy) : 'tego dnia') . '</h2><ul class="nieb">';
    foreach ($D['n'] as $t) echo '<li>' . hd_e($t) . '</li>';
    echo '</ul>';
  }
  echo '<div class="cta"><p><b>Horoskop na cały rok?</b> Zobacz prognozę na 2027 rok z ocenami miesięcy, horoskop chiński i kalendarz zaćmień.</p><div class="akc"><a class="btn" href="' . $r . '">Horoskop 2027</a><a class="btn o" href="' . $r . '../wrozka/#horoskop">Mój dzień z daty urodzenia</a></div></div>';
  hd_jak();
  hd_stopka($r);
}

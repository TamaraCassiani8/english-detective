"use strict";
/* Shared helpers for the topic files. Loaded first. */

// Every topic file adds one entry here. Order of loading = order in the app.
const TOPICS = [];

// P(text, role, why, isGap, group). Parts that share a group number are the same difference.
// A part with no group means: no difference.
const P = (t, r, w, gap, g) => ({t, r, w, gap:!!gap, g});

const SUBJ_DROP_IT = "In italiano il soggetto si può togliere: il verbo dice già chi è.";
const SUBJ_DROP_ES = "Anche in spagnolo il soggetto si può togliere: il verbo dice già chi è.";
const subjEn = (en, it) => "In inglese il soggetto non si toglie mai: serve '" + en + "' (" + it + ").";
const artIt = ph => "In italiano di solito c'è l'articolo davanti al possessivo: '" + ph + "'.";
const artEs = (ph, it) => "In spagnolo, come in inglese, non c'è l'articolo davanti al possessivo: '" + ph + "' (" + it + ").";
const artEn = (ph, it) => "In inglese non si mette 'the' (il, la) davanti a 'my', 'your', 'his', 'her'...: '" + ph + "' (" + it + ").";
const possIt = w => "'" + w + "' vale per lui e per lei: non dice se il proprietario è maschio o femmina.";
const choose = w => "'" + w + "' vale per lui e per lei. In inglese si sceglie: 'her' (di lei) o 'his' (di lui).";
const ageIt = ph => "In italiano l'età si dice con il verbo 'avere': '" + ph + "'.";
const ageEs = ph => "In spagnolo l'età si dice con il verbo 'tener' (avere): '" + ph + "'.";
const ageEn = ph => "In inglese l'età si dice con il verbo 'to be' (essere): '" + ph + "'. Non si usa 'to have' (avere).";

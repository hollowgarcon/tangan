import { boot } from './engine.js';
import * as A from './audio.js';
import dalang from './rooms/dalang.js';
import sub from './rooms/sub.js';
import seance from './rooms/seance.js';
import vault from './rooms/vault.js';
import halcyon from './rooms/halcyon.js'; import sixth from './rooms/sixth.js'; import shop from './rooms/shop.js';
A.bindSubs(document.getElementById('subs'));
boot([dalang, sub, seance, vault, halcyon, sixth, shop]);

import { boot } from './engine.js';
import * as A from './audio.js';
import dalang from './rooms/dalang.js';
import sub from './rooms/sub.js';
import seance from './rooms/seance.js';
import shop from './rooms/shop.js';
import lid from './rooms/lid.js';
A.bindSubs(document.getElementById('subs'));
boot([dalang, sub, seance, shop, lid]);

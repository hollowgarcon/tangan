// Narrative spine: why each puzzle leads to the next. Shown as a short interlude before every puzzle,
// and as a route strip in the HUD. `art` is the background file in art/<room>/<art>.jpg.
export default {
  vault: {
    goal: 'Reach the Vault Heart at the bottom of the hold. It only opens to a Deepforge key — and no key survived. You will have to make one.',
    introLine: 'DV-00',
    steps: [
      { scene: 'The Rune Gate', art: 'gate', story: 'The only way into Deepforge is the Rune Gate. Its three stone rings were set to the clan\u2019s mark. The mark itself lies shattered at your feet.' },
      { scene: 'The Forge Hall', art: 'forge', story: 'The gate opens onto the Forge Hall, where every lock in Deepforge was made. The mold for the vault key is still here, sealed in wax. Melt the seal and read what was engraved inside.' },
      { scene: 'The Forge Hall', art: 'forge', story: 'The mold is open but empty. To cast the key, molten metal has to run from the great crucible into it. The channels between them have been turned to stop thieves.' },
      { scene: 'The Gallery of Ancestors', art: 'gallery', story: 'Key in hand, you follow the carved arrows down the Gallery of Ancestors. The stair to the Vault Heart is hidden under its floor, held shut by the great balance.' },
      { scene: 'The Sentinel Stair', art: 'stair', story: 'The floor folds into a stair. At the bottom waits the Vault Heart. Between you and it, two sentinels still keep their watch.' },
      { scene: 'The Vault Heart', art: 'heart', story: 'The Vault Heart. Set the key you cast. Then dial the three runes you read in the mold, the dwarven way: left, right, left.' },
    ],
  },
  sub: {
    goal: 'Get the Kestrel back to the surface before it reaches crush depth: stop the flooding, restore power, level the boat, and blow the ballast.',
    introLine: 'DS-00',
    steps: [
      { scene: 'Engine Room', art: 'engine', story: 'You wake in the engine room, ankle-deep and rising. Seawater is spraying through the corridor hatch. Seal it before the compartment fills.' },
      { scene: 'Engine Room', art: 'engine', story: 'The flooding stops — but the boat is dead and dark. Pumps, sonar, radio: nothing works without power. The aft fuse panel is right beside you.' },
      { scene: 'Control Room', art: 'control', story: 'Power is back. In the control room the Kestrel hangs nose-down and still sinking. Level her before you try to rise.' },
      { scene: 'Radio Shack', art: 'radio', story: 'Level, but too heavy to climb. Only the captain knew the emergency blow order, and the captain is gone. The radio is dead — but something is tapping Morse on the hull.' },
      { scene: 'Forward Corridor', art: 'corridor', story: 'You have the order. The ballast controls are forward, down the narrow corridor. Halfway along it, the sonar begins to ping.' },
      { scene: 'Ballast Station', art: 'ballast', story: 'The ballast station. The lights are failing. Pull the levers in the captain\u2019s order and blow everything you have.' },
    ],
  },
  dalang: {
    goal: 'Finish Ki Sastro\u2019s wayang before dawn. The house will not let you leave an unfinished story — and neither will the Punakawan.',
    introLine: 'OD-00',
    steps: [
      { scene: 'The Kelir', art: 'pendopo', story: 'The pendopo is empty, the screen still glowing. A wayang that stops mid-story must be finished, and every performance begins the same way: with the kayon.' },
      { scene: 'The Gamelan', art: 'gamelan', story: 'The Punakawan have woken — but there is no music, and without the gamelan the story cannot go on. Bagong has forgotten the gendhing.' },
      { scene: 'The Kelir', art: 'pendopo', story: 'The music returns, and the hidden drawer holds Ki Sastro\u2019s next scene. Petruk insists you stage it properly on the screen.' },
      { scene: 'The Batik Room', art: 'batik', story: 'The shadow scene shows where Ki Sastro hid his copper stamps: the batik room. Whatever he printed there is the next clue.' },
      { scene: 'Ki Sastro\u2019s Altar', art: 'altar', story: 'The cloth spells Semar. Only Semar knows how to open the dalang\u2019s room: with a proper offering, laid in the proper order.' },
      { scene: 'The Kelir', art: 'pendopo', story: 'The incense leads you back to the screen. Ki Sastro is trapped inside it, a shadow among his own puppets. Finish his story for him.' },
    ],
  },
  halcyon: {
    goal: 'Get off Halcyon alive — and work out whether to trust the station AI or the commander on the comm.',
    introLine: 'HS-00',
    steps: [
      { scene: 'Maintenance Bay', art: 'bay', story: 'You are sealed in the maintenance bay. MERIDIAN will not open the door. Find another way out.' },
      { scene: 'Power Core', art: 'core', story: 'You are out — but the station runs on emergency power and every other door is dead. The power core controls them.' },
      { scene: 'Observatory', art: 'observatory', story: 'Doors are opening. Vos insists the rescue shuttle is already docked at Airlock 2. The observatory holds the shuttle\u2019s docking data. Check his story.' },
      { scene: 'Crew Quarters', art: 'quarters', story: 'The real shuttle is four hours away. So who is knocking at Airlock 2? The crew logs in the quarters will tell you what happened.' },
      { scene: 'MERIDIAN\u2019s Core', art: 'core', story: 'Vos is dead, and MERIDIAN told the truth. The only escape pod is sealed behind MERIDIAN\u2019s core, and it will open only for someone who trusts it.' },
      { scene: 'Pod Bay', art: 'podbay', story: 'The pod bay sits beside Airlock 2. Something wearing the commander\u2019s voice is pounding on the door.' },
    ],
  },
  seance: {
    goal: 'Get out of the parlour. The door will not open until the presence in Ashgrove House gets what it wants.',
    introLine: 'AS-00',
    steps: [
      { scene: 'The S\u00e9ance Table', art: 'table', story: 'The door is locked and the medium is gone. The spirit board is still on the table. Ask it what it wants.' },
      { scene: 'The Parlour', art: 'parlour', story: 'B-E-L-L. On the mantel, the music box answers by itself — and stops halfway through its tune.' },
      { scene: 'The Parlour', art: 'parlour', story: 'The drawer holds a note in the medium\u2019s hand: \u201cShe is written where the light is wrong.\u201d' },
      { scene: 'The Hearth', art: 'hearth', story: 'The wallpaper gives a date and three hiding places. Edmund Ashgrove\u2019s diary lies open by the hearth, three pages torn out.' },
      { scene: 'The Staircase', art: 'parlour', story: 'The diary names her at last. Upstairs, the bell begins to ring — and it is coming down.' },
      { scene: 'The S\u00e9ance Table', art: 'table', story: 'She wants one thing: her name, said aloud in this house again. Spell it before the candles die.' },
    ],
  },
};

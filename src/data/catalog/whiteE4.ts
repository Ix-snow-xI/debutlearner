import type { CatalogOpening } from './types';

export const WHITE_E4_OPENINGS: CatalogOpening[] = [
  {
    id: 'starter-spanish-white',
    title: 'Spanish Opening (Ruy Lopez)',
    eco: 'C60-C99',
    color: 'w',
    category: '1.e4',
    tags: ['Positional', 'Open', 'Solid'],
    description:
      'Classical 1.e4 weapon for White applying lasting central pressure, covering the Closed Morphy, Marshall Counterattack, Open Spanish, Arkhangelsk, Berlin, Steinitz, Schliemann, and Cozio defenses.',
    variations: [
      'Morphy Defense (Closed)',
      'Marshall Counterattack',
      'Open Spanish',
      'Arkhangelsk Variation',
      'Berlin Defense',
      'Steinitz Defense',
      'Schliemann / Jaenisch Gambit',
      'Cozio Defense',
    ],
    pgn: `
[Event "Spanish Opening (Ruy Lopez)"]
[Site "Chess Lab"]

1. e4 { Seize central space and open diagonals for your queen and light-squared bishop. [%cal Ge2e4] [%csl Gd5,Gf5] }
1... e5
2. Nf3! { Develop with tempo by attacking Black's undefended e5 pawn. [%cal Gg1f3,Rf3e5] [%csl Re5] }
2... Nc6
3. Bb5 { The Spanish Bishop! Pressure the c6 knight that defends e5 and prepare rapid castling. [%cal Gf1b5,Rb5c6,Rc6e5] [%csl Rc6,Re5] }
3... a6 { The Morphy Defense: Black questions the bishop immediately. }
(3... Nf6 { The Berlin Defense: Black counterattacks e4 right away. }
  4. O-O! { Ignore e4 for a moment — your rook will soon own the open e-file. [%cal Ge1g1,Gf1e1] }
  4... Nxe4
  5. d4 { Strike the center while Black's king is still on e8. [%cal Gd2d4,Gd4e5] [%csl Gd4,Ge5] }
  5... Nd6 { Black attacks the b5 bishop and blocks the e-file. }
  6. Bxc6 { Damage Black's queenside pawn structure before winning e5 back. [%cal Gb5c6] }
  6... dxc6
  7. dxe5 { Reclaim the pawn with tempo against the d6 knight. [%cal Gd4e5,Re5d6] }
  7... Nf5
  8. Qxd8+ { Trade queens into the famous Berlin endgame where White has a clean 4-on-3 kingside majority. [%cal Gd1d8] [%csl Ge5,Gf2,Gg2,Gh2] }
  8... Kxd8
  9. h3 { Secure g4 against ...Bg4 and prepare Rd1+ and Nc3. [%cal Gh2h3] }
  9... Ke8
  10. Nc3 { Develop smoothly while keeping a healthy kingside pawn majority. [%cal Gb1c3] }
)
(3... d6 { The Steinitz Defense: solid, but passive for Black's dark-squared bishop. }
  4. d4! { Open the center immediately while Black is cramped. [%cal Gd2d4,Gd4e5] [%csl Gd4] }
  4... Bd7
  5. Nc3 { Develop naturally and keep full central tension. [%cal Gb1c3] }
  5... Nf6
  6. O-O { Complete development with a clear space advantage. [%cal Ge1g1] }
  6... Be7
  7. Re1 { Overprotect e4 and prepare to win central space. [%cal Gf1e1,Ge1e4] }
  7... O-O
  8. Bxc6 { Remove the defender of e5 once Black's pieces are committed. [%cal Gb5c6] }
  8... Bxc6
  9. dxe5 { Open the d-file and isolate Black's kingside from central support. [%cal Gd4e5] }
  9... dxe5
  10. Qxd8 { Trade queens to win the e5 pawn cleanly. [%cal Gd1d8] }
  10... Raxd8
  11. Nxe5 { Win the central pawn with active rooks and superior structure. [%cal Gf3e5] [%csl Ge5] }
)
(3... f5 { The Schliemann / Jaenisch Gambit: Black strikes back aggressively on the kingside. }
  4. Nc3! { The sharpest and cleanest reply, developing while maintaining central control. [%cal Gb1c3] }
  4... fxe4
  5. Nxe4 { Recapture actively and threaten Nxe5 or d4. [%cal Gc3e4] }
  5... d5
  6. Nxe5! { Sacrifice-style tactics: exploit the pin on the c6 knight! [%cal Gf3e5,Rb5e8] [%csl Rc6] }
  6... dxe4
  7. Nxc6 { Win material and threaten Nxa7+ or Qh5+. [%cal Ge5c6] }
  7... Qd5
  8. c4 { Deflect the queen from protecting the a7-g1 diagonal. [%cal Gc2c4,Rc4d5] }
  8... Qd6
  9. Nxa7+ { Snatch a pawn with check while keeping the initiative. [%cal Gc6a7] }
  9... Bd7
  10. Bxd7+ { Simplify into a winning extra-pawn position. [%cal Gb5d7] }
  10... Qxd7
  11. Nb5 { Retreat safely with a clear material advantage. [%cal Ga7b5] }
)
(3... Nge7 { The Cozio Defense: Black avoids doubled pawns and plans ...g6. }
  4. c3 { Prepare a strong d2-d4 pawn center. [%cal Gc2c3,Gd2d4] [%csl Gd4] }
  4... g6
  5. d4 { Claim the center immediately. [%cal Gd2d4] }
  5... exd4
  6. cxd4 { Build the classic d4-e4 central duo. [%cal Gc3d4] [%csl Gd4,Ge4] }
  6... d5
  7. exd5 { Open the e-file while Black's king is still in the center. [%cal Ge4d5] }
  7... Nxd5
  8. O-O { Castle and prepare Re1+ with rapid piece development. [%cal Ge1g1,Gf1e1] }
  8... Bg7
  9. Re1+ { Seize the open e-file with tempo. [%cal Gf1e1,Re1e8] }
  9... Be6
  10. Bg5 { Pin or harass Black's queen and dominate the dark squares. [%cal Gc1g5] }
)
4. Ba4 { Keep the pin and long-term pressure on the a4-e8 diagonal. [%cal Gb5a4,Ra4c6] }
4... Nf6
5. O-O { Castle first — e4 is indirectly defended by Re1 tactics. [%cal Ge1g1,Gf1e1] }
5... Be7
(5... Nxe4 { The Open Spanish: Black grabs the e4 pawn to play dynamically. }
  6. d4 { Immediately strike the center and open lines against e8. [%cal Gd2d4] [%csl Gd4] }
  6... b5
  7. Bb3 { Tuck the bishop onto the a2-g8 diagonal aiming at f7. [%cal Ga4b3,Rb3f7] }
  7... d5
  8. dxe5 { Reclaim the pawn and open the d-file. [%cal Gd4e5] }
  8... Be6
  9. c3 { Secure the b3 bishop and prepare Nbd2 and Bc2. [%cal Gc2c3,Gb3c2] }
  9... Be7
  10. Nbd2 { Challenge the active e4 knight and complete queenside development. [%cal Gb1d2,Rd2e4] }
  10... O-O
  11. Bc2 { Eye e4 and h7 simultaneously with classic Open Spanish pressure. [%cal Gb3c2,Rc2e4,Rc2h7] }
)
(5... b5 { The Arkhangelsk Variation: Black delays ...Be7 to fianchetto on b7 and attack e4. }
  6. Bb3 { Keep the bishop aimed directly at f7. [%cal Ga4b3,Rb3f7] }
  6... Bb7
  7. d3 { Solidly defend e4 so Black's b7 bishop bites on granite. [%cal Gd2d3,Gd3e4] }
  7... Be7
  8. Nc3 { Develop actively and control d5. [%cal Gb1c3,Gc3d5] }
  8... d6
  9. a3 { Create an escape square on a2 and restrain ...b4. [%cal Ga2a3,Gb3a2] }
  9... O-O
  10. Re1 { Overprotect e4 and prepare Nd5 or Ba2-d5 plans. [%cal Gf1e1] }
)
6. Re1! { Now defend e4 solidly and threaten Bxc6 followed by Nxe5. [%cal Gf1e1,Ge1e4] [%csl Re5] }
6... b5
7. Bb3 { Tuck the Spanish bishop onto the deadly a2-g8 diagonal aiming at f7. [%cal Ga4b3,Rb3f7] [%csl Rf7] }
7... d6
(7... O-O { Black castles first, keeping the Marshall Counterattack (...d5) on the table. }
  8. c3 { Stick to the core plan: prepare d4 and open c2 for the bishop. [%cal Gc2c3,Gd2d4] }
  8... d5 { The Marshall Counterattack! Black sacrifices a pawn for a fierce kingside initiative. }
  9. exd5 { Accept the challenge cleanly. [%cal Ge4d5] }
  9... Nxd5
  10. Nxe5 { Win the central e5 pawn before Black's pieces swarm in. [%cal Gf3e5] [%csl Ge5] }
  10... Nxe5
  11. Rxe5 { Keep the rook active on the fifth rank while attacking d5. [%cal Ge1e5,Re5d5] }
  11... c6
  12. d4 { Grab the center and open lines for your queenside pieces to neutralize the attack. [%cal Gd2d4] [%csl Gd4] }
  12... Bd6
  13. Re1 { Retreat to a rock-solid post while keeping the extra pawn. [%cal Ge5e1] }
)
8. c3 { Prepare the d2-d4 central break and create a c2 retreat square for your bishop. [%cal Gc2c3,Gd2d4,Gb3c2] [%csl Gd4,Gc2] }
8... O-O
9. h3 { Prevent ...Bg4 pinning your f3 knight before you play d4 and Nbd2-f1-g3. [%cal Gh2h3,Rh3g4] [%csl Gg4] }
9... Na5
10. Bc2 { Preserve the prized Spanish bishop on the b1-h7 diagonal. [%cal Gb3c2,Rc2h7] }
10... c5
11. d4 { Seize central space and open play for White's coordinated pieces. [%cal Gd2d4] [%csl Gd4] }
11... Qc7
12. Nbd2 { Launch the classic Spanish knight maneuver Nbd2-f1-g3! [%cal Gb1d2,Gd2f1,Gf1g3] }
`,
    exercisesBySanPly: {
      'Bb5:5': {
        prompt: 'What is the main strategic point of 3. Bb5 in the Spanish Opening?',
        choices: [
          'To win the e5 pawn immediately on the next move',
          'To pressure the c6 defender of e5, fight for central control, and prepare quick castling',
          'To trade off White’s light-squared bishop on move 4 no matter what Black plays',
        ],
        answerIndex: 1,
        explanation:
          '3. Bb5 puts lasting pressure on c6 and e5 while clearing the kingside for O-O. After 3...a6 4.Bxc6 dxc6 5.Nxe5? loses the pawn back to 5...Qd4!',
      },
      'c3:15': {
        prompt: 'Why does White play 8. c3 before pushing d4 in the Closed Spanish?',
        choices: [
          'To support d2-d4 with a pawn and give the b3 bishop a safe retreat on c2',
          'To prepare b2-b4 on the queenside',
          'To stop Black’s queen from reaching d4',
        ],
        answerIndex: 0,
        explanation:
          'c3 backs up a future d4 break and opens the c2 square so the prized Spanish bishop escapes ...Na5.',
      },
      'Nxe5:11': {
        prompt: 'Against the Schliemann Gambit (3...f5 4.Nc3 fxe4 5.Nxe4 d5), why does 6. Nxe5! work tactically?',
        choices: [
          'Because Black’s queen is trapped on d8',
          'Because the c6 knight is pinned to the king by Bb5, letting White recapture on c6 with a fierce initiative',
          'Because it forces an immediate checkmate on f7',
        ],
        answerIndex: 1,
        explanation:
          'After 6.Nxe5! dxe4 7.Nxc6, White exploits the b5 pin to disrupt Black’s queenside and win material.',
      },
    },
  },

  {
    id: 'catalog-italian-white',
    title: 'Italian Game',
    eco: 'C50-C59',
    color: 'w',
    category: '1.e4',
    tags: ['Open', 'Tactical', 'Positional'],
    description:
      'Timeless 1.e4 opening aiming directly at f7, covering the Giuoco Pianissimo, Classical Giuoco Piano, Two Knights Polerio, Fried Liver, Traxler Counterattack, Hungarian Defense, Blackburne Shilling Trap, and Rousseau Gambit.',
    variations: [
      'Giuoco Pianissimo',
      'Classical Giuoco Piano (4...d6)',
      'Two Knights: Polerio Defense (4.Ng5)',
      'Two Knights: Fried Liver Attack',
      'Two Knights: Traxler Counterattack',
      'Hungarian Defense (3...Be7)',
      'Blackburne Shilling Trap (3...Nd4)',
      'Rousseau Gambit (3...f5)',
    ],
    pgn: `
[Event "Italian Game"]
[Site "Chess Lab"]

1. e4 { Claim the center and open lines for your bishop and queen. [%cal Ge2e4] [%csl Gd5,Gf5] }
1... e5
2. Nf3 { Develop with tempo against e5. [%cal Gg1f3,Rf3e5] }
2... Nc6
3. Bc4 { The Italian Bishop targets Black's weakest square, f7, while clearing the way to castle. [%cal Gf1c4,Rc4f7] [%csl Rf7] }
3... Bc5 { The Giuoco Piano: Black mirrors White's active bishop development. }
(3... Nf6 { The Two Knights Defense: Black counterattacks e4 immediately. }
  4. Ng5! { Launch a direct tactical strike on f7! [%cal Gf3g5,Rg5f7,Rc4f7] [%csl Rf7] }
  4... d5 { The only reliable defense, blocking the c4-f7 diagonal. }
  (4... Bc5 { The Traxler Counterattack! Black ignores f7 to counterattack f2. }
    5. Bxf7+! { Sidestep the wild Nxf7 Bxf2+ chaos by taking with the bishop first! [%cal Gc4f7] [%csl Rf7] }
    5... Ke7
    6. Bd5 { Retreat safely while keeping Black's king stranded in the center. [%cal Gf7d5] }
    6... Rf8
    7. O-O { Safeguard your king before launching a central counterstrike. [%cal Ge1g1] }
    7... d6
    8. c3 { Prepare d4 and blunt Black's c5 bishop. [%cal Gc2c3,Gd2d4] }
    8... Qe8
    9. d4 { Break open the center against Black's exposed king. [%cal Gd2d4] [%csl Gd4] }
    9... Bb6
    10. Na3 { Develop with Nc4 ideas, keeping a clean extra pawn and safer king. [%cal Gb1a3] }
  )
  5. exd5 { Capture and force Black to choose between gambiting a pawn or entering the Fried Liver. [%cal Ge4d5] }
  5... Na5 { The Polerio Defense: Black sacrifices a pawn to seize the initiative. }
  (5... Nxd5?! { Walks into the notorious Fried Liver Attack! }
    6. Nxf7! { Rip open Black's kingside with a knight sacrifice on f7. [%cal Gg5f7] [%csl Rf7] }
    6... Kxf7
    7. Qf3+ { Double attack on the exposed king and the pinned d5 knight! [%cal Gd1f3,Rf3f7,Rf3d5] [%csl Rd5] }
    7... Ke6
    8. Nc3 { Pile a third attacker onto the pinned d5 knight! [%cal Gb1c3,Rc3d5] }
    8... Nb4
    9. Qe4 { Defend c2 and maintain maximum pressure on d5 and e5. [%cal Gf3e4,Ge4c2] }
    9... c6
    10. a3 { Kick the b4 knight away from defending d5. [%cal Ga2a3,Ra3b4] }
    10... Na6
    11. d4 { Blast open the center against Black's king on e6! [%cal Gd2d4] [%csl Gd4] }
  )
  6. Bb5+ { Give check first so Black cannot simply win back d5 comfortably. [%cal Gc4b5,Rb5e8] }
  6... c6
  7. dxc6 { Keep the extra pawn and break open the center. [%cal Gd5c6] }
  7... bxc6
  8. Be2 { Retreat to safety with a healthy extra pawn and solid kingside. [%cal Gb5e2] }
  8... h6
  9. Nf3 { Step back cleanly and attack e5. [%cal Gg5f3,Rf3e5] }
  9... e4
  10. Ne5 { Centralize the knight with tempo and prepare d4. [%cal Gf3e5] [%csl Ge5] }
  10... Bd6
  11. d4 { Anchor the center and open lines for queenside development. [%cal Gd2d4] [%csl Gd4] }
)
(3... Be7 { The Hungarian Defense: rock-solid, but concedes central space. }
  4. d4! { Strike the center immediately before Black catches up in development. [%cal Gd2d4,Gd4e5] [%csl Gd4] }
  4... d6
  5. O-O { Castle quickly and prepare to expand with c3 and Nc3. [%cal Ge1g1] }
  5... Nf6
  6. Nc3 { Protect e4 and maintain a clear space advantage. [%cal Gb1c3] }
  6... O-O
  7. h3 { Prevent ...Bg4 and keep full control over d4. [%cal Gh2h3] }
  7... exd4
  8. Nxd4 { Recapture actively with open lines for both bishops. [%cal Gf3d4] }
  8... Nxd4
  9. Qxd4 { Centralize the queen with easy play and more space. [%cal Gd1d4] }
)
(3... Nd4?! { The Blackburne Shilling Trap: tempting Nxe5? Qg5! — don't fall for it! }
  4. Nxd4! { Simply trade off the active knight and refute the trap cleanly. [%cal Gf3d4] }
  4... exd4
  5. O-O { Castle quickly while Black has wasted time with the knight. [%cal Ge1g1] }
  5... Bc5
  6. c3 { Undermine the d4 pawn immediately. [%cal Gc2c3,Rc3d4] }
  6... Ne7
  7. Bxf7+! { Classic tactical shot exploiting the undefended c5 bishop! [%cal Gc4f7] [%csl Rf7] }
  7... Kxf7
  8. Qh5+ { Fork Black's king and the loose c5 bishop! [%cal Gd1h5,Rh5f7,Rh5c5] }
  8... g6
  9. Qxc5 { Win a clean pawn while Black's king is permanently exposed. [%cal Gh5c5] }
)
(3... f5?! { The Rousseau Gambit: Black tries a reversed King's Gambit. }
  4. d3 { Stay solid and keep e4 firmly defended. [%cal Gd2d3,Gd3e4] }
  4... Nf6
  5. Nc3 { Develop naturally and eye d5. [%cal Gb1c3] }
  5... Bb4
  6. O-O { Ignore the pin — Black's kingside is already weakened. [%cal Ge1g1] }
  6... Bxc3
  7. bxc3 { Recapture toward the center and open the b-file. [%cal Gb2c3] }
  7... fxe4
  8. dxe4 { Open the d-file and diagonals for both bishops. [%cal Gd3e4] }
  8... d6
  9. Ng5 { Jump into the weakened f7-e6 light squares! [%cal Gf3g5,Rg5f7] [%csl Rf7] }
  9... Rf8
  10. f4 { Strike the center and seize a dominant kingside attack. [%cal Gf2f4] }
)
4. c3 { Prepare a broad d2-d4 pawn center and give the c4 bishop a retreat on b3. [%cal Gc2c3,Gd2d4] [%csl Gd4] }
4... Nf6
(4... d6 { Classical Giuoco Piano sideline: solid, but allows White an uncontested central break. }
  5. d4! { Seize the full center with tempo against the c5 bishop. [%cal Gd2d4,Rd4c5] [%csl Gd4] }
  5... exd4
  6. cxd4 { Build the classic Italian pawn center on d4 and e4. [%cal Gc3d4] [%csl Gd4,Ge4] }
  6... Bb6
  7. Nc3 { Develop actively; White enjoys easy piece play and central control. [%cal Gb1c3] }
  7... Nf6
  8. O-O { Castle and prepare Re1 and h3. [%cal Ge1g1] }
  8... O-O
  9. h3 { Stop ...Bg4 pinning the f3 knight. [%cal Gh2h3] }
  9... Re8
  10. Re1 { Overprotect e4 and maintain a commanding central position. [%cal Gf1e1] }
)
5. d3 { The Giuoco Pianissimo ("Very Quiet Game"): defend e4 solidly and build up slowly before striking. [%cal Gd2d3,Gd3e4] }
5... d6
6. O-O { Get the king safe; next ideas include Re1, Nbd2-f1-g3, and Bb3. [%cal Ge1g1] }
6... O-O
7. Re1 { Overprotect e4 and vacate f1 for the classic knight maneuver. [%cal Gf1e1,Ge1e4] }
7... a6
8. Bb3 { Tuck the bishop away from ...Na5 while keeping eyes on f7. [%cal Gc4b3,Rb3f7] }
8... Ba7
9. h3 { Prevent ...Bg4 and prepare Nbd2-f1-g3 with a flexible, long-term positional edge. [%cal Gh2h3,Rh3g4] [%csl Gg4] }
9... h6
10. Nbd2 { Begin the classic Italian knight journey to f1 and g3. [%cal Gb1d2,Gd2f1,Gf1g3] }
10... Re8
11. Nf1 { Complete the maneuver toward g3 while keeping d4 in reserve. [%cal Gd2f1,Gf1g3] }
`,
    exercisesBySanPly: {
      'Bc4:5': {
        prompt: 'Which square does 3. Bc4 target immediately in the Italian Game?',
        choices: [
          'The b7 pawn',
          'The f7 pawn, which is defended only by Black’s king',
          'The d5 square exclusively',
        ],
        answerIndex: 1,
        explanation:
          '3. Bc4 aims straight at f7 — the softest point in Black’s camp — setting up tactical motifs like Ng5 and rapid kingside pressure.',
      },
      'Ng5:7': {
        prompt: 'Why is 4. Ng5 such a sharp test against the Two Knights Defense (3...Nf6)?',
        choices: [
          'It immediately threatens Nxf7 forking the queen and rook, forcing Black to sacrifice a pawn with 4...d5',
          'It prepares to trade off the knight on e6',
          'It defends the e4 pawn directly',
        ],
        answerIndex: 0,
        explanation:
          'Both the c4 bishop and g5 knight attack f7. Black has no easy way to defend it without 4...d5 5.exd5 Na5, entering a sharp gambit.',
      },
      'Nxd4:7': {
        prompt: 'When Black tries the Blackburne Shilling Trap (3...Nd4?!), what is White’s cleanest refutation?',
        choices: [
          '4. Nxe5? to grab the free e5 pawn immediately',
          '4. Nxd4! trading the knight and keeping a big lead in development',
          '4. c3 to push the knight back',
        ],
        answerIndex: 1,
        explanation:
          '4. Nxe5? walks straight into 4...Qg5! attacking g2 and e5. Simply playing 4. Nxd4! exd4 5. O-O leaves White with a smooth lead in development.',
      },
    },
  },

  {
    id: 'catalog-scotch-white',
    title: 'Scotch Game',
    eco: 'C44-C45',
    color: 'w',
    category: '1.e4',
    tags: ['Open', 'Aggressive', 'Tactical'],
    description:
      'Direct, open 1.e4 battleground where White blows open the center on move 3, covering the Classical 4...Bc5, 5...Bb6 Intermezzo, Mieses/Schmidt 4...Nf6, Steinitz 4...Qh4, Malaniuk 4...Bb4+, 4...Nxd4, and 3...d6.',
    variations: [
      'Classical Variation (4...Bc5)',
      'Classical Intermezzo (5...Bb6)',
      'Mieses / Schmidt Variation (4...Nf6)',
      'Steinitz Variation (4...Qh4)',
      'Malaniuk Variation (4...Bb4+)',
      'Exchange Sideline (4...Nxd4)',
      'Scotch Declined (3...d6)',
    ],
    pgn: `
[Event "Scotch Game"]
[Site "Chess Lab"]

1. e4 { Open the center immediately. [%cal Ge2e4] }
1... e5
2. Nf3 { Develop and attack e5. [%cal Gg1f3,Rf3e5] }
2... Nc6
3. d4! { The Scotch Game: challenge Black's e5 pawn right away to claim central space and open lines. [%cal Gd2d4,Rd4e5] [%csl Gd4,Re5] }
3... exd4
(3... d6 { Scotch Declined: solid, but allows White to transpose into a favorable Steinitz-style structure. }
  4. Bb5 { Pin the c6 knight and threaten d5 or dxe5. [%cal Gf1b5,Rb5c6] }
  4... Bd7
  5. Nc3 { Develop naturally and maintain full central tension. [%cal Gb1c3] }
  5... Nf6
  6. O-O { Castle swiftly before opening the center. [%cal Ge1g1] }
  6... Be7
  7. Re1 { Overprotect e4 and prepare Bxc6 and dxe5. [%cal Gf1e1] }
  7... O-O
  8. Bxc6 { Remove the knight defending e5. [%cal Gb5c6] }
  8... Bxc6
  9. dxe5 { Open the d-file to target e5. [%cal Gd4e5] }
  9... dxe5
  10. Qxd8 { Trade queens to win the e5 pawn cleanly. [%cal Gd1d8] }
  10... Raxd8
  11. Nxe5 { Win a central pawn with an active endgame. [%cal Gf3e5] [%csl Ge5] }
)
4. Nxd4 { Recapture with the knight, gaining a central outpost and open diagonals for both bishops. [%cal Gf3d4] [%csl Gd4] }
4... Bc5 { The Classical Variation: Black develops actively and pressures d4. }
(4... Nf6 { The Schmidt Variation: Black counterattacks e4. }
  5. Nxc6! { The Mieses Variation: double Black's queenside pawns before pushing e5. [%cal Gd4c6] [%csl Rc6] }
  5... bxc6
  6. e5 { Drive the f6 knight away with tempo and claim a lasting kingside space edge. [%cal Ge4e5,Re5f6] [%csl Ge5] }
  6... Qe7
  7. Qe2 { Unpin e5 and keep the central squeeze intact. [%cal Gd1e2,Ge2e5] }
  7... Nd5
  8. c4 { Kick the centralized knight and gain queenside space. [%cal Gc2c4,Rc4d5] }
  8... Ba6
  9. b3 { Reinforce c4 cleanly so the pinned pawn cannot be exploited. [%cal Gb2b3,Gb3c4] }
  9... g6
  10. f4 { Cement the e5 wedge and prepare Bb2 or g3. [%cal Gf2f4,Gf4e5] }
  10... Bg7
  11. Qf2 { Unpin the c4 pawn and prepare to complete kingside development. [%cal Ge2f2] }
)
(4... Qh4 { The Steinitz Variation: Black greedily attacks e4 with the queen. }
  5. Nc3 { Develop and ignore the threat — Black's king will pay for the early queen sortie. [%cal Gb1c3] }
  5... Bb4
  6. Be2 { Offer the e4 pawn to accelerate development and castle swiftly. [%cal Gf1e2] }
  6... Qxe4
  7. Nb5! { Attack c7 with a deadly fork threat while unleashing the queen. [%cal Gd4b5,Rb5c7] [%csl Rc7] }
  7... Bxc3+
  8. bxc3 { Recapture and open the b-file while c7 remains under siege. [%cal Gb2c3] }
  8... Kd8
  9. O-O { White has a massive lead in development against Black's uncastled king. [%cal Ge1g1] }
  9... Nf6
  10. Re1 { Seize the open e-file with tempo against Black's queen. [%cal Gf1e1,Re1e4] }
)
(4... Bb4+ { The Malaniuk Variation: an intermediate check to disrupt White's setup. }
  5. c3 { Block the check and gain a solid pawn supporting d4. [%cal Gc2c3] }
  5... Bc5
  6. Be3 { Defend d4 and prepare to develop rapidly. [%cal Gc1e3,Ge3d4] }
  6... Bb6
  7. Bc4 { Target f7 and clear the kingside for castling. [%cal Gf1c4,Rc4f7] }
  7... Nf6
  8. O-O { Safe king, strong e4 pawn, and active pieces. [%cal Ge1g1] }
  8... O-O
  9. Nxc6 { Double Black's pawns and open lines for White's bishops. [%cal Gd4c6] }
  9... bxc6
  10. Bxb6 { Trade off Black's active bishop, leaving a better pawn structure. [%cal Ge3b6] }
  10... axb6
)
(4... Nxd4 { Exchange Sideline: trading knights brings White's queen to a dominant central square. }
  5. Qxd4 { Centralize the queen — Black has no c6 knight to kick it! [%cal Gd1d4] [%csl Gd4] }
  5... d6
  6. Nc3 { Develop rapidly and prepare Bf4 and O-O-O. [%cal Gb1c3] }
  6... Nf6
  7. Bf4 { Activate the dark-squared bishop and clear the back rank. [%cal Gc1f4] }
  7... Be7
  8. O-O-O { Castle queenside with a rook already aimed down the d-file. [%cal Ge1c1,Gd1d6] }
  8... O-O
  9. f3 { Guard g4 and prepare a kingside pawn storm with g4. [%cal Gf2f3,Gg2g4] }
  9... Be6
  10. g4 { Launch a direct kingside attack with superior space. [%cal Gg2g4] }
)
5. Be3 { Defend the d4 knight and threaten Nxc6 followed by Bxc5. [%cal Gc1e3,Ge3d4] }
5... Qf6 { Black defends c5 and adds a third attacker to d4. }
(5... Bb6 { Classical Intermezzo: Black steps back immediately to avoid Nxc6 tactics. }
  6. Nc3 { Develop cleanly and prepare Qd2 and O-O-O. [%cal Gb1c3] }
  6... Nf6
  7. Qd2 { Support Be3 and clear the way for queenside castling. [%cal Gd1d2] }
  7... O-O
  8. O-O-O { Castle queenside with strong central control. [%cal Ge1c1] }
  8... Re8
  9. f3 { Solidly defend e4 against ...Nxe4 ideas. [%cal Gf2f3,Gf3e4] }
  9... d5
  10. exd5 { Open the center while White's pieces are fully mobilized. [%cal Ge4d5] }
  10... Nxd5
  11. Nxd5 { Trade into a favorable position with pressure on the d-file. [%cal Gc3d5] }
  11... Qxd5
)
6. c3 { Reinforce d4 with a pawn so the knight stays rock-solid. [%cal Gc2c3,Gc3d4] [%csl Gd4] }
6... Nge7
7. Bc4 { Activate the bishop toward f7 and prepare castling. [%cal Gf1c4,Rc4f7] }
7... Ne5
8. Be2 { Step back calmly — White keeps the bishop pair potential and plans f4 and O-O. [%cal Gc4e2] }
8... Qg6
9. O-O { Defend g2 indirectly and complete development with a clear space advantage. [%cal Ge1g1] }
9... d6
10. f3 { Overprotect e4 and blunt Black's queen on the g-file. [%cal Gf2f3,Gf3e4] }
10... O-O
11. Nd2 { Complete development with easy play on both wings. [%cal Gb1d2] }
`,
    exercisesBySanPly: {
      'd4:5': {
        prompt: 'What is White’s main goal with 3. d4 in the Scotch Game?',
        choices: [
          'To force an early central trade that gives White extra space and open lines for quick development',
          'To lock the center closed for a slow maneuvering game',
          'To sacrifice the d4 pawn permanently',
        ],
        answerIndex: 0,
        explanation:
          '3. d4 immediately removes Black’s e5 foothold, leaving White with the e4 space advantage and open diagonals for both bishops.',
      },
      'Nxc6:9': {
        prompt: 'In the Mieses Variation (4...Nf6 5. Nxc6 bxc6), what is White’s key follow-up?',
        choices: [
          '6. Bd3 to defend e4 passively',
          '6. e5 to drive the f6 knight away and claim kingside space',
          '6. Nc3 to trade queens',
        ],
        answerIndex: 1,
        explanation:
          '6. e5 gains immediate space with tempo on the f6 knight, leaving Black with doubled c-pawns and cramped kingside pieces.',
      },
      'Nb5:13': {
        prompt: 'Against the Steinitz Variation (4...Qh4 5.Nc3 Bb4 6.Be2 Qxe4), why is 7. Nb5! so strong?',
        choices: [
          'It threatens Nxc7+ forking the king and rook while Black’s queen is stranded on e4',
          'It defends the g2 pawn',
          'It prepares to trade off the light-squared bishop',
        ],
        answerIndex: 0,
        explanation:
          '7. Nb5! attacks c7 immediately, forcing Black to concede castling rights (...Kd8) and fall far behind in development.',
      },
    },
  },

  {
    id: 'catalog-vienna-white',
    title: 'Vienna Game',
    eco: 'C25-C29',
    color: 'w',
    category: '1.e4',
    tags: ['Aggressive', 'Gambit', 'Open'],
    description:
      'Aggressive yet flexible 1.e4 e5 2.Nc3 repertoire featuring the razor-sharp Vienna Gambit Declined, Vienna Gambit Accepted, 3...Nc6 and 5...Bg4 sidelines, Max Lange Defense, Copycat Trap, and Anderssen 2...Bc5.',
    variations: [
      'Vienna Gambit Declined (3...d5)',
      'Vienna Gambit Accepted (3...exf4)',
      'Vienna Gambit: 5...Bg4 Pin',
      'Vienna Gambit: 3...Nc6 Sideline',
      'Max Lange Defense (2...Nc6)',
      'Max Lange: Copycat Trap (3...Bc5)',
      'Anderssen Defense (2...Bc5)',
    ],
    pgn: `
[Event "Vienna Game"]
[Site "Chess Lab"]

1. e4 { Stake your claim in the center. [%cal Ge2e4] }
1... e5
2. Nc3 { The Vienna Game: guard e4 first and keep the f-pawn free for a rapid f2-f4 strike! [%cal Gb1c3,Gf2f4] [%csl Gf4] }
2... Nf6 { Black's most common reply, developing and eyeing e4. }
(2... Nc6 { The Max Lange Defense: Black develops symmetrically. }
  3. Bc4 { Aim at f7 and prepare a flexible kingside attack. [%cal Gf1c4,Rc4f7] [%csl Rf7] }
  3... Nf6
  (3... Bc5 { The Copycat Variation: allows White's famous queen sortie! }
    4. Qg4! { Attack the undefended g7 pawn immediately! [%cal Gd1g4,Rg4g7] [%csl Rg7] }
    4... Qf6
    5. Nd5! { Fork Black's queen and the c7 pawn! [%cal Gc3d5,Rd5f6,Rd5c7] [%csl Rd5] }
    5... Qxf2+
    6. Kd1 { Step calmly out of check — g7 and c7 are still hanging! [%cal Ge1d1] }
    6... Kf8
    7. Nh3 { Develop with tempo against Black's trapped queen. [%cal Gg1h3,Rh3f2] }
    7... Qd4
    8. d3 { Guard c4 and threaten c3 trapping the queen. [%cal Gd2d3,Gc2c3] }
    8... d6
    9. Qg3 { Retreat safely with a crushing developmental and positional edge. [%cal Gg4g3] }
  )
  4. d3 { Keep the center solid before launching f4. [%cal Gd2d3] }
  4... Bc5
  5. f4! { Open the f-file for your rook and fight for the center. [%cal Gf2f4,Rf4e5] [%csl Gf4] }
  5... d6
  6. Nf3 { Complete kingside development with strong attacking prospects. [%cal Gg1f3] }
  6... Bg4
  7. h3 { Question the bishop immediately before castling. [%cal Gh2h3,Rh3g4] }
  7... Bxf3
  8. Qxf3 { Recapture actively and prepare Rf1 or f5. [%cal Gd1f3] }
  8... Nd4
  9. Qg3 { Sidestep the fork while attacking g7! [%cal Gf3g3,Rg3g7] [%csl Rg7] }
)
(2... Bc5 { Anderssen Defense: Black develops the bishop early, leaving it exposed to Na4. }
  3. Nf3 { Develop with tempo against e5. [%cal Gg1f3,Rf3e5] }
  3... d6
  4. Na4! { Hunt down Black's active dark-squared bishop to claim the bishop pair. [%cal Gc3a4,Ra4c5] [%csl Rc5] }
  4... Bb6
  5. Nxb6 { Trade off the strong bishop and double Black's pawns. [%cal Ga4b6] }
  5... axb6
  6. d4 { Strike the center with the bishop pair and superior pawn structure. [%cal Gd2d4] [%csl Gd4] }
  6... exd4
  7. Qxd4 { Centralize the queen and attack g7. [%cal Gd1d4] }
  7... Nf6
  8. Bg5 { Pin the f6 knight and prepare O-O-O or Bb5. [%cal Gc1g5] }
  8... Nc6
  9. Bb5 { Pin the c6 knight right back! [%cal Gf1b5,Rb5c6] }
  9... O-O
  10. Bxc6 { Damage Black's queenside structure further with a clear advantage. [%cal Gb5c6] }
  10... bxc6
)
3. f4! { The Vienna Gambit: challenge e5 immediately and open the f-file! [%cal Gf2f4,Rf4e5] [%csl Gf4,Re5] }
3... d5 { Black's best practical counterattack in the center. }
(3... exf4?! { Accepting the Vienna Gambit walks into a crushing e4-e5 advance! }
  4. e5! { Chase the f6 knight immediately — it has no good forward squares! [%cal Ge4e5,Re5f6] [%csl Rf6] }
  4... Qe7
  5. Qe2 { Unpin the e5 pawn and force the knight all the way back to g8. [%cal Gd1e2,Ge2e5] }
  5... Ng8
  6. Nf3 { Develop smoothly while Black is completely tangled up. [%cal Gg1f3] }
  6... d6
  7. Nd5! { Fork the queen and c7 with a winning attack! [%cal Gc3d5,Rd5e7,Rd5c7] [%csl Rd5] }
  7... Qd8
  8. Nxc7+ { Win the pawn and expose Black's king. [%cal Gd5c7] }
  8... Qxc7
  9. exd6+ { Discovered check winning the queen back with interest! [%cal Ge5d6,Re2e8] }
  9... Qe7
  10. dxe7 { Emerge with a huge material advantage. [%cal Gd6e7] }
)
(3... Nc6 { 3...Nc6 Sideline: Black defends e5 passively instead of countering with ...d5. }
  4. fxe5 { Win the central battle and open the f-file. [%cal Gf4e5] }
  4... Nxe5
  5. d4 { Seize the center with tempo against the e5 knight. [%cal Gd2d4,Rd4e5] [%csl Gd4] }
  5... Ng6
  6. e5 { Drive the f6 knight backward for massive central space. [%cal Ge4e5,Re5f6] }
  6... Ng8
  7. Nf3 { Develop rapidly while Black's pieces are cramped on the back rank. [%cal Gg1f3] }
  7... d5
  8. Bd3 { Aim at the kingside and prepare O-O. [%cal Gf1d3] }
  8... Bb4
  9. O-O { Castle into a powerful f-file attack. [%cal Ge1g1,Gf1f7] }
  9... N8e7
  10. Ng5 { Target f7 immediately with a fierce initiative. [%cal Gf3g5,Rg5f7] [%csl Rf7] }
)
4. fxe5 { Remove the e5 pawn and attack the f6 knight. [%cal Gf4e5,Re5f6] }
4... Nxe4
5. Nf3 { Develop rapidly and prepare d4 to kick or undermine the e4 knight. [%cal Gg1f3] }
5... Be7
(5... Bg4 { The 5...Bg4 Pin: Black tries to pressure f3 before castling. }
  6. Qe2 { Unpin immediately and threaten Nxe4 or Qb5+. [%cal Gd1e2,Re2e4] }
  6... Nxc3
  7. bxc3 { Strengthen the center and open the b-file. [%cal Gb2c3] }
  7... Be7
  8. Qf2 { Clear the diagonal for Bd3 and prepare d4. [%cal Ge2f2] }
  8... O-O
  9. d4 { Build a commanding pawn center. [%cal Gd2d4] [%csl Gd4,Ge5] }
  9... c5
  10. Bd3 { Aim directly at h7 for a kingside attack. [%cal Gf1d3,Rd3h7] }
  10... Nc6
  11. O-O { Complete development with an open f-file and strong center. [%cal Ge1g1] }
)
6. d4 { Build a powerful central pawn duo and open lines for the c1 bishop. [%cal Gd2d4] [%csl Gd4,Ge5] }
6... O-O
7. Bd3 { Attack the e4 outpost and prepare O-O with a dominant kingside attack. [%cal Gf1d3,Rd3e4] }
7... Nxc3
8. bxc3 { Recapture toward the center, supporting d4 and opening the b-file. [%cal Gb2c3] }
8... c5
9. O-O { Castle and bring the rook to the open f-file. [%cal Ge1g1,Gf1f7] }
9... Nc6
10. Qe1 { Swing the queen toward g3 or h4 for a direct kingside attack. [%cal Gd1e1,Ge1g3] }
`,
    exercisesBySanPly: {
      'f4:5': {
        prompt: 'Why does White play 2. Nc3 before 3. f4 in the Vienna Gambit?',
        choices: [
          'Because 2. Nc3 defends e4 and stops ...Qh4+ ideas from winning the e4 pawn with check',
          'Because White wants to castle queenside on move 4',
          'Because 2. Nf3 is illegal',
        ],
        answerIndex: 0,
        explanation:
          '2. Nc3 guards e4 and keeps the f-pawn unobstructed, making 3. f4 a much safer and sharper gambit than an immediate 2. f4.',
      },
      'e5:7': {
        prompt: 'After 3. f4 exf4?! in the Vienna Gambit, why is 4. e5! so strong?',
        choices: [
          'It immediately wins the f4 pawn back',
          'It attacks the f6 knight, which has no good square and is often forced back to g8',
          'It prevents Black from castling queenside',
        ],
        answerIndex: 1,
        explanation:
          'Because White’s knight is on c3 instead of f3, White can push 4. e5! immediately, driving the f6 knight backward and seizing a huge lead in development.',
      },
      'Qg4:7': {
        prompt: 'In the Copycat Variation (2...Nc6 3.Bc4 Bc5), what is the point of 4. Qg4!?',
        choices: [
          'To trade queens on move 5',
          'To attack the undefended g7 pawn immediately and provoke weakening replies',
          'To defend the e4 pawn',
        ],
        answerIndex: 1,
        explanation:
          'With Black’s dark-squared bishop on c5, g7 is undefended. 4. Qg4! forces awkward concessions and sets up Nd5 tactics.',
      },
    },
  },

  {
    id: 'catalog-kings-gambit-white',
    title: "King's Gambit",
    eco: 'C30-C39',
    color: 'w',
    category: '1.e4',
    tags: ['Aggressive', 'Gambit', 'Tactical', 'Open'],
    description:
      "Romantic, tactical 1.e4 e5 2.f4 gambit fighting for the open f-file and central dominance, covering the Kieseritzky, Fischer, Modern, Schallopp, Cunningham, Falkbeer Countergambit, and Classical Declined lines.",
    variations: [
      "King's Knight / Kieseritzky Gambit (3...g5)",
      'Fischer Defense (3...d6)',
      'Modern Defense (3...d5)',
      'Schallopp Defense (3...Nf6)',
      'Cunningham Defense (3...Be7)',
      'Falkbeer Countergambit (2...d5)',
      "King's Gambit Declined (2...Bc5)",
    ],
    pgn: `
[Event "King's Gambit"]
[Site "Chess Lab"]

1. e4 { Claim central space right away. [%cal Ge2e4] }
1... e5
2. f4! { The King's Gambit! Offer the f-pawn to deflect Black's e5 pawn, open the f-file, and build a d4-e4 center. [%cal Gf2f4,Rf4e5] [%csl Gf4,Re5] }
2... exf4 { King's Gambit Accepted: Black takes the pawn and challenges White to prove compensation. }
(2... d5 { The Falkbeer Countergambit: Black strikes back in the center instead of taking f4. }
  3. exd5 { Accept the central pawn and force Black to commit. [%cal Ge4d5] }
  3... e4
  4. d3! { Undermine Black's advanced e4 wedge immediately. [%cal Gd2d3,Rd3e4] [%csl Re4] }
  4... Nf6
  5. dxe4 { Open the center and win a second pawn. [%cal Gd3e4] }
  5... Nxe4
  6. Nf3 { Develop and guard against ...Qh4+ checks. [%cal Gg1f3,Gf3h4] }
  6... Bc5
  7. Qe2 { Pin the e4 knight and challenge Black's initiative with an extra pawn. [%cal Gd1e2,Re2e4] }
  7... Bf5
  8. Nc3 { Pile onto the pinned e4 knight! [%cal Gb1c3,Rc3e4] }
  8... Qe7
  9. Be3 { Trade off Black's dangerous c5 bishop. [%cal Gc1e3,Re3c5] }
  9... Bxe3
  10. Qxe3 { Consolidate cleanly with an extra central pawn. [%cal Ge2e3] }
)
(2... Bc5 { King's Gambit Declined: Black refuses the pawn and eyes the weakened a7-g1 diagonal. }
  3. Nf3 { Develop, attack e5, and prevent ...Qh4+. [%cal Gg1f3,Rf3e5] }
  3... d6
  4. c3 { Prepare d2-d4 to seize the center and blunt the c5 bishop. [%cal Gc2c3,Gd2d4] [%csl Gd4] }
  4... Nf6
  5. d4 { Strike the center with tempo against the c5 bishop. [%cal Gd2d4,Rd4c5] }
  5... exd4
  6. cxd4 { Form a strong central pawn mass. [%cal Gc3d4] [%csl Gd4,Ge4] }
  6... Bb4+
  7. Bd2 { Trade or push the bishop back while keeping central superiority. [%cal Gc1d2] }
  7... Bxd2+
  8. Nbxd2 { Recapture smoothly and prepare Bd3 and O-O. [%cal Gb1d2] }
  8... O-O
  9. Bd3 { Aim at the kingside and clear the back rank. [%cal Gf1d3] }
  9... Nc6
  10. O-O { Complete development with a commanding center. [%cal Ge1g1] }
)
3. Nf3! { Prevent ...Qh4+ checks and prepare d4 and Bc4 to recapture f4 with full development. [%cal Gg1f3,Gf3h4] [%csl Gh4] }
3... g5 { Classical defense: Black clings to the extra f4 pawn. }
(3... d5 { The Modern Defense: Black returns the pawn to free their pieces. }
  4. exd5 { Open the center cleanly. [%cal Ge4d5] }
  4... Nf6
  5. Bb5+ { Disrupt Black's coordination with a timely check. [%cal Gf1b5,Rb5e8] }
  5... c6
  6. dxc6 { Keep the initiative and damage Black's structure. [%cal Gd5c6] }
  6... bxc6
  7. Bc4 { Aim at f7 and prepare rapid castling. [%cal Gb5c4,Rc4f7] }
  7... Bd6
  8. O-O { Safe king, open f-file, and better pawn structure. [%cal Ge1g1] }
  8... O-O
  9. d4 { Seize central space and prepare Nc3. [%cal Gd2d4] [%csl Gd4] }
  9... Bg4
  10. Nc3 { Develop actively with superior central control. [%cal Gb1c3] }
)
(3... d6 { The Fischer Defense: solid preparation for ...g5 without allowing Ne5. }
  4. d4 { Claim the center immediately. [%cal Gd2d4] [%csl Gd4,Ge4] }
  4... g5
  5. h4 { Undermine Black's kingside pawn chain right away. [%cal Gh2h4,Rh4g5] }
  5... g4
  6. Ng1 { Step back to win the overextended f4 pawn with Ne2 and Bxf4. [%cal Gf3g1,Gg1e2] }
  6... Qf6
  7. Nc3 { Develop with Nd5 ideas looming over Black's queen and c7. [%cal Gb1c3,Gc3d5] }
  7... Ne7
  8. Nge2 { Attack f4 while keeping the kingside flexible. [%cal Gg1e2,Re2f4] }
  8... f3
  9. gxf3 { Open the g-file and break up Black's pawns. [%cal Gg2f3] }
  9... gxf3
  10. Nf4 { Plant the knight on a strong central post eyeing d5. [%cal Ge2f4] }
)
(3... Nf6 { The Schallopp Defense: Black develops and attacks e4 immediately. }
  4. e5 { Chase the knight to the rim and claim space. [%cal Ge4e5,Re5f6] }
  4... Nh5
  5. d4 { Seize the center and prepare Bc4 or Be2. [%cal Gd2d4] [%csl Gd4,Ge5] }
  5... d6
  6. Bc4 { Target f7 before Black can consolidate. [%cal Gf1c4,Rc4f7] [%csl Rf7] }
  6... dxe5
  7. Nxe5 { Threaten Bxf7+ and Qxh5 simultaneously! [%cal Gf3e5,Re5f7] }
  7... Qh4+
  8. Kf1 { Step safely off the check while f7 remains under siege. [%cal Ge1f1] }
  8... Be6
  9. Bxe6 { Damage Black's structure and keep the initiative. [%cal Gc4e6] }
  9... fxe6
  10. Kg1 { Tuck the king away cleanly with strong central play. [%cal Gf1g1] }
)
(3... Be7 { The Cunningham Defense: Black prepares ...Bh4+ to disrupt White's king. }
  4. Bc4 { Ignore the check and develop rapidly toward f7! [%cal Gf1c4,Rc4f7] }
  4... Bh4+
  5. Kf1 { Calmly step aside — Black's bishop on h4 will become a target! [%cal Ge1f1] }
  5... d5
  6. Bxd5 { Recapture actively on the a2-g8 diagonal. [%cal Gc4d5] }
  6... Nf6
  7. Nc3 { Develop and guard e4 while keeping d5 secure. [%cal Gb1c3] }
  7... O-O
  8. d4 { Claim the center and open the c1 bishop against f4. [%cal Gd2d4,Gc1f4] }
  8... Nxd5
  9. Nxd5 { Centralize the knight with tempo against f4. [%cal Gc3d5] }
  9... f5
  10. Bxf4 { Win the f4 pawn back with a massive central advantage. [%cal Gc1f4] }
)
4. h4! { The Kieseritzky Gambit: immediately break up Black's kingside pawn chain! [%cal Gh2h4,Rh4g5] [%csl Rg5] }
4... g4
5. Ne5 { Jump into the heart of the board, attacking g4 and eyeing f7. [%cal Gf3e5,Re5g4,Re5f7] [%csl Ge5] }
5... Nf6
6. Bc4 { Pile onto f7 while Black's kingside is wide open. [%cal Gf1c4,Rc4f7] [%csl Rf7] }
6... d5
7. exd5 { Open the e-file toward Black's uncastled king. [%cal Ge4d5] }
7... Bd6
8. d4 { Cement the e5 knight and unleash the c1 bishop against f4. [%cal Gd2d4,Gc1f4] [%csl Gd4,Ge5] }
8... Nh5
9. Nc3 { Develop rapidly and prepare Bb5+ or Ne4. [%cal Gb1c3] }
9... Qe7
10. Bb5+ { Disrupt Black's coordination with check! [%cal Gc4b5,Rb5e8] }
10... Kf8
11. O-O { Castle into a raging f-file attack! [%cal Ge1g1,Gf1f4] }
`,
    exercisesBySanPly: {
      'f4:3': {
        prompt: "What is the primary strategic purpose of 2. f4 in the King's Gambit?",
        choices: [
          'To deflect Black’s e5 pawn, open the f-file for White’s rook, and build a strong central pawn duo',
          'To trap Black’s dark-squared bishop on f8',
          'To trade queens as early as possible',
        ],
        answerIndex: 0,
        explanation:
          '2. f4 lures Black’s e-pawn off the center so White can seize d4 and e4 while opening the f-file for rapid kingside pressure.',
      },
      'Nf3:5': {
        prompt: "After 2...exf4 in the King's Gambit Accepted, why is 3. Nf3 White's most reliable move?",
        choices: [
          'It protects the f4 square directly',
          'It develops a piece while stopping the disruptive 3...Qh4+ check',
          'It immediately threatens Nxe5',
        ],
        answerIndex: 1,
        explanation:
          '3. Nf3 covers h4 so Black cannot play ...Qh4+ to strip White’s castling rights, while preparing d4 and Bc4.',
      },
      'h4:7': {
        prompt: 'After 3...g5 in the King’s Gambit Accepted, why does White strike immediately with 4. h4!?',
        choices: [
          'To prepare Rh3',
          'To break up Black’s kingside pawn chain and open the e5 outpost for White’s knight',
          'To trap Black’s rook on h8',
        ],
        answerIndex: 1,
        explanation:
          '4. h4! forces 4...g4, weakening Black’s kingside and letting White jump into e5 with 5. Ne5!',
      },
    },
  },

  {
    id: 'catalog-four-knights-white',
    title: 'Four Knights Game',
    eco: 'C47-C49',
    color: 'w',
    category: '1.e4',
    tags: ['Open', 'Solid', 'Positional'],
    description:
      'Harmonious classical 1.e4 e5 opening built on rapid piece development, covering the Spanish Four Knights (4...Bb4), Metger Unpin, Rubinstein Countergambit (4...Nd4), Symmetrical 4...Bc5, Nimzowitsch 4...Bd6, 4...a6, and Three Knights 3...Bc5.',
    variations: [
      'Spanish Four Knights (4...Bb4 Mainline)',
      'Metger Unpin (8...Ne7)',
      'Rubinstein Countergambit (4...Nd4)',
      'Classical 4...Bc5',
      'Nimzowitsch Defense (4...Bd6)',
      'Morphy Sideline (4...a6)',
      'Three Knights (3...Bc5)',
    ],
    pgn: `
[Event "Four Knights Game"]
[Site "Chess Lab"]

1. e4 { Stake your claim in the center. [%cal Ge2e4] }
1... e5
2. Nf3 { Develop and attack e5. [%cal Gg1f3,Rf3e5] }
2... Nc6
3. Nc3 { Develop the queenside knight symmetrically and control d5. [%cal Gb1c3,Gc3d5] }
3... Nf6 { The Four Knights Game: both sides prioritize classical development. }
(3... Bc5 { The Three Knights sideline: Black avoids ...Nf6, allowing the classic center fork trick! }
  4. Nxe5! { The center fork trick! Sacrifice the knight temporarily to destroy Black's center. [%cal Gf3e5] [%csl Ge5] }
  4... Nxe5
  5. d4 { Fork the e5 knight and c5 bishop! [%cal Gd2d4,Rd4e5,Rd4c5] [%csl Gd4] }
  5... Bd6
  6. dxe5 { Recapture with tempo against the d6 bishop. [%cal Gd4e5] }
  6... Bxe5
  7. Bd3 { Develop smoothly and prepare f4 or O-O. [%cal Gf1d3] }
  7... d5
  8. exd5 { Open the e-file cleanly. [%cal Ge4d5] }
  8... Ne7
  9. O-O { Castle with an active lead in development. [%cal Ge1g1] }
  9... O-O
  10. Re1 { Seize the open e-file with tempo against the e5 bishop! [%cal Gf1e1,Re1e5] }
)
4. Bb5 { The Spanish Four Knights: pressure c6 and prepare rapid castling. [%cal Gf1b5,Rb5c6] [%csl Rc6] }
4... Bb4 { The Double Spanish: Black mirrors White's pin. }
(4... Nd4 { The Rubinstein Countergambit: Black offers e5 to seize active piece play. }
  5. Ba4 { Preserve the strong bishop and sidestep the trade. [%cal Gb5a4] }
  5... Bc5
  6. Nxe5 { Accept the pawn cleanly while keeping the kingside safe. [%cal Gf3e5] [%csl Ge5] }
  6... O-O
  7. Nd3 { Step back with tempo against the c5 bishop! [%cal Ge5d3,Rd3c5] }
  7... Bb6
  8. e5 { Drive the f6 knight back and claim central space. [%cal Ge4e5,Re5f6] }
  8... Ne8
  9. O-O { Castle before Black can open lines against e1. [%cal Ge1g1] }
  9... d6
  10. exd6 { Simplify with a clean extra pawn and solid structure. [%cal Ge5d6] }
  10... Nxd6
)
(4... Bc5 { Classical 4...Bc5: allows the center fork trick immediately! }
  5. O-O { Castle first — or take right away; castling sets up Nxe5 even more cleanly. [%cal Ge1g1] }
  5... O-O
  6. Nxe5! { Launch the center fork trick to seize central space! [%cal Gf3e5] [%csl Ge5] }
  6... Nxe5
  7. d4 { Recover the piece with a dominant pawn center. [%cal Gd2d4,Rd4e5,Rd4c5] [%csl Gd4] }
  7... Bd6
  8. f4 { Push the knight back and gain huge central space! [%cal Gf2f4,Rf4e5] }
  8... Nc6
  9. e5 { Fork Black's bishop and knight! [%cal Ge4e5,Re5d6,Re5f6] }
  9... Be7
  10. d5 { Drive the c6 knight away with a crushing space advantage. [%cal Gd4d5,Rd5c6] }
)
(4... Bd6 { Nimzowitsch / 4...Bd6: Black overprotects e5 at the cost of blocking the d-pawn. }
  5. O-O { Castle rapidly while Black's queenside is bottled up. [%cal Ge1g1] }
  5... O-O
  6. d3 { Open the c1 bishop and prepare Bg5. [%cal Gd2d3] }
  6... Re8
  7. Bg5 { Pin the f6 knight and prepare Nd5. [%cal Gc1g5,Rg5f6] }
  7... h6
  8. Bh4 { Maintain the irritating pin. [%cal Gg5h4] }
  8... a6
  9. Ba4 { Keep the bishop on the a4-e8 diagonal. [%cal Gb5a4] }
  9... b5
  10. Bb3 { Tuck the bishop onto a2-g8 with a clean positional edge. [%cal Ga4b3] }
)
(4... a6 { Morphy Sideline: Black immediately questions the b5 bishop. }
  5. Bxc6 { Damage Black's structure and remove the e5 defender. [%cal Gb5c6] }
  5... dxc6
  6. Nxe5 { Win the e5 pawn cleanly! [%cal Gf3e5] [%csl Ge5] }
  6... Nxe4
  7. Nxe4 { Trade knights to expose Black's queen on d4. [%cal Gc3e4] }
  7... Qd4
  8. O-O { Castle and prepare Re1 with a big lead in development. [%cal Ge1g1,Gf1e1] }
  8... Qxe5
  9. Re1 { Pin the e-file against Black's uncastled king! [%cal Gf1e1,Re1e8] }
  9... Be6
  10. d4 { Seize the center with tempo against Black's queen. [%cal Gd2d4,Rd4e5] }
  10... Qd5
)
5. O-O { Castle quickly and threaten d3 or Nd5. [%cal Ge1g1] }
5... O-O
6. d3 { Defend e4 solidly and prepare Bg5 to break symmetry. [%cal Gd2d3,Gc1g5] }
6... d6
7. Bg5 { Pin the f6 knight and threaten Nd5! [%cal Gc1g5,Rg5f6,Gc3d5] [%csl Gd5] }
7... Bxc3
8. bxc3 { Strengthen the center and open the b-file while keeping the bishop pair. [%cal Gb2c3] }
8... Qe7 { The Metger Defense: Black defends f6 and prepares ...Nd8-e6. }
(8... Ne7 { Metger Unpin: Black steps the knight away immediately to prepare ...c6 and ...d5. }
  9. Nh4 { Unleash the f-pawn and eye f5! [%cal Gf3h4,Gf2f4] }
  9... c6
  10. Bc4 { Activate the bishop on the a2-g8 diagonal. [%cal Gb5c4,Rc4f7] }
  10... d5
  11. Bb3 { Keep the bishop active while Black's kingside is vulnerable. [%cal Gc4b3] }
  11... Qd6
  12. f4 { Open the f-file with a strong kingside initiative. [%cal Gf2f4] [%csl Gf4] }
)
9. Re1 { Overprotect e4 and prepare d4. [%cal Gf1e1,Gd3d4] }
9... Nd8
10. d4 { Break open the center with the bishop pair! [%cal Gd3d4] [%csl Gd4] }
10... Ne6
11. Bc1 { Retreat cleanly to preserve the dark-squared bishop and plan Ba3 or Bf1. [%cal Gg5c1] }
`,
    exercisesBySanPly: {
      'Bb5:7': {
        prompt: 'What is White’s main plan after 4. Bb5 Bb4 5. O-O O-O 6. d3 d6?',
        choices: [
          '7. Bg5 pinning the f6 knight and threatening Nd5 to break the symmetry',
          '7. a3 to force an immediate draw',
          '7. Kh1 to avoid pins forever',
        ],
        answerIndex: 0,
        explanation:
          '7. Bg5 breaks the symmetry by pinning f6 and threatening Nd5, forcing Black to concede the bishop pair with 7...Bxc3.',
      },
      'Nxe5:11': {
        prompt: 'Against 4...Bc5 5. O-O O-O, why is 6. Nxe5! so effective?',
        choices: [
          'It wins a full piece outright',
          'It executes the center fork trick: after 6...Nxe5 7. d4 White regains the piece with a dominant pawn center',
          'It forces Black to resign on move 7',
        ],
        answerIndex: 1,
        explanation:
          'The center fork trick (Nxe5 followed by d4) destroys Black’s central presence and lets White expand with f4 and e5.',
      },
      'Nd3:13': {
        prompt: 'In the Rubinstein Countergambit (4...Nd4 5.Ba4 Bc5 6.Nxe5 O-O), why does White play 7. Nd3?',
        choices: [
          'To trade off the knight on c5 immediately',
          'To retreat safely with tempo against the c5 bishop while keeping the extra pawn',
          'To prepare a queenside fianchetto',
        ],
        answerIndex: 1,
        explanation:
          '7. Nd3 rescues the e5 knight from ...Re8 pins while hitting the c5 bishop, letting White consolidate with e5 and O-O.',
      },
    },
  },

  {
    id: 'catalog-evans-gambit-white',
    title: 'Evans Gambit',
    eco: 'C51-C52',
    color: 'w',
    category: '1.e4',
    tags: ['Gambit', 'Aggressive', 'Tactical', 'Open'],
    description:
      'Explosive romantic gambit (1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4!) sacrificing a wing pawn for rapid central dominance, covering the 5...Ba5 Mainline, Compromised Defense, Lasker Defense, 5...Bc5, 5...Be7, Stone-Ware 5...Bd6, and Declined 4...Bb6.',
    variations: [
      'Accepted: 5...Ba5 Mainline',
      'Compromised Defense (7...dxc3)',
      'Lasker Defense (6...d6)',
      'Accepted: 5...Bc5',
      'Accepted: 5...Be7',
      'Stone-Ware Defense (5...Bd6)',
      'Evans Gambit Declined (4...Bb6)',
    ],
    pgn: `
[Event "Evans Gambit"]
[Site "Chess Lab"]

1. e4 { Claim central space right away. [%cal Ge2e4] }
1... e5
2. Nf3 { Develop and attack e5. [%cal Gg1f3,Rf3e5] }
2... Nc6
3. Bc4 { Aim at f7 and clear the kingside for castling. [%cal Gf1c4,Rc4f7] [%csl Rf7] }
3... Bc5
4. b4! { The Evans Gambit! Sacrifice the b-pawn to deflect Black's bishop and build a massive c3-d4 center with tempo. [%cal Gb2b4,Rb4c5] [%csl Gb4] }
4... Bxb4 { Evans Gambit Accepted: Black takes the pawn and challenges White to prove the attack. }
(4... Bb6 { Evans Gambit Declined: Black refuses the pawn, conceding queenside space. }
  5. a4 { Immediately threaten a5 to trap or harass the b6 bishop! [%cal Ga2a4,Ga4a5] }
  5... a6
  6. Nc3 { Develop actively and eye d5. [%cal Gb1c3,Gc3d5] }
  6... Nf6
  7. Nd5 { Plant a powerful knight in the heart of Black's camp! [%cal Gc3d5] [%csl Gd5] }
  7... Nxd5
  8. exd5 { Open the e-file and drive Black's c6 knight away. [%cal Ge4d5] }
  8... e4
  9. dxc6 { Counterattack sharply while Black's king is uncastled. [%cal Gd5c6] }
  9... O-O
  10. Bb2 { Unleash the dark-squared bishop along the long diagonal! [%cal Gc1b2,Rb2g7] }
)
5. c3 { Gain a crucial tempo against the bishop and prepare d2-d4! [%cal Gc2c3,Rc3b4,Gd2d4] [%csl Gd4] }
5... Ba5 { The classical main retreat, pinning c3 once White plays d4. }
(5... Bc5 { 5...Bc5 Retreat: allows White to blast open the center with d4 immediately. }
  6. d4 { Hit the bishop again and seize the full center! [%cal Gd2d4,Rd4c5] [%csl Gd4] }
  6... exd4
  7. cxd4 { Form the dream d4-e4 pawn center with tempo! [%cal Gc3d4,Rd4c5] [%csl Gd4,Ge4] }
  7... Bb4+
  8. Bd2 { Block the check cleanly and keep the initiative. [%cal Gc1d2] }
  8... Bxd2+
  9. Nbxd2 { Develop with tempo and prepare O-O and Qb3. [%cal Gb1d2] }
  9... d6
  10. O-O { Complete development with overwhelming central space and attacking chances. [%cal Ge1g1] }
)
(5... Be7 { 5...Be7 Retreat: passive, giving White an easy central takeover. }
  6. d4 { Seize the center immediately. [%cal Gd2d4] [%csl Gd4] }
  6... Na5
  7. Nxe5 { Ignore the attack on c4 and grab e5 with threats against f7! [%cal Gf3e5,Re5f7] [%csl Rf7] }
  7... Nxc4
  8. Nxc4 { Keep a strong central knight and open lines. [%cal Ge5c4] }
  8... d5
  9. exd5 { Open the e-file while Black's king is still on e8. [%cal Ge4d5] }
  9... Qxd5
  10. Ne3 { Kick the queen and centralize smoothly. [%cal Gc4e3,Re3d5] }
  10... Qd8
  11. O-O { Castle with a huge lead in development and easy play. [%cal Ge1g1] }
)
(5... Bd6 { The Stone-Ware Defense: Black tries to defend e5 directly, blocking the d-pawn. }
  6. d4 { Claim the center while Black's pieces are tangled. [%cal Gd2d4] [%csl Gd4] }
  6... Nf6
  7. O-O { Castle swiftly and prepare Re1. [%cal Ge1g1] }
  7... O-O
  8. Re1 { Overprotect e4 and threaten Bg5 or Nbd2. [%cal Gf1e1] }
  8... h6
  9. Nbd2 { Develop smoothly while Black struggles to untangle the d6 bishop. [%cal Gb1d2] }
  9... Re8
  10. Bb3 { Step out of ...Na5 ideas and keep full pressure on f7. [%cal Gc4b3,Rb3f7] }
)
6. d4 { Strike the center immediately while Black's king is still on e8! [%cal Gd2d4,Rd4e5] [%csl Gd4] }
6... exd4
(6... d6 { The Lasker Defense: Black gives back the pawn later to simplify into a solid endgame. }
  7. Qb3 { Immediately target f7 and b7 simultaneously! [%cal Gd1b3,Rb3f7,Rb3b7] [%csl Rf7] }
  7... Qd7
  8. dxe5 { Open the center and challenge Black's coordination. [%cal Gd4e5] }
  8... Bb6
  9. Nbd2 { Develop and prepare O-O and Ba3. [%cal Gb1d2] }
  9... Na5
  10. Qc2 { Keep the queen active and avoid trading it off. [%cal Gb3c2] }
  10... Ne7
  11. exd6 { Keep active piece play and open files. [%cal Ge5d6] }
  11... Qxd6
)
7. O-O { Castle rapidly — Black cannot safely grab everything! [%cal Ge1g1] }
7... d6
(7... dxc3?! { The Compromised Defense: Black greedily grabs a third pawn at huge developmental risk! }
  8. Qb3 { Target f7 immediately while preparing Nxc3 and Ba3! [%cal Gd1b3,Rb3f7] [%csl Rf7] }
  8... Qf6
  9. e5 { Drive the queen away and open the e-file! [%cal Ge4e5,Re5f6] }
  9... Qg6
  10. Nxc3 { Recapture with rapid development and threats of Nd5 or Ba3. [%cal Gb1c3] }
  10... Nge7
  11. Ba3 { Slice across the a3-f8 diagonal to lock in Black's king! [%cal Gc1a3,Ra3f8] }
  11... O-O
  12. Rad1 { Bring the last piece into the attack with overwhelming compensation. [%cal Ga1d1] }
)
8. cxd4 { Form the classic Evans Gambit central pawn duo! [%cal Gc3d4] [%csl Gd4,Ge4] }
8... Bb6
9. Nc3 { Develop actively and prepare d5 or Bg5. [%cal Gb1c3] }
9... Na5
10. Bg5 { Pin or provoke weaknesses on the kingside with tempo! [%cal Gc1g5] }
10... f6
11. Bf4 { Retreat with a lasting lead in development and weakened light squares in Black's camp. [%cal Gg5f4] }
`,
    exercisesBySanPly: {
      'b4:7': {
        prompt: 'What is White’s main strategic idea behind 4. b4! in the Evans Gambit?',
        choices: [
          'To deflect Black’s c5 bishop and build a rapid c3-d4 pawn center with tempo',
          'To trade off all minor pieces into an endgame',
          'To prepare a slow queenside fianchetto on b2 only',
        ],
        answerIndex: 0,
        explanation:
          'After 4...Bxb4 5.c3 and 6.d4, White gains two free tempos on Black’s bishop while seizing the center and opening the a3-f8 diagonal.',
      },
      'Qb3:15': {
        prompt: 'In the Compromised Defense (7...dxc3?!), why does White play 8. Qb3 immediately?',
        choices: [
          'To defend the b4 square',
          'To attack f7 right away and force Black’s queen into an awkward defensive square',
          'To prepare O-O-O',
        ],
        answerIndex: 1,
        explanation:
          '8. Qb3 piles onto f7, forcing 8...Qf6 so White can blast open the center with 9. e5! and 10. Nxc3.',
      },
      'a4:9': {
        prompt: 'When Black declines the Evans Gambit with 4...Bb6, why is 5. a4 so effective?',
        choices: [
          'It gains queenside space and threatens a5 to trap or dislodge the b6 bishop',
          'It defends the e4 pawn',
          'It prepares Ra3 immediately',
        ],
        answerIndex: 0,
        explanation:
          '5. a4 forces Black to spend a tempo on 5...a6, giving White a free queenside clamp and easy development.',
      },
    },
  },

  {
    id: 'catalog-bishops-opening-white',
    title: "Bishop's Opening",
    eco: 'C23-C24',
    color: 'w',
    category: '1.e4',
    tags: ['Open', 'Aggressive', 'Tactical', 'Gambit'],
    description:
      "Flexible, deceptive 1.e4 e5 2.Bc4 system aiming straight at f7 while keeping the f-pawn free, covering the Urusov Gambit (2...Nf6 3.d4), Urusov Declined, 3...Nc6, Classical 2...Bc5, Philidor Counterattack 2...c6, Vienna Hybrid 2...Nc6, and Calabrese Countergambit 2...f5.",
    variations: [
      'Berlin Defense: Urusov Gambit (2...Nf6 3.d4)',
      'Urusov Declined (4...d5)',
      'Berlin Defense: 3...Nc6',
      'Classical Defense (2...Bc5)',
      'Philidor Counterattack (2...c6)',
      'Vienna Hybrid (2...Nc6)',
      'Calabrese Countergambit (2...f5)',
    ],
    pgn: `
[Event "Bishop's Opening"]
[Site "Chess Lab"]

1. e4 { Seize the center and open lines for your pieces. [%cal Ge2e4] }
1... e5
2. Bc4 { The Bishop's Opening: target f7 immediately without blocking the f-pawn or committing to Nf3. [%cal Gf1c4,Rc4f7] [%csl Rf7] }
2... Nf6 { The Berlin Defense: Black develops and attacks the undefended e4 pawn. }
(2... Bc5 { The Classical Defense: Black mirrors White's bishop placement. }
  3. c3 { Prepare a strong d2-d4 central strike. [%cal Gc2c3,Gd2d4] [%csl Gd4] }
  3... Nf6
  4. d4 { Challenge the center with tempo against the c5 bishop! [%cal Gd2d4,Rd4c5] }
  4... exd4
  5. cxd4 { Build the classic d4-e4 central pawn duo. [%cal Gc3d4] [%csl Gd4,Ge4] }
  5... Bb4+
  6. Bd2 { Trade off Black's active bishop cleanly. [%cal Gc1d2] }
  6... Bxd2+
  7. Nxd2 { Recapture smoothly and prepare Ngf3 or Ne2. [%cal Gb1d2] }
  7... d5
  8. exd5 { Open the e-file cleanly. [%cal Ge4d5] }
  8... Nxd5
  9. Qb3 { Pressure d5 and b7 simultaneously! [%cal Gd1b3,Rb3d5,Rb3b7] }
  9... c6
  10. Ne2 { Complete development with active piece play and central control. [%cal Gg1e2] }
)
(2... c6 { The Philidor Counterattack: Black prepares ...d5 right away. }
  3. d4 { Meet Black in the center immediately before they can consolidate! [%cal Gd2d4] [%csl Gd4] }
  3... d5
  4. exd5 { Open lines while Black's king is still uncastled. [%cal Ge4d5] }
  4... cxd5
  5. Bb5+ { Disrupt Black's coordination with a timely check! [%cal Gc4b5,Rb5e8] }
  5... Bd7
  6. Bxd7+ { Simplify to leave Black's center under pressure. [%cal Gb5d7] }
  6... Nxd7
  7. dxe5 { Open the d-file and isolate Black's d5 pawn! [%cal Gd4e5] [%csl Rd5] }
  7... Nxe5
  8. Nf3 { Develop with tempo against the centralized knight. [%cal Gg1f3,Rf3e5] }
  8... Nxf3+
  9. Qxf3 { Maintain pressure against the isolated d5 pawn with easy development. [%cal Gd1f3,Rf3d5] }
)
(2... Nc6 { Vienna Hybrid: Black develops symmetrically, inviting a Vienna-style kingside attack. }
  3. Nc3 { Guard e4 and keep the f2-f4 break ready. [%cal Gb1c3,Gf2f4] }
  3... Nf6
  4. d3 { Keep the center rock-solid before pushing f4. [%cal Gd2d3] }
  4... Bc5
  5. f4! { Open the f-file and fight for central control. [%cal Gf2f4,Rf4e5] [%csl Gf4] }
  5... d6
  6. Nf3 { Complete kingside development with attacking chances. [%cal Gg1f3] }
  6... Bg4
  7. h3 { Question the bishop immediately. [%cal Gh2h3,Rh3g4] }
  7... Bxf3
  8. Qxf3 { Recapture actively with strong f-file pressure. [%cal Gd1f3] }
  8... Nd4
  9. Qg3 { Step aside while attacking g7! [%cal Gf3g3,Rg3g7] }
)
(2... f5?! { The Calabrese Countergambit: Black launches a risky kingside gambit. }
  3. d3 { Stay calm and solid — do not get greedy with exf5? Qh4! [%cal Gd2d3,Gd3e4] }
  3... Nf6
  4. f4 { Counterattack in the center while Black's king is exposed! [%cal Gf2f4] [%csl Gf4] }
  4... exf4
  5. Bxf4 { Develop with tempo and seize the h2-b8 diagonal. [%cal Gc1f4] }
  5... fxe4
  6. dxe4 { Open the d-file and diagonals for both bishops. [%cal Gd3e4] }
  6... Qe7
  7. Nc3 { Develop actively and eye Nd5! [%cal Gb1c3,Gc3d5] }
  7... Nxe4
  8. Nd5 { Fork Black's queen and c7 with a winning attack! [%cal Gc3d5,Rd5e7,Rd5c7] [%csl Rd5] }
)
3. d4! { The Urusov Gambit: offer the e4 pawn to open lines and unleash a fierce developmental attack! [%cal Gd2d4,Rd4e5] [%csl Gd4] }
3... exd4
(3... Nc6 { Berlin 3...Nc6: Black defends e5 instead of taking on d4. }
  4. Nf3 { Develop and renew the threat on e5. [%cal Gg1f3,Rf3e5] }
  4... exd4
  5. O-O { Castle swiftly and prepare e5! [%cal Ge1g1] }
  5... Bc5
  6. e5 { Drive the f6 knight into trouble! [%cal Ge4e5,Re5f6] [%csl Ge5] }
  6... d5
  7. exf6 { Rip open the e-file while Black's king is still on e8! [%cal Ge5f6] }
  7... dxc4
  8. Re1+ { Seize the open e-file with check! [%cal Gf1e1,Re1e8] }
  8... Be6
  9. Ng5 { Pile onto the pinned e6 bishop and g7! [%cal Gf3g5,Rg5e6] }
  9... Qd5
  10. Nc3 { Develop with tempo against the queen! [%cal Gb1c3,Rc3d5] }
)
4. Nf3 { Invite Black into the Urusov Gambit Accepted (4...Nxe4) for rapid piece play! [%cal Gg1f3] }
4... Nxe4
(4... d5 { Urusov Declined: Black returns the pawn to challenge White's center. }
  5. exd5 { Open the e-file immediately. [%cal Ge4d5] }
  5... Bb4+
  6. c3 { Block the check and gain a tempo! [%cal Gc2c3] }
  6... Qe7+
  7. Kf1 { Step calmly aside — Black's pieces are overextended. [%cal Ge1f1] }
  7... dxc3
  8. Nxc3 { Develop actively with open lines for all pieces. [%cal Gb1c3] }
  8... O-O
  9. Bg5 { Pin the f6 knight and seize a strong initiative. [%cal Gc1g5] }
)
5. Qxd4 { Centralize the queen with tempo against the e4 knight! [%cal Gd1d4,Rd4e4] [%csl Gd4] }
5... Nf6
6. Bg5 { Pin the f6 knight and clear the way for O-O-O! [%cal Gc1g5,Rg5f6] }
6... Be7
7. Nc3 { Develop rapidly and prepare O-O-O and Rhe1. [%cal Gb1c3] }
7... Nc6
8. Qh4 { Swing the queen to the kingside while keeping pressure on f6. [%cal Gd4h4] }
8... d6
9. O-O-O { Castle queenside with full piece coordination and attacking chances! [%cal Ge1c1] }
9... Be6
10. Rhe1 { Seize the open e-file with a dominant initiative. [%cal Gh1e1,Re1e6] }
`,
    exercisesBySanPly: {
      'Bc4:3': {
        prompt: "What is a key advantage of playing 2. Bc4 before Nf3 in the Bishop's Opening?",
        choices: [
          'It immediately wins the e5 pawn',
          'It aims at f7 right away while keeping the f-pawn unblocked for f2-f4 or rapid d2-d4 gambits',
          'It prevents Black from ever playing ...Nf6',
        ],
        answerIndex: 1,
        explanation:
          '2. Bc4 avoids early Petroff/Symmetrical lines and keeps both f4 and the sharp 3.d4 Urusov Gambit available.',
      },
      'd4:5': {
        prompt: 'In the Urusov Gambit (2...Nf6 3. d4! exd4 4. Nf3 Nxe4), how does White recapture on d4?',
        choices: [
          '5. Qxd4, centralizing the queen with tempo against the e4 knight and preparing Bg5 and O-O-O',
          '5. Nxd4, trading into an equal endgame',
          '5. O-O, leaving the d4 pawn on the board',
        ],
        answerIndex: 0,
        explanation:
          '5. Qxd4 hits the e4 knight immediately, gaining a huge lead in development for the sacrificed pawn.',
      },
      'Bb5+:9': {
        prompt: 'Against the Philidor Counterattack (2...c6 3.d4 d5 4.exd5 cxd5), why is 5. Bb5+ strong?',
        choices: [
          'It forces Black to trade light-squared bishops, leaving Black with an isolated d5 pawn and weaker dark squares',
          'It wins a rook on a8',
          'It prepares castling queenside on move 6',
        ],
        answerIndex: 0,
        explanation:
          'After 5. Bb5+ Bd7 6. Bxd7+ Nxd7 7. dxe5, Black is saddled with an isolated d5 pawn that White can easily target.',
      },
    },
  },

  {
    id: 'catalog-alapin-sicilian-white',
    title: 'Sicilian Defense: Alapin',
    eco: 'B22',
    color: 'w',
    category: '1.e4',
    tags: ['Semi-Open', 'Solid', 'Positional'],
    description:
      'Principled, ultra-reliable Anti-Sicilian (1.e4 c5 2.c3) aiming to build a classical d4-e4 center, covering 2...Nf6, 2...d5, 2...e6 French Transposition, 2...Nc6, 2...d6, 2...g6, and 2...e5.',
    variations: [
      '2...Nf6 Mainline',
      '2...d5 Mainline',
      '2...e6 French Transposition',
      '2...Nc6 Sideline',
      '2...d6 Sideline',
      '2...g6 Fianchetto',
      '2...e5 Closed Center',
    ],
    pgn: `
[Event "Sicilian Defense: Alapin"]
[Site "Chess Lab"]

1. e4 { Claim central space and open diagonals. [%cal Ge2e4] }
1... c5
2. c3! { The Alapin Sicilian: sidestep heavy Open Sicilian theory and prepare a rock-solid d2-d4 pawn center! [%cal Gc2c3,Gd2d4] [%csl Gd4] }
2... Nf6 { Black's sharpest reply, immediately attacking e4 before White plays d4. }
(2... d5 { The 2...d5 Mainline: Black strikes back in the center right away. }
  3. exd5 { Capture and force Black's queen into the center. [%cal Ge4d5] }
  3... Qxd5
  4. d4 { Seize central space and open lines for both bishops. [%cal Gd2d4] [%csl Gd4] }
  4... Nf6
  5. Nf3 { Develop and prepare Be2 or Na3-b5 ideas. [%cal Gg1f3] }
  5... e6
  6. Na3! { A clever Alapin motif: head for b5 or c4 while keeping the c-pawn intact! [%cal Gb1a3,Ga3b5] }
  6... Nc6
  7. Be3 { Develop and threaten Nb5 or dxc5! [%cal Gc1e3,Ge3c5] }
  7... cxd4
  8. Nb5 { Threaten Nc7+ forking the king and rook! [%cal Ga3b5,Rb5c7] [%csl Rc7] }
  8... Qd8
  9. Nbxd4 { Recapture with active piece play and a strong central knight. [%cal Gb5d4] }
  9... Nxd4
  10. Nxd4 { Enjoy open lines and an easy positional edge. [%cal Gf3d4] }
)
(2... e6 { 2...e6 French Transposition: Black prepares ...d5 with pawn support. }
  3. d4 { Build the full d4-e4 center immediately. [%cal Gd2d4] [%csl Gd4,Ge4] }
  3... d5
  4. exd5 { Open the center into a favorable Exchange French structure with c3 already played. [%cal Ge4d5] }
  4... exd5
  5. Nf3 { Develop smoothly and eye Bb5+! [%cal Gg1f3] }
  5... Nf6
  6. Bb5+ { Pin or force an exchange of dark-squared bishops. [%cal Gf1b5,Rb5e8] }
  6... Bd7
  7. Bxd7+ { Simplify while Black's d5 pawn can become isolated. [%cal Gb5d7] }
  7... Nbxd7
  8. O-O { Castle and prepare Re1 and dxc5. [%cal Ge1g1] }
  8... Be7
  9. dxc5 { Saddle Black with an isolated d5 pawn! [%cal Gd4c5] [%csl Rd5] }
  9... Nxc5
  10. Be3 { Control d4 and blockade the isolated pawn cleanly. [%cal Gc1e3,Ge3d4] }
)
(2... Nc6 { 2...Nc6 Sideline: allows White to build a dream d4 center. }
  3. d4 { Seize the center immediately! [%cal Gd2d4] [%csl Gd4,Ge4] }
  3... cxd4
  4. cxd4 { Form the classic Alapin pawn center. [%cal Gc3d4] [%csl Gd4,Ge4] }
  4... d5
  5. exd5 { Open the center while Black's queen must recapture. [%cal Ge4d5] }
  5... Qxd5
  6. Nf3 { Develop rapidly and guard d4. [%cal Gg1f3,Gf3d4] }
  6... e5
  7. Nc3 { Kick the queen with tempo! [%cal Gb1c3,Rc3d5] }
  7... Bb4
  8. Bd2 { Break the pin and threaten Nxd5! [%cal Gc1d2] }
  8... Bxc3
  9. Bxc3 { Keep the bishop pair aimed down the a1-h8 diagonal! [%cal Gd2c3,Rc3e5] }
  9... e4
  10. Ne5 { Plant the knight actively with Bc4 ideas looming. [%cal Gf3e5] }
)
(2... d6 { 2...d6 Sideline: solid, but concedes full central space to White. }
  3. d4 { Claim the center immediately. [%cal Gd2d4] [%csl Gd4,Ge4] }
  3... Nf6
  4. Bd3 { Defend e4 actively and keep the kingside flexible. [%cal Gf1d3,Gd3e4] }
  4... cxd4
  5. cxd4 { Build the classic central pawn duo. [%cal Gc3d4] [%csl Gd4,Ge4] }
  5... g6
  6. Nc3 { Develop naturally and control d5. [%cal Gb1c3] }
  6... Bg7
  7. Nf3 { Complete kingside development cleanly. [%cal Gg1f3] }
  7... O-O
  8. O-O { Safe king and commanding central space. [%cal Ge1g1] }
  8... Nc6
  9. h3 { Prevent ...Bg4 and keep the d4-e4 center intact. [%cal Gh2h3] }
)
(2... g6 { 2...g6 Fianchetto: Black prepares ...Bg7 before challenging the center. }
  3. d4 { Occupy the center immediately. [%cal Gd2d4] [%csl Gd4,Ge4] }
  3... cxd4
  4. cxd4 { Establish the broad central duo. [%cal Gc3d4] }
  4... d5
  5. exd5 { Open lines before Black's king is safe. [%cal Ge4d5] }
  5... Nf6
  6. Nc3 { Develop and guard d5. [%cal Gb1c3] }
  6... Nxd5
  7. Nf3 { Develop smoothly and prepare Qb3 or Bc4. [%cal Gg1f3] }
  7... Bg7
  8. Qb3 { Pressure d5 and b7 simultaneously! [%cal Gd1b3,Rb3d5,Rb3b7] }
  8... Nxc3
  9. bxc3 { Strengthen d4 and open the b-file! [%cal Gb2c3] }
  9... O-O
  10. Be2 { Prepare O-O with a strong center and open lines. [%cal Gf1e2] }
)
(2... e5 { 2...e5 Closed Center: Black stops d4 directly, leaving d5 permanently weak. }
  3. Nf3 { Develop with tempo against e5. [%cal Gg1f3,Rf3e5] }
  3... Nc6
  4. Bc4 { Aim at f7 and control the weakened d5 square! [%cal Gf1c4,Rc4d5,Rc4f7] [%csl Gd5] }
  4... Nf6
  5. d3 { Defend e4 solidly and prepare O-O and Re1. [%cal Gd2d3] }
  5... Be7
  6. O-O { Castle swiftly before expanding in the center. [%cal Ge1g1] }
  6... O-O
  7. Re1 { Overprotect e4 and prepare Nbd2-f1-e3-d5! [%cal Gf1e1] }
  7... d6
  8. Nbd2 { Start the classic knight maneuver toward the d5 hole. [%cal Gb1d2] }
  8... a6
  9. Bb3 { Preserve the light-squared bishop cleanly. [%cal Gc4b3] }
)
3. e5 { Drive the knight away with tempo and claim kingside space! [%cal Ge4e5,Re5f6] [%csl Ge5] }
3... Nd5
4. d4 { Strike the center immediately to open lines for White's pieces. [%cal Gd2d4] [%csl Gd4] }
4... cxd4
5. Nf3 { Develop first — cxd4 can wait while White accelerates piece play! [%cal Gg1f3] }
5... Nc6
6. cxd4 { Recapture with a strong central foothold and open diagonals. [%cal Gc3d4] [%csl Gd4] }
6... d6
7. Bc4 { Develop with tempo against the d5 knight! [%cal Gf1c4,Rc4d5] }
7... Nb6
8. Bb5 { Pin the c6 knight and threaten d5! [%cal Gc4b5,Rb5c6] }
8... dxe5
9. Nxe5 { Pile onto the pinned c6 knight immediately! [%cal Gf3e5,Re5c6] [%csl Rc6] }
9... Bd7
10. Nc3 { Develop actively and maintain central pressure. [%cal Gb1c3] }
10... e6
11. O-O { Complete development with superior piece activity and space. [%cal Ge1g1] }
`,
    exercisesBySanPly: {
      'c3:3': {
        prompt: 'What is White’s core strategic idea behind 2. c3 in the Alapin Sicilian?',
        choices: [
          'To prepare d2-d4 and recapture with a pawn, building a strong central duo while avoiding Open Sicilian theory',
          'To prepare b2-b4 on move 3',
          'To trade off White’s light-squared bishop immediately',
        ],
        answerIndex: 0,
        explanation:
          '2. c3 supports d2-d4 so White can recapture cxd4 and dominate the center with pawns on d4 and e4.',
      },
      'Na3:11': {
        prompt: 'In the 2...d5 Alapin (3.exd5 Qxd5 4.d4 Nf6 5.Nf3 e6), why does White play 6. Na3!?',
        choices: [
          'To retreat the knight to b1 later',
          'To jump into b5 attacking c7 (and Black’s exposed queen) without blocking the c-pawn',
          'To defend the a2 pawn',
        ],
        answerIndex: 1,
        explanation:
          '6. Na3! eyes b5 (threatening Nc7+) and c4, punishing Black’s early queen sortie while keeping c3 flexible.',
      },
      'Bc4:13': {
        prompt: 'In the 2...Nf6 mainline (3.e5 Nd5 4.d4 cxd4 5.Nf3 Nc6 6.cxd4 d6), what does 7. Bc4 accomplish?',
        choices: [
          'It develops with tempo against the d5 knight and prepares Bb5 pinning c6',
          'It trades off the bishop on d5',
          'It defends the a2 pawn',
        ],
        answerIndex: 0,
        explanation:
          '7. Bc4 forces 7...Nb6, after which 8. Bb5! pins the c6 knight and generates immediate central pressure.',
      },
    },
  },

  {
    id: 'catalog-closed-sicilian-white',
    title: 'Closed Sicilian',
    eco: 'B23-B26',
    color: 'w',
    category: '1.e4',
    tags: ['Semi-Open', 'Closed', 'System', 'Positional'],
    description:
      'Universal, strategic 1.e4 c5 2.Nc3 system with a kingside fianchetto and flexible kingside attack, covering the Botvinnik Fianchetto Mainline, ...Nf6 & ...Rb8 Queenside Push, Classical 2...d6, Early ...d5 Break, Grand Prix Hybrid, 2...a6 Expansion, and 2...g6.',
    variations: [
      'Botvinnik Fianchetto Mainline (2...Nc6 3.g3 g6)',
      'Fianchetto with ...Nf6 & ...Rb8',
      'Classical Setup (2...d6)',
      'Early ...d5 Break (2...e6 3.g3 d5)',
      'Grand Prix Hybrid (2...e6 3.g3 Nc6)',
      'Queenside Expansion (2...a6)',
      'Early Fianchetto (2...g6)',
    ],
    pgn: `
[Event "Closed Sicilian"]
[Site "Chess Lab"]

1. e4 { Stake your claim in the center. [%cal Ge2e4] }
1... c5
2. Nc3 { The Closed Sicilian: control d5 immediately and prepare a harmonious kingside fianchetto with g3 and Bg2. [%cal Gb1c3,Gc3d5,Gg2g3] [%csl Gd5] }
2... Nc6 { Black mirrors White's control over d4. }
(2... d6 { Classical Setup: Black keeps the c6 knight flexible and prepares ...Nf6. }
  3. g3 { Fianchetto the light-squared bishop onto the long diagonal. [%cal Gg2g3,Gf1g2] }
  3... Nc6
  4. Bg2 { Control d5 and clear the kingside. [%cal Gf1g2,Gg2d5] }
  4... Nf6
  5. d3 { Keep the center solid and prepare f4! [%cal Gd2d3,Gf2f4] }
  5... e6
  6. f4 { Launch the classic Closed Sicilian kingside expansion! [%cal Gf2f4] [%csl Gf4] }
  6... Be7
  7. Nf3 { Develop smoothly and prepare O-O. [%cal Gg1f3] }
  7... O-O
  8. O-O { Safe king — now prepare h3 and g4! [%cal Ge1g1] }
  8... Rb8
  9. h3 { Support a future g4 pawn storm and prevent ...Ng4. [%cal Gh2h3,Gg3g4] }
  9... b5
  10. g4 { Begin the direct kingside attack while Black expands on the queenside! [%cal Gg3g4] }
)
(2... e6 { 2...e6 Setup: Black prepares either ...d5 or a flexible ...Nc6 setup. }
  3. g3 { Stick to the core fianchetto setup regardless of Black's pawn structure. [%cal Gg2g3,Gf1g2] }
  3... d5 { Early ...d5 Break: Black challenges the center right away. }
  (3... Nc6 { Grand Prix Hybrid: Black develops naturally, allowing White a sharp f4 advance. }
    4. Bg2 { Control d5 and aim down the h1-a8 diagonal. [%cal Gf1g2,Gg2d5] }
    4... Nf6
    5. d3 { Reinforce e4 and open the c1 bishop. [%cal Gd2d3] }
    5... Be7
    6. f4 { Seize kingside space and threaten e5! [%cal Gf2f4,Ge4e5] [%csl Gf4] }
    6... d5
    7. e5 { Claim a space advantage and kick the f6 knight! [%cal Ge4e5,Re5f6] [%csl Ge5] }
    7... Nd7
    8. Nf3 { Develop and prepare O-O with kingside attacking prospects. [%cal Gg1f3] }
    8... O-O
    9. O-O { Complete development with strong control over the kingside. [%cal Ge1g1] }
  )
  4. exd5 { Open the long diagonal for Bg2! [%cal Ge4d5] }
  4... exd5
  5. Bg2 { Immediately pressure the d5 pawn! [%cal Gf1g2,Rg2d5] [%csl Rd5] }
  5... Nf6
  6. Nge2 { Keep the long diagonal open and prepare d4! [%cal Gg1e2,Gd2d4] }
  6... d4
  7. Ne4 { Centralize the knight actively instead of retreating passively. [%cal Gc3e4] }
  7... Nxe4
  8. Bxe4 { Dominate the central dark and light squares! [%cal Gg2e4] }
  8... Be7
  9. O-O { Castle cleanly and prepare d3 and Nf4. [%cal Ge1g1] }
  9... O-O
  10. d3 { Open the c1 bishop and keep a healthy positional edge. [%cal Gd2d3] }
)
(2... a6 { Queenside Expansion: Black prepares an immediate ...b5 push. }
  3. g3 { Stay calm and fianchetto onto the long diagonal! [%cal Gg2g3,Gf1g2] }
  3... b5
  4. Bg2 { Pressure the long diagonal toward a8! [%cal Gf1g2,Rg2a8] }
  4... Bb7
  5. d3 { Keep e4 rock-solid and prepare f4. [%cal Gd2d3] }
  5... e6
  6. Nh3 { Keep the f-pawn completely unblocked for f4! [%cal Gg1h3,Gf2f4] }
  6... Nf6
  7. O-O { Castle swiftly before launching the kingside storm. [%cal Ge1g1] }
  7... d6
  8. f4 { Claim kingside space and threaten f5 or g4. [%cal Gf2f4] [%csl Gf4] }
  8... Be7
  9. g4 { Launch a fierce kingside attack! [%cal Gg3g4] }
)
(2... g6 { Early Fianchetto: Black mirrors White's setup without committing the b8 knight. }
  3. g3 { Fianchetto symmetrically and control d5. [%cal Gg2g3,Gf1g2] }
  3... Bg7
  4. Bg2 { Claim the h1-a8 diagonal. [%cal Gf1g2,Gg2d5] }
  4... d6
  5. d3 { Solidify e4 and open the c1 bishop. [%cal Gd2d3] }
  5... e6
  6. Be3 { Prepare Qd2 and Bh6 to trade off Black's prized g7 bishop! [%cal Gc1e3,Gd1d2,Ge3h6] }
  6... Ne7
  7. Qd2 { Connect the battery aimed at h6! [%cal Gd1d2,Ge3h6] }
  7... h6
  8. Nge2 { Keep the f-pawn free and control d4. [%cal Gg1e2] }
  8... Nbc6
  9. O-O { Complete development with flexible d4 or f4 plans. [%cal Ge1g1] }
)
3. g3 { Fianchetto the light-squared bishop to dominate the d5 square. [%cal Gg2g3,Gf1g2] }
3... g6
4. Bg2 { Claim the long diagonal and prepare d3 and Be3. [%cal Gf1g2,Gg2d5] [%csl Gd5] }
4... Bg7
5. d3 { Keep the center rock-solid and open the c1-h6 diagonal. [%cal Gd2d3,Gc1e3] }
5... d6
6. Be3 { The classic Botvinnik-style setup: prepare Qd2 and Bh6 to eliminate Black's fianchettoed bishop! [%cal Gc1e3,Gd1d2,Ge3h6] }
6... e6
(6... Nf6 { ...Nf6 & ...Rb8 Sideline: Black develops the knight to f6 and races on the queenside. }
  7. h3 { Stop ...Ng4 harassing the e3 bishop! [%cal Gh2h3,Rh3g4] }
  7... O-O
  8. Qd2 { Connect the battery and prepare Bh6 or f4. [%cal Gd1d2,Ge3h6] }
  8... Rb8
  9. Nge2 { Develop cleanly without blocking the f-pawn. [%cal Gg1e2] }
  9... b5
  10. O-O { Castle safely before meeting ...b4 with Nd1. [%cal Ge1g1] }
  10... b4
  11. Nd1 { Reroute calmly — White keeps all pieces coordinated for a kingside push! [%cal Gc3d1] }
)
7. Qd2 { Form the Be3+Qd2 battery aiming at h6! [%cal Gd1d2,Ge3h6] [%csl Gh6] }
7... Nge7
8. Nge2 { Keep the f-pawn free and prepare O-O or Bh6. [%cal Gg1e2] }
8... O-O
9. Bh6 { Trade off Black's strongest kingside defender! [%cal Ge3h6,Rh6g7] [%csl Rg7] }
9... Nd4
10. Bxg7 { Remove the dark-squared bishop to weaken Black's kingside dark squares. [%cal Gh6g7] }
10... Kxg7
11. O-O { Castle with an easy attack via f4, Nd1-e3, or h4! [%cal Ge1g1] }
`,
    exercisesBySanPly: {
      'Be3:11': {
        prompt: 'In the Closed Sicilian mainline (2...Nc6 3.g3 g6 4.Bg2 Bg7 5.d3 d6), what is the key plan behind 6. Be3 and 7. Qd2?',
        choices: [
          'To prepare Bh6, trading off Black’s fianchettoed g7 bishop and weakening Black’s kingside dark squares',
          'To trade queens on d2 immediately',
          'To defend the b2 pawn',
        ],
        answerIndex: 0,
        explanation:
          'The Be3 + Qd2 + Bh6 battery eliminates Black’s best kingside defender, setting up a strong kingside attack.',
      },
      'Nge2:15': {
        prompt: 'Why does White often develop the kingside knight to e2 (instead of f3) in the Closed Sicilian?',
        choices: [
          'Because Nf3 is illegal after g3',
          'To keep the f-pawn unblocked for f2-f4 and leave the g2 bishop’s long diagonal wide open',
          'To trade the knight on c3',
        ],
        answerIndex: 1,
        explanation:
          'Nge2 keeps the h1-a8 diagonal unobstructed for Bg2 and lets White launch f2-f4 whenever the moment is right.',
      },
      'Bg2:9': {
        prompt: 'Against 2...e6 3.g3 d5 4.exd5 exd5, why is 5. Bg2 immediately effective?',
        choices: [
          'It puts direct pressure on the d5 pawn along the newly opened h1-a8 diagonal',
          'It threatens checkmate on g7',
          'It traps Black’s rook on a8',
        ],
        answerIndex: 0,
        explanation:
          'With the e-pawn traded off, Bg2 eyes d5 immediately, forcing Black to defend or push ...d4 and concede the e4 square.',
      },
    },
  },

  {
    id: 'catalog-smith-morra-white',
    title: 'Smith-Morra Gambit',
    eco: 'B21',
    color: 'w',
    category: '1.e4',
    tags: ['Gambit', 'Aggressive', 'Tactical', 'Semi-Open'],
    description:
      'High-octane Anti-Sicilian gambit (1.e4 c5 2.d4 cxd4 3.c3) trading a pawn for rapid development, open c- and d-files, and attacking chances, covering the Classical Accepted, Siberian Trap Refutation, Scheveningen ...a6, Finegold/Fianchetto 4...g6, and Declined 3...Nf6, 3...d3, and 3...d5.',
    variations: [
      'Accepted: Classical Setup (...Nc6, ...e6, ...d6)',
      'Siberian Trap Refutation (6...Qc7)',
      'Scheveningen / Early ...a6 Setup',
      'Finegold / Fianchetto Setup (4...g6)',
      'Declined: Alapin Transposition (3...Nf6)',
      'Declined: Push Variation (3...d3)',
      'Declined: Center Counter (3...d5)',
    ],
    pgn: `
[Event "Smith-Morra Gambit"]
[Site "Chess Lab"]

1. e4 { Seize central space immediately. [%cal Ge2e4] }
1... c5
2. d4 { Challenge the Sicilian flank pawn right away! [%cal Gd2d4] }
2... cxd4
3. c3! { The Smith-Morra Gambit! Offer a pawn to gain a huge lead in development and open the c- and d-files for your rooks. [%cal Gc2c3,Rc3d4] [%csl Gc3] }
3... dxc3 { Smith-Morra Accepted: Black grabs the pawn and challenges White to generate an attack. }
(3... Nf6 { Declined: Alapin Transposition — Black attacks e4 instead of taking on c3. }
  4. e5 { Drive the knight away with tempo! [%cal Ge4e5,Re5f6] [%csl Ge5] }
  4... Nd5
  5. Nf3 { Develop first and prepare Bc4! [%cal Gg1f3] }
  5... Nc6
  6. Bc4 { Hit the d5 knight immediately! [%cal Gf1c4,Rc4d5] }
  6... Nb6
  7. Bb3 { Tuck the bishop onto the deadly a2-g8 diagonal! [%cal Gc4b3,Rb3f7] }
  7... d5
  8. exd6 { Open the e-file cleanly! [%cal Ge5d6] }
  8... Qxd6
  9. O-O { Castle rapidly while Black's pieces are tangled. [%cal Ge1g1] }
  9... Be6
  10. Na3 { Develop with Nb5 ideas targeting d4 and c7. [%cal Gb1a3,Ga3b5] }
)
(3... d3 { Declined: Push Variation — Black returns the pawn to slow White down. }
  4. Bxd3 { Recapture with free development! [%cal Gf1d3] }
  4... Nc6
  5. Nf3 { Develop smoothly and prepare c4 to build a Maroczy Bind! [%cal Gg1f3] }
  5... d6
  6. O-O { Castle swiftly before clamping down on d5. [%cal Ge1g1] }
  6... Nf6
  7. c4! { Establish a commanding Maroczy Bind controlling d5! [%cal Gc3c4,Gc4d5] [%csl Gd5] }
  7... g6
  8. Nc3 { Develop actively with superior central space. [%cal Gb1c3] }
  8... Bg7
  9. h3 { Stop ...Bg4 and keep full control. [%cal Gh2h3] }
  9... O-O
  10. Be3 { Complete development with a clear positional edge. [%cal Gc1e3] }
)
(3... d5 { Declined: Center Counter — Black strikes back in the center immediately. }
  4. exd5 { Open the center while Black's queen must recapture. [%cal Ge4d5] }
  4... Qxd5
  5. cxd4 { Recapture with a strong central pawn and open c-file! [%cal Gc3d4] [%csl Gd4] }
  5... Nc6
  6. Nf3 { Defend d4 and develop rapidly. [%cal Gg1f3,Gf3d4] }
  6... Bg4
  7. Nc3 { Hit the queen with tempo! [%cal Gb1c3,Rc3d5] }
  7... Qa5
  8. d5 { Gain central space with tempo against the c6 knight! [%cal Gd4d5,Rd5c6] [%csl Gd5] }
  8... O-O-O
  9. Bd2 { Break the pin and threaten Nb5 or Rc1! [%cal Gc1d2] }
)
4. Nxc3 { Develop with tempo while opening both the c-file and d-file! [%cal Gb1c3] }
4... Nc6
(4... g6 { Finegold / Fianchetto Setup: Black prepares ...Bg7 to fight for the long diagonal. }
  5. Nf3 { Develop smoothly and prepare Bc4. [%cal Gg1f3] }
  5... Bg7
  6. Bc4 { Aim straight at f7! [%cal Gf1c4,Rc4f7] [%csl Rf7] }
  6... Nc6
  7. e5! { Disrupt Black's kingside development and clamp down on f6! [%cal Ge4e5] [%csl Ge5] }
  7... Nh6
  8. O-O { Castle swiftly and prepare Bf4 or Re1. [%cal Ge1g1] }
  8... O-O
  9. Bf4 { Complete development with strong attacking pressure against Black's kingside. [%cal Gc1f4] }
)
5. Nf3 { Develop rapidly and prepare Bc4 and O-O. [%cal Gg1f3] }
5... e6
(5... d6 { Scheveningen / Early ...a6 Setup: Black delays ...e6 to play ...a6 and ...Nf6. }
  6. Bc4 { Target f7 immediately. [%cal Gf1c4,Rc4f7] [%csl Rf7] }
  6... a6
  7. O-O { Castle quickly and prepare Bf4 and Qe2. [%cal Ge1g1] }
  7... Nf6
  8. Bf4 { Control the d6 square and prepare e5 or Qe2! [%cal Gc1f4,Rf4d6] }
  8... Bg4
  9. h3 { Question the bishop immediately. [%cal Gh2h3,Rh3g4] }
  9... Bxf3
  10. Qxf3 { Bring the queen out actively and prepare Rfd1. [%cal Gd1f3] }
  10... e6
  11. Rfd1 { Seize the open d-file directly opposite Black's d6 pawn and queen! [%cal Gf1d1,Rd1d6] }
)
6. Bc4 { Aim at f7 and clear the kingside for castling! [%cal Gf1c4,Rc4f7] [%csl Rf7] }
6... d6
(6... Qc7 { The Siberian Trap setup! Black prepares ...Nf6 and ...Ng4 targeting h2 and c4. }
  7. O-O { Castle calmly — we know the exact refutation! [%cal Ge1g1] }
  7... Nf6
  8. Qe2 { Guard e4 and clear d1 for the rook — now watch for ...Ng4! [%cal Gd1e2] }
  8... Ng4 { The Siberian Trap! Threatening ...Nd4! — never play 9.h3?? Nd4! }
  9. Nb5! { The clean refutation! Kick the queen before playing h3 so ...Nd4 is harmless! [%cal Gc3b5,Rb5c7] [%csl Rb5] }
  9... Qb8
  10. h3 { Now safely kick the g4 knight back! [%cal Gh2h3,Rh3g4] }
  10... h5
  11. Rd1 { Seize the open d-file with a crushing lead in development! [%cal Gf1d1] }
)
7. O-O { Castle swiftly so Rd1 and Qe2 can follow! [%cal Ge1g1] }
7... Nf6
8. Qe2 { Connect the rooks and prepare Rd1! [%cal Gd1e2,Gf1d1] }
8... Be7
9. Rd1 { Place the rook on the open d-file directly facing Black's queen! [%cal Gf1d1,Rd1d8] [%csl Rd6] }
9... e5
10. h3 { Stop ...Bg4 and keep full control over d5! [%cal Gh2h3,Rh3g4] }
10... O-O
11. Be3 { Complete development — Rac1 and Nd5/Bb5 are coming next! [%cal Gc1e3] }
`,
    exercisesBySanPly: {
      'c3:5': {
        prompt: 'What compensation does White get for the gambited pawn in the Smith-Morra Gambit (3. c3 dxc3 4. Nxc3)?',
        choices: [
          'Rapid development, open c- and d-files for White’s rooks, and direct kingside attacking chances',
          'A permanent extra pawn in the endgame',
          'A closed, locked pawn center',
        ],
        answerIndex: 0,
        explanation:
          'White gets effortless development (Nf3, Bc4, O-O, Qe2, Rd1) and open central files while Black struggles to untangle.',
      },
      'Nb5:17': {
        prompt: 'In the Siberian Trap (6...Qc7 7.O-O Nf6 8.Qe2 Ng4), why must White play 9. Nb5! instead of 9. h3??',
        choices: [
          'Because 9. h3?? allows 9...Nd4! forking White’s queen and f3 knight with mate on h2 threatened',
          'Because 9. h3 is illegal',
          'Because 9. Nb5 immediately wins the queen',
        ],
        answerIndex: 0,
        explanation:
          '9. h3?? walks straight into 9...Nd4! winning on the spot. 9. Nb5! drives Black’s queen off the b8-h2 diagonal first.',
      },
      'Rd1:17': {
        prompt: 'In the Classical Smith-Morra Accepted (7.O-O Nf6 8.Qe2 Be7), why is 9. Rd1 such a thematic move?',
        choices: [
          'It prepares to trade rooks on d1',
          'It seizes the open d-file directly facing Black’s d6 pawn and queen, setting up e5 and tactical breakthroughs',
          'It defends the a1 square',
        ],
        answerIndex: 1,
        explanation:
          'Rd1 puts intense X-ray pressure on Black’s d6 pawn and queen, often threatening e5! or Nb5 tactics.',
      },
    },
  },

  {
    id: 'catalog-rossolimo-moscow-white',
    title: 'Sicilian: Rossolimo',
    eco: 'B30-B31',
    color: 'w',
    category: '1.e4',
    tags: ['Semi-Open', 'Positional', 'Solid'],
    description:
      'Elite grandmaster Anti-Sicilian (1.e4 c5 2.Nf3 Nc6 3.Bb5) fighting for structural dominance and rapid castling, covering 3...g6 Mainline, Classical 3...e6, Gurgenidze 3...d6, 3...Nd4, 3...Qb6, 3...Nf6, and 3...a6.',
    variations: [
      'Fianchetto Mainline (3...g6)',
      'Classical 3...e6',
      'Gurgenidze / 3...d6',
      '3...Nd4 Sideline',
      '3...Qb6 Queen Sideline',
      '3...Nf6 Counterattack',
      '3...a6 Direct Question',
    ],
    pgn: `
[Event "Sicilian: Rossolimo"]
[Site "Chess Lab"]

1. e4 { Claim central space right away. [%cal Ge2e4] }
1... c5
2. Nf3 { Develop naturally and keep d4 or Bb5 open. [%cal Gg1f3] }
2... Nc6
3. Bb5! { The Rossolimo Sicilian: challenge the c6 knight immediately to damage Black's structure or seize rapid kingside development! [%cal Gf1b5,Rb5c6] [%csl Rc6] }
3... g6 { The Fianchetto Mainline: Black prepares ...Bg7 and welcomes a structural battle. }
(3... e6 { Classical 3...e6: Black prepares ...Nge7 so they can recapture on c6 with a knight if White delays. }
  4. Bxc6! { Take immediately while Black must recapture with a pawn! [%cal Gb5c6] [%csl Rc6] }
  4... bxc6
  5. d3 { Keep the center closed and aim for a dark-square bind! [%cal Gd2d3] }
  5... Ne7
  6. Qe2 { Guard e4 and prepare h4 or e5! [%cal Gd1e2] }
  6... Ng6
  7. h4! { Gain kingside space and harass the g6 knight immediately! [%cal Gh2h4,Gh4h5] }
  7... h5
  8. e5 { Clamp down on d6 and f6 while Black's doubled c-pawns are static! [%cal Ge4e5] [%csl Gd6] }
  8... f6
  9. Nc3 { Develop actively and eye Ne4. [%cal Gb1c3] }
  9... Qc7
  10. exf6 { Break up Black's kingside pawn structure cleanly. [%cal Ge5f6] }
  10... gxf6
)
(3... d6 { Gurgenidze / 3...d6: Black pins down e5 and prepares ...Bd7 to avoid doubled pawns. }
  4. O-O { Castle swiftly — the bishop on b5 can retreat smoothly to f1 later! [%cal Ge1g1] }
  4... Bd7
  5. Re1 { Overprotect e4 and prepare c3 and d4! [%cal Gf1e1,Gc2c3,Gd2d4] }
  5... Nf6
  6. c3 { Prepare d4 and give the bishop a flexible future. [%cal Gc2c3,Gd2d4] }
  6... a6
  7. Bf1 { The classic Rossolimo retreat: clear the e-file and prepare d4! [%cal Gb5f1,Gd2d4] }
  7... Bg4
  8. h3 { Question the bishop immediately. [%cal Gh2h3,Rh3g4] }
  8... Bxf3
  9. Qxf3 { Claim the bishop pair and prepare d3 or Qd1-d4. [%cal Gd1f3] }
  9... g6
  10. d3 { Keep a solid, harmonious position with the bishop pair. [%cal Gd2d3] }
)
(3... Nd4 { 3...Nd4 Sideline: Black tries to trade knights and avoid structural damage. }
  4. Nxd4 { Trade immediately so Black's d4 pawn becomes a target! [%cal Gf3d4] }
  4... cxd4
  5. O-O { Castle swiftly before undermining d4 with c3! [%cal Ge1g1] }
  5... g6
  6. c3! { Attack the overextended d4 pawn immediately! [%cal Gc2c3,Rc3d4] [%csl Rd4] }
  6... Bg7
  7. cxd4 { Open the center and win the central space battle. [%cal Gc3d4] }
  7... Bxd4
  8. Nc3 { Develop with tempo and prepare d3 and Bc4. [%cal Gb1c3] }
  8... a6
  9. Bc4 { Aim at f7 and dominate the dark squares. [%cal Gb5c4,Rc4f7] }
  9... e6
  10. d3 { Open the c1 bishop with easy, active development. [%cal Gd2d3] }
)
(3... Qb6 { 3...Qb6 Queen Sideline: Black attacks the b5 bishop immediately. }
  4. Nc3 { Defend b5 and threaten Nd5! [%cal Gb1c3,Gc3b5,Gc3d5] }
  4... e6
  5. O-O { Castle rapidly while Black's queen is exposed. [%cal Ge1g1] }
  5... Nd4
  6. Bc4 { Keep the bishop active on the a2-g8 diagonal! [%cal Gb5c4,Rc4f7] }
  6... a6
  7. Re1 { Overprotect e4 and prepare d3. [%cal Gf1e1] }
  7... Ne7
  8. d3 { Solidify e4 and open the c1 bishop. [%cal Gd2d3] }
  8... Nec6
  9. Nxd4 { Simplify cleanly and avoid getting cramped. [%cal Gf3d4] }
  9... cxd4
  10. Ne2 { Reroute smoothly with a safer king and active pieces. [%cal Gc3e2] }
)
(3... Nf6 { 3...Nf6 Counterattack: Black attacks e4 right away. }
  4. Nc3 { Defend e4 and prepare e5! [%cal Gb1c3,Ge4e5] }
  4... Nd4
  5. e5! { Kick the f6 knight immediately! [%cal Ge4e5,Re5f6] [%csl Ge5] }
  5... Nxb5
  6. Nxb5 { Recapture with tempo and dominate the center. [%cal Gc3b5] }
  6... Nd5
  7. O-O { Castle swiftly and prepare d4 or c4. [%cal Ge1g1] }
  7... a6
  8. Nc3 { Trade off Black's centralized knight! [%cal Gb5c3,Rc3d5] }
  8... Nxc3
  9. dxc3 { Open the d-file and c1 bishop with a strong lead in development. [%cal Gd2c3] }
  9... d5
  10. exd6 { Open lines against Black's uncastled king! [%cal Ge5d6] }
)
(3... a6 { 3...a6 Direct Question: Black forces White's decision on move 4. }
  4. Bxc6 { Double Black's c-pawns immediately! [%cal Gb5c6] [%csl Rc6] }
  4... bxc6
  5. O-O { Castle rapidly before striking in the center. [%cal Ge1g1] }
  5... d6
  6. Re1 { Overprotect e4 and prepare c3 and d4. [%cal Gf1e1] }
  6... e5
  7. c3 { Prepare the d2-d4 central break! [%cal Gc2c3,Gd2d4] [%csl Gd4] }
  7... Nf6
  8. d4 { Break open the center while Black's pawns are inflexible! [%cal Gd2d4] }
  8... cxd4
  9. cxd4 { Seize the central space and open the c-file. [%cal Gc3d4] }
  9... Qc7
  10. Nc3 { Complete development with a clear positional advantage. [%cal Gb1c3] }
)
4. Bxc6 { Trade on c6 to saddle Black with doubled pawns and play for a clean structural edge! [%cal Gb5c6] [%csl Rc6] }
4... dxc6
5. d3 { Keep the center solid and prepare h3, Be3, and Qd2. [%cal Gd2d3] }
5... Bg7
6. h3 { Prevent ...Bg4 pinning the f3 knight! [%cal Gh2h3,Rh3g4] [%csl Gg4] }
6... Nf6
7. Nc3 { Develop naturally and control d5 and e4. [%cal Gb1c3] }
7... O-O
8. Be3 { Target the c5 pawn and prepare Qd2 + Bh6! [%cal Gc1e3,Re3c5,Gd1d2] [%csl Rc5] }
8... b6
9. Qd2 { Connect the battery aimed at h6! [%cal Gd1d2,Ge3h6] [%csl Gh6] }
9... e5
10. Bh6 { Trade off Black's prized dark-squared bishop! [%cal Ge3h6,Rh6g7] [%csl Rg7] }
10... Qd6
11. O-O { Castle with a rock-solid structure and lasting pressure on Black's doubled c-pawns. [%cal Ge1g1] }
`,
    exercisesBySanPly: {
      'Bb5:5': {
        prompt: 'What is White’s main strategic objective with 3. Bb5 in the Rossolimo Sicilian?',
        choices: [
          'To damage Black’s queenside pawn structure with Bxc6 or secure rapid development without entering Open Sicilian theory',
          'To win the c5 pawn on move 4',
          'To force a queen trade on move 5',
        ],
        answerIndex: 0,
        explanation:
          '3. Bb5 puts immediate pressure on c6, often doubling Black’s c-pawns and giving White an easy, structured plan with O-O, Be3, and Qd2.',
      },
      'Bxc6:7': {
        prompt: 'Against 3...e6 in the Rossolimo, why does White take immediately with 4. Bxc6!?',
        choices: [
          'Because waiting lets Black play ...Nge7 and recapture on c6 with a knight instead of doubling pawns',
          'Because the b5 bishop is trapped',
          'Because 4. Bxc6 wins a pawn',
        ],
        answerIndex: 0,
        explanation:
          'After 3...e6, Black threatens ...Nge7 so Bxc6 would be met by ...Nxc6. Taking immediately forces 4...bxc6 and locks in doubled pawns.',
      },
      'Bh6:19': {
        prompt: 'In the 3...g6 Rossolimo mainline (4.Bxc6 dxc6 5.d3 Bg7 6.h3 Nf6 7.Nc3 O-O 8.Be3 b6 9.Qd2 e5), why does White play 10. Bh6?',
        choices: [
          'To sacrifice the bishop on g7',
          'To trade off Black’s strong fianchettoed bishop and weaken Black’s kingside dark squares',
          'To defend the h3 pawn',
        ],
        answerIndex: 1,
        explanation:
          'Eliminating Black’s g7 bishop removes Black’s best defender and neutralizes Black’s bishop pair.',
      },
    },
  },

  {
    id: 'catalog-ponziani-white',
    title: 'Ponziani Opening',
    eco: 'C44',
    color: 'w',
    category: '1.e4',
    tags: ['Open', 'Tactical', 'Positional'],
    description:
      'Practical, tricky 1.e4 e5 2.Nf3 Nc6 3.c3 surprise weapon preparing an immediate d2-d4 pawn center, covering the Jaenisch Counterattack 3...Nf6, 4...exd4, Ponziani Countergambit 3...f5, Steinitz Central Counter 3...d5, Leonhardt 3...Be7, Classical 3...Bc5, and 3...d6.',
    variations: [
      'Jaenisch Counterattack (3...Nf6 4.d4 Nxe4)',
      'Jaenisch: 4...exd4 Sideline',
      'Ponziani Countergambit (3...f5)',
      'Steinitz / Central Counter (3...d5)',
      'Leonhardt Defense (3...Be7)',
      'Classical 3...Bc5',
      'Solid 3...d6',
    ],
    pgn: `
[Event "Ponziani Opening"]
[Site "Chess Lab"]

1. e4 { Stake your claim in the center. [%cal Ge2e4] }
1... e5
2. Nf3 { Develop with tempo against e5. [%cal Gg1f3,Rf3e5] }
2... Nc6
3. c3! { The Ponziani Opening: prepare a broad d2-d4 pawn center immediately without committing the f1 bishop! [%cal Gc2c3,Gd2d4] [%csl Gd4] }
3... Nf6 { The Jaenisch Counterattack: Black develops and counterattacks e4 right away. }
(3... d5 { Steinitz / Central Counter: Black strikes back in the center immediately. }
  4. Qa4! { Pin the c6 knight and threaten Nxe5! [%cal Gd1a4,Ra4c6,Rf3e5] [%csl Rc6,Re5] }
  4... f6
  5. Bb5 { Pile onto the pinned c6 knight! [%cal Gf1b5,Rb5c6] }
  5... Nge7
  6. exd5 { Open the center while Black's king is still uncastled! [%cal Ge4d5] }
  6... Qxd5
  7. O-O { Castle swiftly and prepare d4! [%cal Ge1g1] }
  7... Bd7
  8. d4 { Blast open the center against Black's awkward kingside! [%cal Gd2d4] [%csl Gd4] }
  8... exd4
  9. cxd4 { Form a strong central pawn while opening c3 for the knight. [%cal Gc3d4] }
  9... a6
  10. Nc3 { Develop with tempo against Black's queen! [%cal Gb1c3,Rc3d5] }
)
(3... f5 { The Ponziani Countergambit: Black tries an aggressive kingside counterstrike. }
  4. d4! { Counter in the center immediately — never take passively on f5! [%cal Gd2d4] [%csl Gd4] }
  4... fxe4
  5. Nxe5 { Jump into e5 and eye Qh5+ or Bb5! [%cal Gf3e5] [%csl Ge5] }
  5... Nf6
  6. Bb5 { Pin the c6 knight and clear the kingside for castling. [%cal Gf1b5,Rb5c6] }
  6... Be7
  7. O-O { Castle swiftly while Black's king is weakened on the a2-g8 diagonal. [%cal Ge1g1] }
  7... O-O
  8. f3 { Undermine Black's e4 pawn and open the f-file! [%cal Gf2f3,Rf3e4] }
  8... d6
  9. Nxc6 { Damage Black's queenside pawns immediately. [%cal Ge5c6] }
  9... bxc6
  10. Bxc6 { Win the c6 pawn and attack the a8 rook! [%cal Gb5c6,Rc6a8] }
)
(3... Be7 { The Leonhardt Defense: solid, but concedes central space. }
  4. d4 { Seize the center immediately! [%cal Gd2d4] [%csl Gd4,Ge4] }
  4... Nf6
  5. d5 { Drive the c6 knight back to b8 and gain massive space! [%cal Gd4d5,Rd5c6] [%csl Gd5] }
  5... Nb8
  6. Bd3 { Defend e4 cleanly and prepare O-O. [%cal Gf1d3,Gd3e4] }
  6... d6
  7. O-O { Castle with a huge central space advantage. [%cal Ge1g1] }
  7... O-O
  8. c4 { Clamp down on the center before developing Nc3. [%cal Gc3c4] }
  8... Nbd7
  9. Nc3 { Develop actively with easy play on both wings. [%cal Gb1c3] }
  9... Nc5
  10. Bc2 { Preserve the strong light-squared bishop. [%cal Gd3c2] }
)
(3... Bc5 { Classical 3...Bc5: lets White build a dream d4-e4 center with tempo! }
  4. d4! { Strike the center and hit the c5 bishop! [%cal Gd2d4,Rd4c5] [%csl Gd4] }
  4... exd4
  5. cxd4 { Form the full central pawn duo with tempo! [%cal Gc3d4,Rd4c5] [%csl Gd4,Ge4] }
  5... Bb4+
  6. Bd2 { Trade off Black's active bishop cleanly. [%cal Gc1d2] }
  6... Bxd2+
  7. Nbxd2 { Recapture smoothly while keeping the center intact. [%cal Gb1d2] }
  7... d5
  8. exd5 { Open the e-file cleanly. [%cal Ge4d5] }
  8... Qxd5
  9. Bc4 { Develop with tempo against Black's queen! [%cal Gf1c4,Rc4d5] }
  9... Qd6
  10. O-O { Castle with a strong lead in development and easy central play. [%cal Ge1g1] }
)
(3... d6 { Solid 3...d6: passive, allowing White an uncontested central takeover. }
  4. d4 { Claim the center right away! [%cal Gd2d4] [%csl Gd4,Ge4] }
  4... Nf6
  5. d5 { Gain space with tempo against the c6 knight! [%cal Gd4d5,Rd5c6] }
  5... Ne7
  6. Bd3 { Defend e4 solidly and prepare O-O and c4. [%cal Gf1d3] }
  6... Ng6
  7. O-O { Castle swiftly before expanding on the queenside. [%cal Ge1g1] }
  7... Be7
  8. c4 { Build a commanding King's Indian-style space clamp! [%cal Gc3c4] }
  8... O-O
  9. Nc3 { Develop cleanly with superior central space. [%cal Gb1c3] }
)
4. d4! { Ignore the attack on e4 and strike the center immediately! [%cal Gd2d4,Rd4e5] [%csl Gd4] }
4... Nxe4
(4... exd4 { Jaenisch 4...exd4: allows White to push e5 with a strong initiative. }
  5. e5! { Kick the f6 knight immediately and claim kingside space! [%cal Ge4e5,Re5f6] [%csl Ge5] }
  5... Nd5
  6. cxd4 { Recapture with a strong central foothold. [%cal Gc3d4] [%csl Gd4,Ge5] }
  6... Bb4+
  7. Bd2 { Block the check cleanly. [%cal Gc1d2] }
  7... Bxd2+
  8. Qxd2 { Keep the b1 knight free for c3 and connect rooks. [%cal Gd1d2] }
  8... d6
  9. Bb5 { Pin the c6 knight and prepare O-O. [%cal Gf1b5,Rb5c6] }
  9... O-O
  10. O-O { Safe king and active central play. [%cal Ge1g1] }
)
5. d5! { Drive the c6 knight away before reclaiming the e5 pawn! [%cal Gd4d5,Rd5c6] [%csl Gd5] }
5... Ne7
6. Nxe5 { Win the e5 pawn back with active piece play! [%cal Gf3e5] [%csl Ge5] }
6... Ng6
7. Bd3 { Develop with tempo against the e4 knight — if 7...Nxf2?! White gets a raging attack! [%cal Gf1d3,Rd3e4] }
7... Nxf2
8. Kxf2 { Accept the piece sacrifice calmly — Re1 is coming! [%cal Ge1f2] }
8... Nxe5
9. Re1 { Pin the e5 knight immediately against Black's uncastled king! [%cal Gf1e1,Re1e5] [%csl Re5] }
9... Qf6+
10. Kg1 { Tuck the king away safely — the e5 knight is still pinned! [%cal Gf2g1] }
10... Bc5+
11. Kh1 { Step into total safety with a strong extra piece and e-file pressure. [%cal Gg1h1] }
11... O-O
`,
    exercisesBySanPly: {
      'c3:5': {
        prompt: 'What is White’s main strategic goal with 3. c3 in the Ponziani Opening?',
        choices: [
          'To prepare d2-d4 right away and establish a strong central pawn duo',
          'To prepare Qb3 on move 4 exclusively',
          'To trade off all minor pieces immediately',
        ],
        answerIndex: 0,
        explanation:
          '3. c3 supports an immediate 4. d4! strike, aiming to build a classical d4-e4 center while sidestepping main-line Spanish and Italian theory.',
      },
      'Qa4:7': {
        prompt: 'Against 3...d5 in the Ponziani, why is 4. Qa4! White’s strongest reply?',
        choices: [
          'It pins the c6 knight to Black’s king and immediately threatens 5. Nxe5',
          'It prepares to castle queenside on move 5',
          'It defends the a2 pawn',
        ],
        answerIndex: 0,
        explanation:
          '4. Qa4! pins c6, forcing Black into awkward concessions like 4...f6 to hold the e5 pawn.',
      },
      'd5:9': {
        prompt: 'In the Jaenisch Counterattack (3...Nf6 4.d4 Nxe4), why does White push 5. d5! before recapturing on e5?',
        choices: [
          'To trap Black’s queen',
          'To drive the c6 knight off its active square with tempo before winning e5 back',
          'To prevent Black from castling',
        ],
        answerIndex: 1,
        explanation:
          '5. d5! kicks the c6 knight to a passive square (5...Ne7 or 5...Nb8), after which 6. Nxe5 gives White an active center and rapid development.',
      },
    },
  },
];

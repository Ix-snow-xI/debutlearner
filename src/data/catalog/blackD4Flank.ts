import type { CatalogOpening } from './types';

export const BLACK_D4_FLANK_OPENINGS: CatalogOpening[] = [
  {
    id: 'catalog-qgd-black',
    title: "Queen's Gambit Declined",
    eco: 'D30-D69',
    color: 'b',
    category: '1.d4',
    tags: ['Positional', 'Solid', 'Closed'],
    description:
      'Timeless classical pillar against 1.d4 built on a rock-solid d5 anchor, covering the Orthodox Defense, Harrwitz Attack, Exchange Variation, Ragozin, Catalan, and London System.',
    variations: [
      'Orthodox Defense (4.Bg5 Be7 7.Rc1)',
      'Orthodox Queen Move (7.Qc2)',
      'Harrwitz Attack (4.Bf4)',
      'Exchange Variation (4.cxd5)',
      'Ragozin Defense (4.Nf3 Bb4)',
      'Catalan Opening (3.Nf3 Nf6 4.g3)',
      'Quiet 3.Nf3 Nf6 4.e3',
      'London System (2.Bf4)',
    ],
    pgn: `
[Event "Queen's Gambit Declined"]
[Site "Chess Lab"]

1. d4
1... d5 { Claim a classical central foothold immediately. [%cal Gd7d5] [%csl Gd5] }
2. c4
(2. Bf4 { The London System: White develops the dark-squared bishop before e3. }
  2... Nf6 { Control e4 and develop naturally. [%cal Gg8f6,Gf6e4] }
  3. e3
  3... c5! { Immediately challenge White's d4 stronghold and open lines on the queenside. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  4. c3
  4... Nc6 { Develop actively and increase pressure on d4 and e5. [%cal Gb8c6] }
  5. Nd2
  5... e6 { Solidify d5 and prepare ...Bd6 to contest White's f4 bishop. [%cal Ge7e6,Gf8d6] }
  6. Ngf3
  6... Bd6! { Challenge White's prized London bishop right away. [%cal Gf8d6,Rd6f4] }
  7. Bg3
  7... O-O { Castle safely with a harmonious setup. [%cal Ge8g8] }
  8. Bd3
  8... b6 { Prepare ...Bb7 and ...Qc7 with counterplay along the central files. [%cal Gb7b6,Gc8b7] }
  9. O-O
  9... Bb7 { Complete development with full central equality. [%cal Gc8b7] }
)
2... e6 { Defend d5 with a pawn so Black keeps a strong central presence even after cxd5. [%cal Ge7e6,Ge6d5] }
3. Nc3 { White builds pressure on d5 and prepares Bg5, Bf4, or cxd5. }
(3. Nf3 { White delays Nc3, often steering toward the Catalan or quiet systems. }
  3... Nf6 { Develop naturally and reinforce d5. [%cal Gg8f6,Gf6d5] }
  4. g3 { The Catalan Opening: White fianchettoes on g2 to pressure the long diagonal. }
  (4. e3 { Quiet 4.e3 setup: White avoids early tension and plays for slow development. }
    4... Be7 { Develop calmly and prepare castling. [%cal Gf8e7] }
    5. Bd3
    5... O-O { Castle early before committing the queenside pieces. [%cal Ge8g8] }
    6. O-O
    6... dxc4 { Wait for Bd3 before taking on c4 so White's bishop moves twice. [%cal Gd5c4] }
    7. Bxc4
    7... c5! { Strike the center immediately and equalize comfortably. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
    8. Nc3
    8... a6 { Prepare ...b5 with tempo against White's c4 bishop. [%cal Ga7a6,Gb7b5] }
    9. a4
    9... Nc6 { Develop with pressure on d4 and active piece play. [%cal Gb8c6,Rc6d4] }
  )
  4... Be7 { Prepare rapid castling before clarifying the center. [%cal Gf8e7] }
  5. Bg2
  5... O-O { Castle early so the king is safe before capturing on c4. [%cal Ge8g8] }
  6. O-O
  6... dxc4! { The Open Catalan: take on c4 to gain tempo and prepare ...a6 and ...b5 or ...c5. [%cal Gd5c4] [%csl Gc4] }
  7. Qc2
  7... a6 { Prepare ...b5 to solve the c8 bishop's development cleanly. [%cal Ga7a6,Gb7b5] }
  8. a4
  8... Bd7 { Head for c6 to neutralize White's g2 bishop along the long diagonal! [%cal Gc8d7,Gd7c6] }
  9. Qxc4
  9... Bc6 { Contest the a8-h1 diagonal directly and solve Black's bishop problem. [%cal Gd7c6,Rc6g2] }
  10. Bg5
  10... Nbd7 { Develop smoothly and prepare ...h6 or ...Bd5. [%cal Gb8d7] }
)
3... Nf6 { Develop and support d5. [%cal Gg8f6,Gf6d5] }
4. Bg5 { The Orthodox Defense: White pins the f6 knight to pressure d5. }
(4. Bf4 { The Harrwitz Attack: White develops the dark-squared bishop to f4 to control e5. }
  4... Be7 { Develop calmly and prepare castling. [%cal Gf8e7] }
  5. e3
  5... O-O { Get the king to safety before striking the center. [%cal Ge8g8] }
  6. Nf3
  6... c5! { Challenge White's center immediately while White's king is still on e1. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  7. dxc5
  7... Bxc5 { Recapture actively with open diagonals for Black's pieces. [%cal Ge7c5] }
  8. Qc2
  8... Nc6 { Develop rapidly and eye ...Qa5 or ...d4 breaks. [%cal Gb8c6] }
  9. a3
  9... Qa5 { Pin the c3 knight to the a1 rook and keep active central pressure. [%cal Gd8a5,Ra5c3] }
  10. Rd1
  10... Be7 { Tuck the bishop back safely before ...Rd8 and ...dxc4. [%cal Gc5e7] }
)
(4. cxd5 { The Exchange Variation: White fixes the Carlsbad pawn structure for a minority attack. }
  4... exd5 { Recapture symmetrically, freeing the c8 bishop! [%cal Ge6d5,Gc8f5] }
  5. Bg5
  5... c6 { Cement d5 and blunt White's queenside pressure. [%cal Gc7c6,Gc6d5] }
  6. e3
  6... Be7 { Break the pin and prepare ...Nbd7 and ...O-O. [%cal Gf8e7] }
  7. Bd3
  7... Nbd7 { Develop smoothly and prepare ...Nf8-e6 or ...Nh5 to trade pieces. [%cal Gb8d7] }
  8. Qc2
  8... O-O { Castle with a rock-solid, counterattack-ready position. [%cal Ge8g8] }
  9. Nge2
  9... Re8 { Seize the half-open e-file and vacate f8 for the knight. [%cal Gf8e8,Gd7f8] }
  10. O-O
  10... Nf8 { Classic Carlsbad regrouping: the knight defends h7 and heads for e6 or g6. [%cal Gd7f8,Gf8e6] }
)
(4. Nf3 { White delays Bg5, allowing the active Ragozin Defense. }
  4... Bb4! { The Ragozin Defense: pin the c3 knight and fight dynamically for the center. [%cal Gf8b4,Rb4c3] [%csl Gb4] }
  5. Bg5
  5... h6 { Put the question to White's bishop immediately. [%cal Gh7h6,Rh6g5] }
  6. Bxf6
  6... Qxf6 { Recapture with the queen, keeping the bishop pair and active play. [%cal Gd8f6] }
  7. e3
  7... O-O { Castle safely before striking with ...c5 or ...dxc4. [%cal Ge8g8] }
  8. Rc1
  8... dxc4 { Open the center while Black's bishop pair shines. [%cal Gd5c4] }
  9. Bxc4
  9... c5! { Challenge d4 and activate the b4 bishop and c8 bishop. [%cal Gc7c5,Rc5d4] }
  10. O-O
  10... cxd4 { Clarify the center with a comfortable, active position. [%cal Gc5d4] }
)
4... Be7 { Unpin the f6 knight immediately and prepare castling. [%cal Gf8e7] }
5. e3
5... O-O { Complete kingside safety. [%cal Ge8g8] }
6. Nf3
6... Nbd7 { Support the freeing ...c5 or ...e5 breaks without blocking the c-pawn. [%cal Gb8d7] }
7. Rc1 { Mainline Orthodox: White places the rook on the c-file and waits for Black's pawn structure. }
(7. Qc2 { White prepares Rd1 or cxd5 while eyeing the h7 square. }
  7... c5! { Strike the center immediately before White coordinates. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  8. cxd5
  8... Nxd5 { Trade pieces to ease Black's space and contest e5. [%cal Gf6d5,Rd5g5] }
  9. Bxe7
  9... Qxe7 { Recapture smoothly, connecting rooks after ...b6 and ...Bb7. [%cal Gd8e7] }
  10. Nxd5
  10... exd5 { Accept an active, mobile central majority with easy piece development. [%cal Ge6d5] }
)
7... c6 { Reinforce d5 and prepare Capablanca's classic freeing maneuver. [%cal Gc7c6] }
8. Bd3
8... dxc4 { Wait until White's bishop moves to d3 before taking on c4 so it loses a tempo. [%cal Gd5c4] }
9. Bxc4
9... Nd5! { Capablanca's freeing maneuver: trade dark-squared bishops and knights to ease Black's cramped position. [%cal Gf6d5,Rd5g5] [%csl Gd5] }
10. Bxe7
10... Qxe7 { Recapture cleanly and prepare ...Nxc3 and ...e5. [%cal Gd8e7] }
11. O-O
11... Nxc3 { Trade another pair of minor pieces before freeing the c8 bishop. [%cal Gd5c3] }
12. Rxc3
12... e5! { The classic QGD liberating break: open the c8 bishop and claim full central equality. [%cal Ge6e5] [%csl Ge5] }
`,
    exercisesBySanPly: {
      'Be7:8': {
        prompt: 'Why does Black play 4...Be7 immediately against 4.Bg5 in the QGD?',
        choices: [
          'To break the pin on f6, defend d5 indirectly, and prepare quick castling',
          'To prepare ...Bxh2+ tactics',
          'To trap White’s g5 bishop',
        ],
        answerIndex: 0,
        explanation:
          '4...Be7 unpins the knight right away so White cannot pile up on d5 with cxd5 and Bxf6, and clears the path for ...O-O.',
      },
      'Nd5:18': {
        prompt: 'What is the strategic goal of Capablanca’s 9...Nd5 in the Orthodox QGD?',
        choices: [
          'To sacrifice a piece on e3',
          'To trade minor pieces (especially dark-squared bishops) and free Black’s slightly cramped position for ...e5 or ...c5',
          'To lock the center permanently',
        ],
        answerIndex: 1,
        explanation:
          'When you have slightly less space, trading pieces eases congestion; after 9...Nd5, Black trades bishops and knights and frees the game with ...e5.',
      },
      'Bb4:8': {
        prompt: 'What is the point of 4...Bb4 in the Ragozin Defense (1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Nf3)?',
        choices: [
          'To pin the c3 knight, fight for active central counterplay, and follow up with ...c5 or ...dxc4',
          'To win the a2 pawn on move 5',
          'To prevent White from ever playing e3',
        ],
        answerIndex: 0,
        explanation:
          'The Ragozin uses active piece play rather than passive defense, pinning c3 to disrupt White’s coordination and prepare dynamic breaks.',
      },
    },
  },
  {
    id: 'catalog-slav-black',
    title: 'Slav Defense',
    eco: 'D10-D19',
    color: 'b',
    category: '1.d4',
    tags: ['Solid', 'Positional', 'Closed'],
    description:
      'Sturdy 2...c6 reply to the Queen’s Gambit that defends d5 while keeping the c8 bishop free, covering the Main Line 4...dxc4, 6.Ne5, 5.e4 Gambit, Exchange Slav, Slow Slav, 4.Qb3, and Fianchetto.',
    variations: [
      'Main Line Slav (4.Nc3 dxc4 5.a4 Bf5 6.e3)',
      'Dutch Variation (6.Ne5)',
      'Slav Gambit (5.e4)',
      'Exchange Slav (3.cxd5)',
      'Slow Slav (4.e3 Bf5)',
      'Queen Attack (4.Qb3)',
      'Fianchetto Slav (3.Nf3 Nf6 4.g3)',
      'Early 3.Nc3 (3.Nc3 Nf6 4.e3)',
    ],
    pgn: `
[Event "Slav Defense"]
[Site "Chess Lab"]

1. d4
1... d5 { Stake a firm claim in the center. [%cal Gd7d5] }
2. c4
2... c6 { Support d5 while keeping the c8-h3 diagonal open for the light-squared bishop. [%cal Gc7c6,Gc6d5] [%csl Gd5] }
3. Nf3 { White develops naturally before committing to Nc3 or e3. }
(3. cxd5 { The Exchange Slav: White creates a symmetrical pawn structure. }
  3... cxd5 { Recapture cleanly, opening the c-file. [%cal Gc6d5] }
  4. Nc3
  4... Nf6 { Develop and contest e4. [%cal Gg8f6] }
  5. Bf4
  5... Nc6 { Develop actively and control e5. [%cal Gb8c6] }
  6. e3
  6... Bf5! { Match White's active bishop before closing with ...e6. [%cal Gc8f5] [%csl Gf5] }
  7. Bd3
  7... Bxd3 { Trade off White's strong light-squared bishop cleanly. [%cal Gf5d3] }
  8. Qxd3
  8... e6 { Solidify the center with a completely equal game. [%cal Ge7e6] }
  9. Nf3
  9... Be7 { Prepare castling and contest the c-file with ...Rc8. [%cal Gf8e7] }
  10. O-O
  10... O-O { Complete development with rock-solid symmetry. [%cal Ge8g8] }
)
(3. Nc3 { White puts immediate pressure on d5 before Nf3. }
  3... Nf6 { Develop and control e4. [%cal Gg8f6] }
  4. e3 { White avoids 4...dxc4 tricks while keeping Nge2/Nf3 flexible. }
  4... Bf5! { Bring the light-squared bishop outside the pawn chain right away. [%cal Gc8f5] [%csl Gf5] }
  5. cxd5
  5... cxd5 { Recapture cleanly; Black's bishop is already actively placed on f5. [%cal Gc6d5] }
  6. Qb3
  6... Bc8 { Retreat calmly to defend b7 — White's queen is slightly misplaced on b3. [%cal Gf5c8,Gc8b7] }
  7. Nf3
  7... Nc6 { Develop with tempo and prepare ...e6 and ...Bd6. [%cal Gb8c6] }
  8. Bd2
  8... e6 { Build a solid center and prepare ...Bd6 and ...O-O. [%cal Ge7e6] }
  9. Bd3
  9... Bd6 { Place the dark-squared bishop on its most active diagonal. [%cal Gf8d6] }
)
3... Nf6 { Develop and control e4. [%cal Gg8f6] }
4. Nc3 { The Main Line Slav: White attacks d5 and prepares e3 or e4. }
(4. e3 { The Quiet / Slow Slav: White keeps the structure flexible and avoids 4...dxc4 tricks. }
  4... Bf5! { Bring the light-squared bishop out immediately before playing ...e6. [%cal Gc8f5] [%csl Gf5] }
  5. Nc3
  5... e6 { Now build a rock-solid pawn triangle on c6-d5-e6. [%cal Ge7e6] }
  6. Nh4
  6... Bg6 { Accept the trade on g6 — opening the h-file for Black's rook is fine! [%cal Gf5g6] }
  7. Nxg6
  7... hxg6 { Recapture toward the center and enjoy the semi-open h-file. [%cal Gh7g6] }
  8. Be2
  8... Nbd7 { Develop smoothly and prepare ...Bd6 and ...Qc7. [%cal Gb8d7] }
  9. O-O
  9... Bd6 { Eye h2 and fight for the e5 square. [%cal Gf8d6,Rd6h2] }
)
(4. Qb3 { Early Queen Attack: White pressures b7 to discourage ...Bf5. }
  4... dxc4 { Capture on c4 so White's queen has to spend another move recapturing. [%cal Gd5c4] }
  5. Qxc4
  5... Bf5! { Now develop the c8 bishop actively with tempo on the center. [%cal Gc8f5] [%csl Gf5] }
  6. Nc3
  6... e6 { Solidify the center and prepare ...Nbd7 and ...Be7. [%cal Ge7e6] }
  7. g3
  7... Nbd7 { Develop flexibly and prepare ...Be7 and ...O-O. [%cal Gb8d7] }
  8. Bg2
  8... Be7 { Ready castling with a healthy, active setup. [%cal Gf8e7] }
  9. O-O
  9... O-O { Complete kingside safety with easy play. [%cal Ge8g8] }
)
(4. g3 { Fianchetto Slav: White plays in Catalan style against 2...c6. }
  4... Bf5! { Activate the c8 bishop before locking the pawn chain with ...e6. [%cal Gc8f5] [%csl Gf5] }
  5. Bg2
  5... e6 { Build a rock-solid d5-c6-e6 triangle. [%cal Ge7e6] }
  6. O-O
  6... h6 { Create a retreat square on h7 so White's Nh4 never wins the bishop. [%cal Gh7h6,Gf5h7] }
  7. Nc3
  7... Nbd7 { Develop naturally and prepare ...Be7 and ...O-O. [%cal Gb8d7] }
  8. Nd2
  8... Be7 { Prepare castling and meet e4 with ...dxe4. [%cal Gf8e7] }
  9. e4
  9... Bh7 { Drop back to the strong h7-b1 diagonal with a completely solid game. [%cal Gf5h7] }
)
4... dxc4! { The Main Line Slav: capture on c4 to threaten ...b5 and force White to spend a tempo on a4. [%cal Gd5c4,Gb7b5] [%csl Gc4] }
5. a4 { White prevents ...b5 and prepares to regain the c4 pawn cleanly. }
(5. e4 { The Slav Gambit: White sacrifices a pawn for a broad center and rapid attack. }
  5... b5! { Defend the extra c4 pawn and claim queenside space immediately. [%cal Gb7b5,Gb5c4] [%csl Gc4] }
  6. Be2
  6... e6 { Blunt White's central ambitions and prepare ...Bb4 or ...Be7. [%cal Ge7e6] }
  7. O-O
  7... Bb7 { Develop the bishop to the long diagonal to pressure e4! [%cal Gc8b7,Rb7e4] }
  8. e5
  8... Nd5 { Plant the knight on the dream central outpost on d5. [%cal Gf6d5] [%csl Gd5] }
  9. Ne4
  9... Nd7 { Reinforce the center and prepare ...c5 to undermine White's wedge. [%cal Gb8d7,Gc6c5] }
)
5... Bf5! { Develop the c8 bishop actively before locking the chain with ...e6. [%cal Gc8f5] [%csl Gf5] }
6. e3 { Classical Dutch Variation: White prepares Bxc4 and solid central development. }
(6. Ne5 { Sharp 6.Ne5 Variation: White threatens f3 and e4 to grab the entire center. }
  6... Nbd7 { Immediately challenge White's active e5 knight. [%cal Gb8d7,Rd7e5] }
  7. Nxc4
  7... Qc7 { Support the key ...e5 central counterstrike! [%cal Gd8c7,Ge7e5] }
  8. g3
  8... e5! { Strike the center before White can consolidate with Bf4 and Bg2. [%cal Ge7e5,Re5d4] [%csl Ge5] }
  9. dxe5
  9... Nxe5 { Recapture actively with tempo against the c4 knight. [%cal Gd7e5,Re5c4] }
  10. Bf4
  10... Nfd7 { Defend e5 calmly and prepare ...f6 or ...O-O-O. [%cal Gf6d7] }
)
6... e6 { Solidify the center and open the diagonal for the dark-squared bishop. [%cal Ge7e6,Gf8b4] }
7. Bxc4
7... Bb4 { Pin the c3 knight and fight for control of the e4 square. [%cal Gf8b4,Rb4c3] }
8. O-O
8... O-O { Complete development with a healthy structure and active pieces. [%cal Ge8g8] }
9. Qe2
9... Nbd7 { Develop the last minor piece and prepare ...Bg6 and ...Qe7/...c5. [%cal Gb8d7] }
10. e4
10... Bg6 { Drop back to pressure e4 while keeping the pin on c3! [%cal Gf5g6,Rg6e4] }
11. Bd3
11... Bh5 { Pin the f3 knight as well, creating rich dynamic counterplay. [%cal Gg6h5,Rh5f3] }
`,
    exercisesBySanPly: {
      'dxc4:8': {
        prompt: 'Why does Black play 4...dxc4 in the Main Line Slav?',
        choices: [
          'To threaten ...b5 (keeping the extra pawn) and force 5.a4, weakening White’s b4 square',
          'To immediately win a piece on c3',
          'To trade queens on d1',
        ],
        answerIndex: 0,
        explanation:
          '4...dxc4 forces 5.a4 to stop ...b5, which gives Black the b4 square for the bishop and lets Black develop smoothly with 5...Bf5.',
      },
      'Bf5:10': {
        prompt: 'What is the main advantage of 5...Bf5 in the Slav Defense compared to the QGD?',
        choices: [
          'It attacks White’s queen on d1',
          'It develops the light-squared bishop actively outside the pawn chain before ...e6',
          'It prevents White from ever playing e3',
        ],
        answerIndex: 1,
        explanation:
          'Because Black played 2...c6 instead of 2...e6, the c8 bishop escapes to f5 freely before Black solidifies with ...e6.',
      },
      'b5:10': {
        prompt: 'How should Black meet the sharp Slav Gambit (4.Nc3 dxc4 5.e4)?',
        choices: [
          'Play 5...b5! to hang onto the extra c4 pawn and counterattack e4 with ...Bb7 and ...Nd5',
          'Play 5...e5 to give the pawn back immediately',
          'Play 5...Qa5 to attack a4',
        ],
        answerIndex: 0,
        explanation:
          '5...b5 holds the extra pawn and claims queenside space, forcing White to prove compensation against Black’s rock-solid ...e6, ...Bb7, and ...Nd5 setup.',
      },
    },
  },
  {
    id: 'catalog-kid-black',
    title: "King's Indian Defense",
    eco: 'E60-E99',
    color: 'b',
    category: '1.d4',
    tags: ['Aggressive', 'Hypermodern', 'Tactical'],
    description:
      'Combative hypermodern weapon against 1.d4 aiming for a fierce kingside attack or central counterstrike against the Classical Mar del Plata, Petrosian, Sämisch, Four Pawns, Fianchetto, Averbakh, Makogonov, and London.',
    variations: [
      'Classical Mar del Plata (5.Nf3 O-O 6.Be2 e5 7.O-O)',
      'Classical Petrosian (7.d5)',
      'Sämisch Variation (5.f3)',
      'Four Pawns Attack (5.f4)',
      'Fianchetto System (3.Nf3 Bg7 4.g3)',
      'Averbakh System (5.Be2 O-O 6.Bg5)',
      'Makogonov System (5.h3)',
      'London vs KID (2.Bf4)',
    ],
    pgn: `
[Event "King's Indian Defense"]
[Site "Chess Lab"]

1. d4
1... Nf6 { Control e4 flexibly without committing the center pawns yet. [%cal Gg8f6,Gf6e4] }
2. c4
(2. Bf4 { London System vs King's Indian: White develops outside the pawn chain. }
  2... g6 { Keep the King's Indian fianchetto structure. [%cal Gg7g6,Gf8g7] }
  3. e3
  3... Bg7 { Claim the long diagonal immediately. [%cal Gf8g7] }
  4. Nf3
  4... O-O { Castle early before striking the center. [%cal Ge8g8] }
  5. h3
  5... d6 { Prepare ...c5 or ...Nbd7-...e5. [%cal Gd7d6] }
  6. Be2
  6... c5! { Challenge White's d4 pawn directly. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  7. c3
  7... cxd4 { Open the c-file and activate Black's queenside pieces. [%cal Gc5d4] }
  8. exd4
  8... Nc6 { Prepare ...Qb6 or ...Re8-...e5 with dynamic counterplay. [%cal Gb8c6] }
  9. O-O
  9... Nd5 { Hit the f4 bishop and prepare ...e5! [%cal Gf6d5,Rd5f4,Ge7e5] }
)
2... g6 { Prepare to fianchetto the dark-squared bishop on g7. [%cal Gg7g6,Gf8g7] }
3. Nc3 { White prepares e4 to build a broad classical center. }
(3. Nf3 { White delays Nc3, often steering into the Fianchetto System. }
  3... Bg7 { Claim the long h8-a1 diagonal. [%cal Gf8g7] }
  4. g3 { The Fianchetto System: White neutralizes the g7 bishop and avoids sharp kingside storms. }
  4... O-O { Castle early and keep central options open. [%cal Ge8g8] }
  5. Bg2
  5... d6 { Prepare ...Nbd7 and ...e5. [%cal Gd7d6] }
  6. O-O
  6... Nbd7 { Support the ...e5 central break. [%cal Gb8d7,Ge7e5] }
  7. Nc3
  7... e5 { Seize central space and open lines for Black's pieces. [%cal Ge7e5] }
  8. e4
  8... c6 { Support ...Qb6 or ...a6-...b5 queenside play while keeping the center solid. [%cal Gc7c6] }
  9. h3
  9... Qb6 { Increase pressure on d4 and b2 while eyeing ...exd4. [%cal Gd8b6,Rb6d4] }
  10. Re1
  10... exd4 { Open the e-file and unleash the g7 bishop. [%cal Ge5d4] }
)
3... Bg7 { Activate the King's Indian bishop along the long diagonal. [%cal Gf8g7,Gg7d4] }
4. e4
4... d6 { Stop e5 and prepare ...O-O followed by ...e5 or ...c5. [%cal Gd7d6,Gd6e5] }
5. Nf3 { The Classical Variation: White develops naturally and castles kingside. }
(5. f3 { The Sämisch Variation: White fortifies e4 and prepares Be3, Qd2, and a kingside or queenside push. }
  5... O-O { Castle quickly before striking the center. [%cal Ge8g8] }
  6. Be3
  6... e5 { Challenge White's central space immediately. [%cal Ge7e5] }
  7. d5
  7... c6 { Undermine White's d5 pawn and open queenside lines. [%cal Gc7c6,Rc6d5] }
  8. Qd2
  8... cxd5 { Open the c-file for Black's counterplay. [%cal Gc6d5] }
  9. cxd5
  9... a6 { Prevent Nb5 and prepare ...b5 or ...Nh5-...f5. [%cal Ga7a6,Gb7b5] }
  10. O-O-O
  10... Nbd7 { Develop smoothly and launch ...b5 against White's queenside king! [%cal Gb8d7,Gb7b5] }
)
(5. f4 { The Four Pawns Attack: ultra-aggressive space grab that risks overextension. }
  5... O-O { Castle first so your king is safe when the center blows open. [%cal Ge8g8] }
  6. Nf3
  6... c5! { Immediately strike the base of White's massive pawn center. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  7. d5
  7... e6! { Undermine d5 from the other side too, tearing open lines against White's uncastled king. [%cal Ge7e6,Re6d5] [%csl Rd5] }
  8. Be2
  8... exd5 { Open the e-file right toward White's king. [%cal Ge6d5] }
  9. cxd5
  9... Re8 { Seize the open e-file with immediate pressure on e4. [%cal Gf8e8,Re8e4] }
  10. e5
  10... dxe5 { Open lines decisively while Black's pieces swarm the center. [%cal Gd6e5] }
)
(5. Be2 { White delays Nf3 to keep the Averbakh 6.Bg5 option ready. }
  5... O-O { Castle early and stay flexible. [%cal Ge8g8] }
  6. Bg5 { The Averbakh System: White discourages ...e5 and aims for a positional bind. }
  6... c5! { Since ...e5 is restrained, strike d4 with ...c5 right away! [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  7. d5
  7... h6 { Drive the bishop back and gain useful kingside luft. [%cal Gh7h6,Rh6g5] }
  8. Be3
  8... e6 { Undermine d5 in Benoni style! [%cal Ge7e6,Re6d5] }
  9. Qd2
  9... exd5 { Open the e-file and prepare ...Re8. [%cal Ge6d5] }
  10. cxd5
  10... Re8 { Activate the rook with pressure on e4. [%cal Gf8e8,Re8e4] }
)
(5. h3 { The Makogonov System: White prevents ...Bg4 and prepares Be3 and g4. }
  5... O-O { Castle early before choosing the central break. [%cal Ge8g8] }
  6. Be3
  6... e5 { Challenge the center immediately. [%cal Ge7e5] }
  7. d5
  7... a5 { Clamp down on White's queenside b4 expansion and secure c5 for a knight. [%cal Ga7a5] }
  8. g4
  8... Na6 { Head for c5 to pressure e4 and disrupt White's kingside march. [%cal Gb8a6,Ga6c5] }
  9. Nf3
  9... Nc5 { Plant the knight on c5 attacking e4! [%cal Ga6c5,Rc5e4] }
  10. Nd2
  10... c6 { Undermine White's central wedge and open lines. [%cal Gc7c6,Rc6d5] }
)
5... O-O { Castle early and ready the central break. [%cal Ge8g8] }
6. Be2
6... e5! { The classic King's Indian central strike: invite d5 so Black can launch a kingside pawn storm. [%cal Ge7e5,Re5d4] [%csl Ge5] }
7. O-O { The Mar del Plata Mainline: both sides race on opposite wings! }
(7. d5 { The Petrosian System: White closes the center early to clamp down on ...f5. }
  7... a5 { Secure the c5 outpost for Black's knight before White plays b4. [%cal Ga7a5,Gc5c5] }
  8. Bg5
  8... h6 { Challenge the bishop and gain space on the kingside. [%cal Gh7h6,Rh6g5] }
  9. Bh4
  9... Na6 { Reroute the knight to c5 to pressure e4. [%cal Gb8a6,Ga6c5] }
  10. Nd2
  10... Qe8 { Unpin the f6 knight so Black can finally unleash ...Nh7 and ...f5! [%cal Gd8e8,Gf7f5] }
)
7... Nc6 { Increase pressure on d4 to provoke White into closing the center with d5. [%cal Gb8c6,Rc6d4] }
8. d5
8... Ne7! { Reroute the knight toward g6 while clearing the path for ...Nd7 and ...f5. [%cal Gc6e7,Ge7g6] [%csl Gf5] }
9. Ne1
9... Nd7 { Clear the f-pawn to launch the thematic ...f5 kingside attack! [%cal Gf6d7,Gf7f5] [%csl Gf5] }
10. Be3
10... f5 { The signature King's Indian pawn storm begins! [%cal Gf7f5,Gf5f4] [%csl Gf5] }
11. f3
11... f4 { Drive White's bishop back and prepare ...g5, ...Ng6, ...Nf6, and ...g4! [%cal Gf5f4,Gg6g5] }
`,
    exercisesBySanPly: {
      'e5:12': {
        prompt: 'What is Black’s main strategic plan after playing 6...e5 in the Classical King’s Indian?',
        choices: [
          'To trade all pieces immediately for a draw',
          'To provoke d4-d5, closing the center so Black can launch a kingside attack with ...f5, ...f4, and ...g5',
          'To castle queenside',
        ],
        answerIndex: 1,
        explanation:
          'Once White closes the center with d5, Black’s pawn chain points toward the kingside, giving Black a powerful ...f5-f4 attack against White’s king.',
      },
      'Ne7:16': {
        prompt: 'After 8.d5, why does Black retreat the knight to e7 instead of b8?',
        choices: [
          'To support the ...f5 break and swing to g6 where it joins the kingside attack',
          'Because Nb8 is illegal',
          'To trade it for White’s e2 bishop immediately',
        ],
        answerIndex: 0,
        explanation:
          '8...Ne7 keeps the knight active, clears the c-file, and aims for g6 (and f4) right behind the ...f5 pawn storm.',
      },
      'c5:12': {
        prompt: 'How does Black punish the overly ambitious Four Pawns Attack (5.f4 O-O 6.Nf3)?',
        choices: [
          'Strike immediately with 6...c5! (and 7...e6!) to tear open White’s overextended center',
          'Play passively with 6...Nbd7 and wait',
          'Play 6...Nh5 to attack f4',
        ],
        answerIndex: 0,
        explanation:
          'Because White spent moves pushing f4 instead of developing, 6...c5 and 7...e6 blow open the center while White’s king is still stuck on e1.',
      },
    },
  },
  {
    id: 'catalog-nimzo-indian-black',
    title: 'Nimzo-Indian Defense',
    eco: 'E20-E59',
    color: 'b',
    category: '1.d4',
    tags: ['Positional', 'Hypermodern', 'Solid'],
    description:
      'Grandmaster favorite against 1.d4 that fights for e4 by pinning c3, covering the Rubinstein (4.e3), Classical (4.Qc2), Sämisch (4.a3), Kasparov (4.Nf3), Leningrad (4.Bg5), Spielmann (4.Qb3), and Kmoch (4.f3).',
    variations: [
      'Rubinstein Mainline (4.e3 O-O 5.Bd3)',
      'Rubinstein 5.Ne2 (4.e3 O-O 5.Ne2)',
      'Classical Variation (4.Qc2)',
      'Sämisch Variation (4.a3)',
      'Kasparov / Three Knights (4.Nf3)',
      'Leningrad Variation (4.Bg5)',
      'Spielmann Variation (4.Qb3)',
      'Kmoch Variation (4.f3)',
    ],
    pgn: `
[Event "Nimzo-Indian Defense"]
[Site "Chess Lab"]

1. d4
1... Nf6 { Control e4 and keep Black's pawn structure flexible. [%cal Gg8f6,Gf6e4] }
2. c4
2... e6 { Open the diagonal for the f8 bishop while eyeing d5. [%cal Ge7e6,Gf8b4] }
3. Nc3
3... Bb4! { The Nimzo-Indian: pin the c3 knight to control e4 and threaten to double White's c-pawns. [%cal Gf8b4,Rb4c3,Gf6e4] [%csl Ge4,Rc3] }
4. e3 { The Rubinstein Variation: solid development preparing Bd3, Nge2 or Nf3, and O-O. }
(4. Qc2 { The Classical Variation: White prevents doubled c-pawns and fights for the bishop pair. }
  4... O-O { Castle early and stay ahead in development. [%cal Ge8g8] }
  5. a3
  5... Bxc3+ { Give up the bishop to gain rapid central counterplay. [%cal Gb4c3] }
  6. Qxc3
  6... b6 { Prepare ...Bb7 to dominate the light squares and e4. [%cal Gb7b6,Gc8b7] }
  7. Bg5
  7... Bb7 { Seize the long a8-h1 diagonal. [%cal Gc8b7,Gb7e4] [%csl Ge4] }
  8. e3
  8... d6 { Control e5 and prepare ...Nbd7 and ...c5. [%cal Gd7d6] }
  9. Ne2
  9... Nbd7 { Complete development smoothly and prepare ...c5 or ...e5. [%cal Gb8d7] }
)
(4. a3 { The Sämisch Variation: White immediately demands the bishop pair at the cost of doubled c-pawns. }
  4... Bxc3+ { Inflict permanent structural damage on White's queenside. [%cal Gb4c3] }
  5. bxc3
  5... c5! { Fix White's doubled c4 pawn as a long-term target (planning ...Nc6, ...b6, ...Ba6, ...Na5). [%cal Gc7c5,Rc5d4] [%csl Rc4] }
  6. e3
  6... Nc6 { Develop toward the c4 target. [%cal Gb8c6,Gc6a5] }
  7. Bd3
  7... O-O { Castle safely before blockading c4. [%cal Ge8g8] }
  8. Ne2
  8... b6 { Prepare ...Ba6 and ...Na5 to pile up on the weak c4 pawn. [%cal Gb7b6,Gc8a6,Ra6c4] [%csl Rc4] }
  9. e4
  9... Ne8 { Sidestep Bg5 pins and prepare ...Ba6, ...Na5, and ...Rc8! [%cal Gf6e8,Gc8a6] }
)
(4. Nf3 { The Kasparov / Three Knights Nimzo: White develops smoothly before choosing e3 or g3. }
  4... c5 { Strike the center immediately. [%cal Gc7c5,Rc5d4] }
  5. g3
  5... cxd4 { Open the center before White finishes castling. [%cal Gc5d4] }
  6. Nxd4
  6... O-O { Castle early and prepare ...d5. [%cal Ge8g8] }
  7. Bg2
  7... d5! { Claim an equal share of the center with active piece play. [%cal Gd7d5,Rd5c4] }
  8. cxd5
  8... Nxd5 { Recapture with active pressure on c3. [%cal Gf6d5,Rd5c3] }
  9. Bd2
  9... Bxc3 { Damage White's structure or trade into a comfortable middlegame. [%cal Gb4c3] }
)
(4. Bg5 { The Leningrad Variation: White pins f6 to fight aggressively for e4. }
  4... h6 { Ask the bishop immediately where it wants to go. [%cal Gh7h6,Rh6g5] }
  5. Bh4
  5... c5! { Strike the center while White's queenside is undefended. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  6. d5
  6... d6 { Keep the structure flexible and prepare ...Bxc3+ and ...e5. [%cal Gd7d6] }
  7. e3
  7... Bxc3+ { Inflict doubled c-pawns while Black locks the center next. [%cal Gb4c3] }
  8. bxc3
  8... e5 { Close the center so White's bishop pair is blunted and c4 is a target! [%cal Ge6e5] [%csl Rc4] }
  9. Bd3
  9... Nbd7 { Develop smoothly and prepare ...Qe7 and ...Kd8 or ...O-O. [%cal Gb8d7] }
)
(4. Qb3 { The Spielmann Variation: White attacks the b4 bishop directly without weakening a3. }
  4... c5! { Counterattack the center immediately instead of retreating passively. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  5. dxc5
  5... Nc6 { Develop with tempo and prepare ...Bxc5 or ...Ne4. [%cal Gb8c6] }
  6. Nf3
  6... Ne4 { Seize the e4 outpost and pressure c3 and c5! [%cal Gf6e4,Re4c3,Re4c5] }
  7. Bd2
  7... Nxc5 { Regain the c5 pawn with tempo against White's queen! [%cal Ge4c5,Rc5b3] }
  8. Qc2
  8... O-O { Castle with active pieces and a super comfortable game. [%cal Ge8g8] }
)
(4. f3 { The Kmoch Variation: White prepares e4 to build a massive center. }
  4... d5! { Immediately challenge the center before White can play e4 for free. [%cal Gd7d5,Rd5c4] [%csl Gd5] }
  5. a3
  5... Bxc3+ { Double White's c-pawns before striking with ...c5. [%cal Gb4c3] }
  6. bxc3
  6... c5! { Undermine d4 and prevent White from consolidating the center. [%cal Gc7c5,Rc5d4] }
  7. cxd5
  7... Nxd5 { Recapture actively, hitting c3 and keeping White's king under fire. [%cal Gf6d5,Rd5c3] }
  8. dxc5
  8... Qa5 { Attack c5 and c3 simultaneously! [%cal Gd8a5,Ra5c3,Ra5c5] }
)
4... O-O { Castle quickly and keep central options flexible. [%cal Ge8g8] }
5. Bd3 { Classical Rubinstein: White develops smoothly and prepares Nf3 and O-O. }
(5. Ne2 { Reshevsky / Hübner 5.Ne2: White prepares a3 so Nxe2 avoids doubled pawns. }
  5... d5 { Claim central space right away. [%cal Gd7d5] }
  6. a3
  6... Be7 { Retreat smoothly now that White's knight on e2 is slightly awkward. [%cal Gb4e7] }
  7. cxd5
  7... exd5 { Open the e-file and free the c8 bishop. [%cal Ge6d5] }
  8. Nf4
  8... c6 { Cement d5 and prepare ...Re8, ...Bd6, and ...Nbd7. [%cal Gc7c6] }
  9. Bd3
  9... Re8 { Seize the e-file and prepare ...Nbd7-f8. [%cal Gf8e8] }
)
5... d5 { Contest the center directly now that White's bishop is on d3. [%cal Gd7d5] }
6. Nf3
6... c5! { Challenge White's d4 pawn and fight for active piece play. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
7. O-O
7... Nc6 { Put maximum pressure on d4. [%cal Gb8c6,Rc6d4] }
8. a3
8... Bxc3 { Trade on c3 at the right moment so Black's pieces gain clear targets. [%cal Gb4c3] }
9. bxc3
9... dxc4 { Wait for White's bishop to sit on d3 before taking on c4, gaining a tempo. [%cal Gd5c4] }
10. Bxc4
10... Qc7 { Prepare ...e5 to free the c8 bishop and claim central equality. [%cal Gd8c7,Ge6e5] }
`,
    exercisesBySanPly: {
      'Bb4:6': {
        prompt: 'What is the main strategic idea of 3...Bb4 in the Nimzo-Indian Defense?',
        choices: [
          'To win the e4 pawn on move 4',
          'To fight for control of the e4 square by pinning c3, while threatening to damage White’s pawn structure with ...Bxc3',
          'To prepare ...Ba5-b6 immediately',
        ],
        answerIndex: 1,
        explanation:
          '3...Bb4 neutralizes c3’s control of e4 and offers a rich trade-off: if White forces ...Bxc3+, Black plays against White’s doubled c-pawns.',
      },
      'c5:12': {
        prompt: 'In the Rubinstein Nimzo-Indian (4.e3 O-O 5.Bd3 d5 6.Nf3), why does Black play 6...c5?',
        choices: [
          'To challenge White’s d4 center immediately and activate Black’s pieces before White can play e4',
          'To sacrifice a pawn for a mate on h2',
          'To lock the queenside closed',
        ],
        answerIndex: 0,
        explanation:
          '6...c5 puts immediate tension on d4, preventing White from peacefully consolidating a strong center.',
      },
      'c5:10': {
        prompt: 'After 4.a3 Bxc3+ 5.bxc3 in the Sämisch Nimzo-Indian, why is 5...c5 the classic positional reply?',
        choices: [
          'It fixes White’s doubled c4 pawn so Black can blockade and attack it with ...Nc6, ...b6, ...Ba6, and ...Na5',
          'It prepares to trade queens on d1',
          'It sacrifices a pawn for a kingside mate',
        ],
        answerIndex: 0,
        explanation:
          'Fixing White’s doubled c-pawns turns c4 into a permanent static weakness that Black’s pieces can target relentlessly.',
      },
    },
  },
  {
    id: 'catalog-grunfeld-black',
    title: 'Grünfeld Defense',
    eco: 'D70-D99',
    color: 'b',
    category: '1.d4',
    tags: ['Aggressive', 'Hypermodern', 'Tactical'],
    description:
      'Dynamic hypermodern defense that hands White a broad center only to dismantle it with ...Bg7 and ...c5, covering the Exchange (7.Nf3 & 7.Bc4), Russian System, 4.Bf4, 4.Bg5, Fianchetto, 4.e3, and 3.Nf3.',
    variations: [
      'Exchange Classical (7.Nf3)',
      'Exchange Modern (7.Bc4)',
      'Russian System (4.Nf3 Bg7 5.Qb3)',
      'Bf4 System (4.Bf4)',
      'Bg5 System (4.Bg5)',
      'Fianchetto System (3.g3)',
      'Quiet 4.e3 Variation (4.e3)',
      'Anti-Grünfeld 3.Nf3 (3.Nf3 Bg7 4.Bf4)',
    ],
    pgn: `
[Event "Grünfeld Defense"]
[Site "Chess Lab"]

1. d4
1... Nf6 { Develop flexibly and control e4. [%cal Gg8f6] }
2. c4
2... g6 { Prepare to fianchetto the bishop on g7. [%cal Gg7g6,Gf8g7] }
3. Nc3 { White prepares e4 and invites the Grünfeld strike 3...d5. }
(3. g3 { The Fianchetto / Neo-Grünfeld: White neutralizes the long diagonal early. }
  3... Bg7 { Fianchetto onto the h8-a1 diagonal. [%cal Gf8g7] }
  4. Bg2
  4... d5! { Strike d4 immediately in classic Grünfeld style. [%cal Gd7d5,Rd5c4] [%csl Gd5] }
  5. cxd5
  5... Nxd5 { Recapture with active central control. [%cal Gf6d5] }
  6. Nf3
  6... O-O { Castle early and prepare ...Nb6 or ...c5. [%cal Ge8g8] }
  7. O-O
  7... Nb6 { Clear the d-file and prepare ...Nc6 to pressure d4. [%cal Gd5b6,Gb8c6] }
  8. Nc3
  8... Nc6 { Put concrete pressure on d4 right away. [%cal Gb8c6,Rc6d4] }
  9. e3
  9... Re8 { Prepare the thematic ...e5 central counterstrike! [%cal Gf8e8,Ge7e5] }
)
(3. Nf3 { Anti-Grünfeld 3.Nf3: White delays Nc3 to sidestep the main Exchange lines. }
  3... Bg7 { Complete the fianchetto before committing the d-pawn. [%cal Gf8g7] }
  4. Bf4
  4... d5! { Challenge the center directly now that White's bishop is on f4. [%cal Gd7d5,Rd5c4] }
  5. e3
  5... O-O { Castle quickly before striking with ...c5. [%cal Ge8g8] }
  6. Nc3
  6... c5! { Undermine White's center and open lines for the g7 bishop. [%cal Gc7c5,Rc5d4] }
  7. dxc5
  7... Qa5 { Pin the c3 knight and prepare to regain the c5 pawn with tempo. [%cal Gd8a5,Ra5c3] }
  8. Rc1
  8... dxc4 { Open the d-file and clear diagonals for Black's pieces. [%cal Gd5c4] }
  9. Bxc4
  9... Qxc5 { Regain the pawn cleanly with active counterplay. [%cal Ga5c5] }
)
3... d5! { The Grünfeld strike: challenge d4 immediately and invite White to build a targetable center. [%cal Gd7d5,Rd5c4] [%csl Gd5] }
4. cxd5 { The Exchange Variation: the most principled test of the Grünfeld. }
(4. Nf3 { The Russian System setup: White develops and avoids immediate simplification. }
  4... Bg7 { Fianchetto the bishop onto the long diagonal. [%cal Gf8g7,Gg7d4] }
  5. Qb3 { White puts immediate pressure on d5 and b7. }
  5... dxc4 { Release the tension cleanly before White gets a free center. [%cal Gd5c4] }
  6. Qxc4
  6... O-O { Castle early and prepare queenside expansion. [%cal Ge8g8] }
  7. e4
  7... a6 { Prepare ...b5 with tempo against White's queen! [%cal Ga7a6,Gb7b5] }
  8. Be2
  8... b5 { Drive the queen back and claim queenside space for ...Bb7. [%cal Gb7b5,Rb5c4] }
  9. Qb3
  9... c5! { Strike White's d4-e4 center while your pieces are ready to explode. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  10. dxc5
  10... Bb7 { Develop with tempo on e4 and unleash a fierce initiative. [%cal Gc8b7,Rb7e4] }
)
(4. Bf4 { The Bf4 System: White develops smoothly and keeps the tension. }
  4... Bg7 { Complete the fianchetto and pressure d4. [%cal Gf8g7,Gg7d4] }
  5. e3
  5... c5! { Challenge d4 right away while White's dark squares are slightly loose. [%cal Gc7c5,Rc5d4] }
  6. dxc5
  6... Qa5 { Pin the c3 knight and prepare to regain the c5 pawn with active play. [%cal Gd8a5,Ra5c3] }
  7. Rc1
  7... dxc4 { Open lines before castling. [%cal Gd5c4] }
  8. Bxc4
  8... O-O { Castle with active piece play and pressure on c3 and d4. [%cal Ge8g8] }
  9. Nf3
  9... Qxc5 { Restore material balance with an active queen and strong g7 bishop. [%cal Ga5c5] }
)
(4. Bg5 { The 4.Bg5 System: White immediately attacks f6 to pressure d5. }
  4... Ne4! { Counterattack the g5 bishop and c3 knight simultaneously! [%cal Gf6e4,Re4g5,Re4c3] [%csl Ge4] }
  5. Bh4
  5... Nxc3 { Double White's c-pawns while keeping dynamic play. [%cal Ge4c3] }
  6. bxc3
  6... dxc4 { Win the c4 pawn and force White to spend time regaining it. [%cal Gd5c4] }
  7. e3
  7... Be6 { Defend c4 solidly and develop with tempo. [%cal Gc8e6,Ge6c4] }
  8. Nf3
  8... Bg7 { Complete the fianchetto and prepare ...O-O and ...c5. [%cal Gf8g7] }
  9. Be2
  9... O-O { Castle safely with a healthy structure and active counterplay. [%cal Ge8g8] }
)
(4. e3 { Quiet 4.e3 System: White avoids main theoretical battles. }
  4... Bg7 { Fianchetto naturally and aim at d4. [%cal Gf8g7] }
  5. Nf3
  5... O-O { Castle early before striking the center. [%cal Ge8g8] }
  6. Qb3
  6... e6 { Solidify d5 and prepare ...b6 and ...Bb7. [%cal Ge7e6] }
  7. Be2
  7... b6 { Prepare to fianchetto the c8 bishop and contest the center with ...c5. [%cal Gb7b6,Gc8b7] }
  8. O-O
  8... Bb7 { Complete development with harmonious control of the central squares. [%cal Gc8b7] }
)
4... Nxd5 { Recapture actively — if White plays e4, Black trades on c3 and attacks the resulting center. [%cal Gf6d5] }
5. e4
5... Nxc3 { Trade knights to pull White's b-pawn to c3 and expose d4. [%cal Gd5c3] }
6. bxc3
6... Bg7 { Unleash the Grünfeld bishop directly at d4 and c3! [%cal Gf8g7,Gg7d4,Gg7c3] [%csl Rd4,Rc3] }
7. Nf3 { Classical Exchange: White defends d4 solidly with the knight and prepares Be2/Rb1. }
(7. Bc4 { Modern Exchange 7.Bc4: White puts the knight on e2 so f3 doesn't get pinned by ...Bg4. }
  7... c5! { Immediately attack the d4 pawn as in all Exchange Grünfeld lines. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  8. Ne2
  8... Nc6 { Pile up on d4 and prepare ...O-O and ...Bg4. [%cal Gb8c6,Rc6d4] }
  9. Be3
  9... O-O { Castle safely before clarifying the center. [%cal Ge8g8] }
  10. O-O
  10... Bg4 { Pin the e2 knight to threaten ...cxd4 and ...Nxd4! [%cal Gc8g4,Rg4e2] }
  11. f3
  11... Na5! { Classic tactical counter-stroke: hit the c4 bishop before retreating the g4 bishop! [%cal Gc6a5,Ra5c4] }
)
7... c5! { The thematic Grünfeld counterstrike: immediately attack White's d4-e4 center. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
8. Be3
8... Qa5 { Pile up on c3 and pin it to the e1 king while preparing ...Nc6 and ...O-O. [%cal Gd8a5,Ra5c3] [%csl Rc3] }
9. Qd2
9... Nc6 { Add yet another attacker to d4 — classic hypermodern pressure! [%cal Gb8c6,Rc6d4] [%csl Rd4] }
10. Rb1
10... a6 { Prevent Bb5 and Rb5 tricks while keeping maximum pressure on d4. [%cal Ga7a6] }
11. Rc1
11... cxd4 { Open the center and trade into a dynamic, balanced middlegame. [%cal Gc5d4] }
12. cxd4
12... Qxd2+ { Trade queens into a favorable Grünfeld endgame where Black's queenside majority shines! [%cal Ga5d2] }
`,
    exercisesBySanPly: {
      'd5:6': {
        prompt: 'What is the hypermodern idea behind 3...d5 in the Grünfeld Defense?',
        choices: [
          'To lock the center closed like a King’s Indian',
          'To invite White to build a big d4-e4 center so Black can attack it with ...Bg7, ...c5, ...Qa5, and ...Nc6',
          'To immediately win the c4 pawn and keep it',
        ],
        answerIndex: 1,
        explanation:
          'The Grünfeld cheerfully lets White establish a broad pawn center in order to turn d4 and c3 into concrete targets for Black’s pieces.',
      },
      'c5:14': {
        prompt: 'Why is 7...c5 essential in the Exchange Grünfeld (4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7 7.Nf3)?',
        choices: [
          'It immediately challenges White’s d4 pawn and opens the long diagonal for the g7 bishop',
          'It prepares ...c4 to close the queenside',
          'It defends the h7 pawn',
        ],
        answerIndex: 0,
        explanation:
          '7...c5 hits d4 directly; if White plays dxc5, the g7 bishop rips through c3 and a1, while leaving tension lets Black pile up with ...Qa5 and ...Nc6.',
      },
      'Na5:22': {
        prompt: 'In the Modern Exchange Grünfeld (7.Bc4 c5 8.Ne2 Nc6 9.Be3 O-O 10.O-O Bg4 11.f3), why does Black play 11...Na5! instead of retreating the g4 bishop?',
        choices: [
          'It counterattacks the c4 bishop with tempo so Black avoids losing time and can follow up with ...cxd4',
          'It threatens ...Nb3 trapping the rook',
          'It sacrifices the g4 bishop for checkmate',
        ],
        answerIndex: 0,
        explanation:
          '11...Na5! is a famous Grünfeld resource: White must deal with the attack on c4 (usually 12.Bd3 cxd4 13.cxd4 Be6), letting Black activate smoothly.',
      },
    },
  },
  {
    id: 'catalog-semi-slav-black',
    title: 'Semi-Slav Defense',
    eco: 'D43-D49',
    color: 'b',
    category: '1.d4',
    tags: ['Tactical', 'Solid', 'Closed'],
    description:
      'Ultra-dynamic hybrid of the Slav and QGD built on the c6-d5-e6 pawn triangle, covering the Meran Variation, Anti-Meran 6.Qc2, Moscow 5.Bg5, Marshall Gambit 5.e4, 5.g3, 5.Qb3, and 5.cxd5.',
    variations: [
      'Meran Variation (5.e3 Nbd7 6.Bd3 dxc4)',
      'Anti-Meran 6.Qc2 (5.e3 Nbd7 6.Qc2)',
      'Moscow Variation (5.Bg5 h6)',
      'Marshall Gambit (5.e4)',
      'Fianchetto System (5.g3)',
      'Queen Pressure (5.Qb3)',
      'Exchange / Carlsbad (5.cxd5)',
    ],
    pgn: `
[Event "Semi-Slav Defense"]
[Site "Chess Lab"]

1. d4
1... d5 { Claim a classical central foothold. [%cal Gd7d5] }
2. c4
2... c6 { Reinforce d5 with the Slav pawn structure. [%cal Gc7c6,Gc6d5] }
3. Nf3
3... Nf6 { Develop naturally and contest e4. [%cal Gg8f6,Gf6e4] }
4. Nc3
4... e6 { Complete the Semi-Slav pawn triangle on c6-d5-e6, preparing dynamic counterplay! [%cal Ge7e6,Ge6d5] [%csl Gd5] }
5. e3 { The Meran / Anti-Meran setup: White protects c4 and prepares Bd3 or Qc2. }
(5. Bg5 { The Anti-Meran 5.Bg5: White pins f6 and invites the sharp Moscow or Botvinnik complexes. }
  5... h6! { The Moscow Variation: put the question to the bishop immediately. [%cal Gh7h6,Rh6g5] [%csl Gg5] }
  6. Bxf6
  6... Qxf6 { Keep the bishop pair and a rock-solid, flexible center. [%cal Gd8f6] }
  7. e3
  7... Nd7 { Develop smoothly and prepare ...g6, ...Bg7, and ...O-O. [%cal Gb8d7] }
  8. Bd3
  8... dxc4 { Capture on c4 with tempo against the d3 bishop! [%cal Gd5c4] }
  9. Bxc4
  9... g6 { Fianchetto the dark-squared bishop to g7 where it shines on the long diagonal. [%cal Gg7g6,Gf8g7] }
  10. O-O
  10... Bg7 { Complete kingside development with the bishop pair and ...e5/...c5 breaks ahead. [%cal Gf8g7] }
)
(5. e4 { The Marshall Gambit: White sacrifices a pawn to blow open the center immediately. }
  5... dxe4 { Accept the central pawn cleanly. [%cal Gd5e4] }
  6. Ng5
  6... Bb4! { Pin the c3 knight to defend e4 indirectly and activate the bishop! [%cal Gf8b4,Rb4c3] [%csl Gb4] }
  7. Be2
  7... c5 { Immediately counterattack White's d4 pawn! [%cal Gc6c5,Rc5d4] }
  8. dxc5
  8... Qxd1+ { Trade queens to neutralize White's initiative and keep a healthy structure. [%cal Gd8d1] }
  9. Bxd1
  9... Nbd7 { Attack the c5 pawn and develop with tempo. [%cal Gb8d7,Rd7c5] }
)
(5. g3 { Catalan-style Semi-Slav: White fianchettoes on g2 to pressure the long diagonal. }
  5... dxc4! { Take on c4 to seize queenside space with ...b5. [%cal Gd5c4,Gb7b5] }
  6. Bg2
  6... Nbd7 { Support the ...b5 or ...e5 counterplay smoothly. [%cal Gb8d7] }
  7. O-O
  7... b5 { Defend c4 and prepare ...Bb7 to contest the long diagonal. [%cal Gb7b5,Gc8b7] }
  8. e4
  8... Bb7 { Activate the light-squared bishop with pressure on e4! [%cal Gc8b7,Rb7e4] }
  9. Re1
  9... Be7 { Prepare castling with an extra pawn and a solid fortress. [%cal Gf8e7] }
)
(5. Qb3 { Early Queen Pressure: White defends c4 and puts pressure on b7. }
  5... dxc4 { Capture on c4 so White's queen loses time recapturing. [%cal Gd5c4] }
  6. Qxc4
  6... b5! { Gain queenside space with tempo and prepare ...Bb7! [%cal Gb7b5,Rb5c4] }
  7. Qd3
  7... Bb7 { Activate the c8 bishop along the long diagonal. [%cal Gc8b7] }
  8. e4
  8... Nbd7 { Develop smoothly and prepare ...b4 and ...c5! [%cal Gb8d7,Gc6c5] }
  9. Be2
  9... a6 { Prepare ...c5 to blow open the center with a great position. [%cal Ga7a6,Gc6c5] }
)
(5. cxd5 { Exchange Semi-Slav: White releases tension into a symmetrical Carlsbad-style structure. }
  5... exd5 { Recapture to free the c8 bishop immediately! [%cal Ge6d5,Gc8f5] }
  6. Bf4
  6... Bf5 { Mirror White's active light-squared bishop cleanly. [%cal Gc8f5] }
  7. e3
  7... Nbd7 { Develop naturally and prepare ...Be7 and ...O-O. [%cal Gb8d7] }
  8. Bd3
  8... Bxd3 { Trade off White's active light-squared bishop. [%cal Gf5d3] }
  9. Qxd3
  9... Be7 { Prepare castling with complete equality. [%cal Gf8e7] }
)
5... Nbd7 { Develop the knight to support both ...dxc4 and ...e5/...c5 breaks. [%cal Gb8d7] }
6. Bd3 { The Meran Variation: White invites 6...dxc4 to gain central space. }
(6. Qc2 { The Anti-Meran 6.Qc2: White prevents ...dxc4 with tempo and prepares Bd3 or b3. }
  6... Bd6 { Develop the bishop to its most active square, eyeing h2 and e5! [%cal Gf8d6] }
  7. Bd3
  7... O-O { Castle early before striking the center. [%cal Ge8g8] }
  8. O-O
  8... dxc4 { Wait for Bd3 before taking on c4 so White moves the bishop twice. [%cal Gd5c4] }
  9. Bxc4
  9... b5! { Expand on the queenside with tempo and prepare ...Bb7 and ...c5! [%cal Gb7b5,Rb5c4] }
  10. Bd3
  10... Bb7 { Complete development with active play on the long diagonal. [%cal Gc8b7] }
)
6... dxc4! { The Meran signature capture: take on c4 with tempo to launch ...b5! [%cal Gd5c4,Gb7b5] [%csl Gc4] }
7. Bxc4
7... b5! { Gain queenside space with tempo against the c4 bishop and open the b7 square for the c8 bishop! [%cal Gb7b5,Rb5c4,Gc8b7] [%csl Gb5] }
8. Bd3
8... Bb7 { Solve the c8 bishop's development and prepare ...a6 and ...c5. [%cal Gc8b7] }
9. O-O
9... a6 { Support ...c5 so Black's pawn chain explodes into the center! [%cal Ga7a6,Gc6c5] }
10. e4
10... c5! { Strike White's center at the exact moment Black's pieces are coiled to attack! [%cal Gc6c5,Rc5d4] [%csl Rd4] }
11. d5
11... Qc7 { Sidestep tactical pins and prepare ...Bd6 or ...c4 with rich counterplay. [%cal Gd8c7] }
`,
    exercisesBySanPly: {
      'dxc4:12': {
        prompt: 'Why does Black wait until 6.Bd3 before playing 6...dxc4 in the Meran Semi-Slav?',
        choices: [
          'To force White’s f1 bishop to spend an extra tempo recapturing, allowing Black to expand with 7...b5! and ...Bb7',
          'To trap White’s d3 bishop immediately',
          'To win the d4 pawn on the next move',
        ],
        answerIndex: 0,
        explanation:
          'Capturing on c4 right after 6.Bd3 makes White’s bishop move twice (Bd3xc4-d3) while Black gains queenside space with ...b5, ...Bb7, ...a6, and ...c5.',
      },
      'h6:10': {
        prompt: 'What is the strategic idea behind 5...h6 against 5.Bg5 (the Moscow Variation)?',
        choices: [
          'To force White to declare the bishop’s intentions—if 6.Bxf6 Qxf6, Black gains the bishop pair and a rock-solid structure',
          'To launch a kingside pawn storm with ...g5 immediately',
          'To prevent White from castling kingside',
        ],
        answerIndex: 0,
        explanation:
          '5...h6 is a rock-solid, ambitious reply: after 6.Bxf6 Qxf6, Black gets the long-term bishop pair with an easy plan of ...Nd7, ...g6, and ...Bg7.',
      },
      'c5:20': {
        prompt: 'In the Meran Mainline (6...dxc4 7.Bxc4 b5 8.Bd3 Bb7 9.O-O a6 10.e4), why is 10...c5! critical?',
        choices: [
          'It immediately challenges White’s d4-e4 center and unleashes Black’s b7 bishop before White can steamroll with e5',
          'It closes the center permanently',
          'It prepares to trade off the b7 bishop on c6',
        ],
        answerIndex: 0,
        explanation:
          'Without 10...c5, White would seize overwhelming central space with e5; 10...c5 strikes back at d4 and activates Black’s entire army.',
      },
    },
  },
  {
    id: 'catalog-qga-black',
    title: "Queen's Gambit Accepted",
    eco: 'D20-D29',
    color: 'b',
    category: '1.d4',
    tags: ['Open', 'Positional', 'Tactical'],
    description:
      'Active, classical reply to 1.d4 d5 2.c4 that surrenders the center temporarily to gain rapid piece development and ...c5 counterplay against 3.Nf3, 3.e4, 3.e3, 3.Qa4+, 3.Nc3, and Mannheim 4.Qa4+.',
    variations: [
      'Classical Main Line (3.Nf3 Nf6 4.e3 e6)',
      'Mannheim Variation (3.Nf3 Nf6 4.Qa4+)',
      'Central Variation (3.e4)',
      'Old Mainline (3.e3)',
      'Early Check (3.Qa4+)',
      'Accelerated Knight (3.Nc3)',
      '4.Nc3 System (3.Nf3 Nf6 4.Nc3)',
    ],
    pgn: `
[Event "Queen's Gambit Accepted"]
[Site "Chess Lab"]

1. d4
1... d5 { Claim an equal share of the center. [%cal Gd7d5] }
2. c4
2... dxc4! { Accept the Queen's Gambit: give up d5 temporarily to win rapid development and target d4 with ...c5! [%cal Gd5c4] [%csl Gc4] }
3. Nf3 { The Classical Main Line: White prevents ...e5 and prepares e3 and Bxc4. }
(3. e4 { The Central Variation: White grabs the whole center immediately. }
  3... Nf6! { Counterattack the e4 pawn at once instead of defending c4 passively! [%cal Gg8f6,Rf6e4] [%csl Re4] }
  4. e5
  4... Nd5 { Plant the knight on the strong central d5 outpost. [%cal Gf6d5] [%csl Gd5] }
  5. Bxc4
  5... Nb6 { Hit the c4 bishop with tempo and prepare ...Nc6 and ...Bf5. [%cal Gd5b6,Rb6c4] }
  6. Bb3
  6... Nc6 { Develop with immediate pressure on d4! [%cal Gb8c6,Rc6d4] }
  7. Be3
  7... Bf5 { Activate the light-squared bishop outside the pawn chain before ...e6. [%cal Gc8f5] }
  8. Nc3
  8... e6 { Solidify the center with active pieces and pressure on d4. [%cal Ge7e6] }
)
(3. e3 { Old Mainline 3.e3: White prepares to recapture c4 immediately. }
  3... e5! { Strike the center immediately — since White didn't play Nf3, ...e5 is completely free! [%cal Ge7e5,Re5d4] [%csl Ge5] }
  4. Bxc4
  4... exd4 { Open the center and invite an isolated d4 pawn. [%cal Ge5d4] }
  5. exd4
  5... Nf6 { Develop smoothly and blockade the d5 square. [%cal Gg8f6,Gf6d5] }
  6. Nf3
  6... Bb4+ { Develop with check and prepare quick castling! [%cal Gf8b4] }
  7. Nc3
  7... O-O { Castle early with easy piece play against White's isolated d4 pawn. [%cal Ge8g8] }
  8. O-O
  8... Bg4 { Pin the f3 knight to increase pressure on d4. [%cal Gc8g4,Rg4f3] }
)
(3. Qa4+ { Early Queen Check: White tries to regain the c4 pawn immediately. }
  3... Nc6 { Develop a knight with tempo, attacking d4! [%cal Gb8c6,Rc6d4] }
  4. Nf3
  4... Nf6 { Develop naturally and prepare ...Bd7 or ...e6. [%cal Gg8f6] }
  5. Qxc4
  5... e5! { Strike the center while White's queen has spent two moves on c4! [%cal Ge7e5,Re5d4] }
  6. dxe5
  6... Ng4 { Threaten ...Ngxe5 and ...Be6 with rapid development. [%cal Gf6g4,Rg4e5] }
  7. Bf4
  7... Be6 { Gain another tempo on White's queen! [%cal Gc8e6,Re6c4] }
  8. Qc1
  8... Bb4+ { Seize the initiative with every Black piece flying into play. [%cal Gf8b4] }
)
(3. Nc3 { Accelerated 3.Nc3: White prepares e4 to build a big center. }
  3... e5! { Strike the center before White can play e4! [%cal Ge7e5,Re5d4] [%csl Ge5] }
  4. d5
  4... Nf6 { Develop and prepare ...c6 to undermine d5. [%cal Gg8f6] }
  5. e4
  5... b5! { Defend the c4 pawn and strike at White's queenside! [%cal Gb7b5,Gb5c4] }
  6. Nxb5
  6... Nxe4 { Win White's e4 pawn with active central pieces! [%cal Gf6e4] }
  7. Bxc4
  7... Bb4+ { Develop with check and rapid castling. [%cal Gf8b4] }
  8. Nc3
  8... O-O { Castle safely with a dynamic, active position. [%cal Ge8g8] }
)
3... Nf6 { Control e4 and develop naturally. [%cal Gg8f6,Gf6e4] }
4. e3 { Main Line: White prepares Bxc4 and solid kingside development. }
(4. Qa4+ { The Mannheim Variation: White regains c4 with the queen while avoiding ...e5. }
  4... Nbd7 { Block the check cleanly and prepare ...a6 and ...c5! [%cal Gb8d7] }
  5. Qxc4
  5... e6 { Solidify the center and prepare ...c5. [%cal Ge7e6] }
  6. g3
  6... c5! { Challenge d4 immediately and open lines for Black's pieces. [%cal Gc7c5,Rc5d4] }
  7. Bg2
  7... a6 { Prepare ...b5 with tempo against White's queen! [%cal Ga7a6,Gb7b5] }
  8. O-O
  8... b5 { Drive the queen back and fianchetto on b7. [%cal Gb7b5,Rb5c4] }
  9. Qc2
  9... Bb7 { Complete development with an active, comfortable position. [%cal Gc8b7] }
)
(4. Nc3 { 4.Nc3 System: White prepares e4 to seize the center. }
  4... a6! { Prevent Nb5 and prepare ...b5 to hold c4 or gain queenside space! [%cal Ga7a6,Gb7b5] }
  5. e4
  5... b5 { Defend c4 and prepare ...Bb7 to attack e4! [%cal Gb7b5,Gc8b7] }
  6. e5
  6... Nd5 { Plant the knight on the dominant d5 outpost. [%cal Gf6d5] [%csl Gd5] }
  7. a4
  7... Nxc3 { Trade knights and keep a strong queenside majority. [%cal Gd5c3] }
  8. bxc3
  8... Bb7 { Control the long diagonal and prepare ...e6 and ...Be7. [%cal Gc8b7] }
)
4... e6 { Open the diagonal for the f8 bishop and prepare ...c5. [%cal Ge7e6] }
5. Bxc4
5... c5! { The thematic QGA break: immediately challenge White's d4 pawn and fight for open lines! [%cal Gc7c5,Rc5d4] [%csl Rd4] }
6. O-O
6... a6 { Prepare ...b5 with tempo against the c4 bishop and ...Bb7! [%cal Ga7a6,Gb7b5] }
7. Bb3
7... cxd4 { Clarify the center before White can consolidate. [%cal Gc5d4] }
8. exd4
8... Nc6 { Develop with immediate pressure on White's isolated d4 pawn. [%cal Gb8c6,Rc6d4] [%csl Rd4] }
9. Nc3
9... Be7 { Prepare castling and blockade the d5 square. [%cal Gf8e7] }
10. Re1
10... O-O { Castle with active piece play and clear targets on d4! [%cal Ge8g8] }
`,
    exercisesBySanPly: {
      'c5:10': {
        prompt: 'Why is 5...c5! the key thematic move in the Classical QGA (3.Nf3 Nf6 4.e3 e6 5.Bxc4)?',
        choices: [
          'It immediately challenges White’s d4 center and opens lines for Black’s pieces (often creating an isolated d4 pawn)',
          'It prepares ...c4 to lock the queenside',
          'It defends the f6 knight',
        ],
        answerIndex: 0,
        explanation:
          'Black gave up d5 on move 2 specifically to strike back with ...c5, gaining rapid development and easy play against d4.',
      },
      'e5:6': {
        prompt: 'When White plays 3.e3 instead of 3.Nf3 in the QGA, why is 3...e5! so effective?',
        choices: [
          'Because White did not control e5 with Nf3, Black immediately strikes the center and equalizes with active pieces',
          'Because it traps White’s f1 bishop',
          'Because it wins a rook on h1',
        ],
        answerIndex: 0,
        explanation:
          'Without Nf3, White cannot stop 3...e5!, which opens the game immediately and leaves White with an isolated d4 pawn after ...exd4.',
      },
      'Nf6:6': {
        prompt: 'Against the aggressive 3.e4 in the QGA, how should Black respond?',
        choices: [
          'Play 3...b5 to cling to the c4 pawn at all costs',
          'Play 3...Nf6! to counterattack e4 immediately and plant the knight on d5 after 4.e5',
          'Play 3...c6 to defend d5',
        ],
        answerIndex: 1,
        explanation:
          'Trying to hold c4 with 3...b5 runs into 4.a4 and rapid collapse; 3...Nf6! strikes back at White’s center and activates Black’s pieces.',
      },
    },
  },
  {
    id: 'catalog-modern-benoni-black',
    title: 'Modern Benoni Defense',
    eco: 'A60-A79',
    color: 'b',
    category: '1.d4',
    tags: ['Aggressive', 'Tactical', 'Semi-Open'],
    description:
      'Sharp, unbalanced counterattacking defense built on an asymmetric queenside pawn majority and fierce dark-squared bishop on g7, covering the Classical, Four Pawns, Taimanov Flick-Knife, 8.h3, Fianchetto, Bf4, and 3.Nf3.',
    variations: [
      'Classical Main Line (6.e4 g6 7.Nf3 Bg7 8.Be2)',
      'Modern 8.h3 Mainline (8.h3 O-O 9.Bd3)',
      'Four Pawns Attack (6.e4 g6 7.f4)',
      'Taimanov / Flick-Knife (6.e4 g6 7.Bb5+)',
      'Fianchetto System (6.Nf3 g6 7.g3)',
      'Modern Bf4 System (6.Nf3 g6 7.Bf4)',
      'Anti-Benoni 3.Nf3 (3.Nf3 cxd4)',
    ],
    pgn: `
[Event "Modern Benoni Defense"]
[Site "Chess Lab"]

1. d4
1... Nf6 { Control e4 flexibly. [%cal Gg8f6] }
2. c4
2... c5 { Strike the d4 pawn immediately in Benoni style! [%cal Gc7c5,Rc5d4] }
3. d5 { White gains central space and invites the sharp asymmetric Modern Benoni structure. }
(3. Nf3 { Anti-Benoni 3.Nf3: White avoids 3.d5 to steer toward a Symmetrical English or Sicilian-style structure. }
  3... cxd4 { Trade off White's central d-pawn cleanly. [%cal Gc5d4] }
  4. Nxd4
  4... e6 { Prepare ...d5 or ...Bb4+ to contest the center! [%cal Ge7e6] }
  5. Nc3
  5... Bb4 { Pin the c3 knight and fight for control of e4. [%cal Gf8b4,Rb4c3] }
  6. g3
  6... O-O { Castle early before striking with ...d5. [%cal Ge8g8] }
  7. Bg2
  7... d5! { Claim a full share of the center with active piece play. [%cal Gd7d5,Rd5c4] }
  8. cxd5
  8... Nxd5 { Recapture actively with pressure on c3. [%cal Gf6d5,Rd5c3] }
)
3... e6 { Undermine d5 immediately to create the signature asymmetric Benoni pawn structure. [%cal Ge7e6,Re6d5] [%csl Rd5] }
4. Nc3
4... exd5 { Open the e-file for Black's rook and clear the e5 square for Black's pieces! [%cal Ge6d5] }
5. cxd5
5... d6 { Clamp down on e5 and prepare ...g6, ...Bg7, ...O-O, and ...a6-...b5 queenside expansion. [%cal Gd7d6] }
6. e4 { White builds a broad e4-d5 center, inviting sharp classical Benoni play. }
(6. Nf3 { White delays e4 to play the Fianchetto or Modern Bf4 systems. }
  6... g6 { Prepare the trademark Benoni fianchetto on g7. [%cal Gg7g6,Gf8g7] }
  7. g3 { The Fianchetto System: White builds a solid kingside fortress against Black's g7 bishop. }
  (7. Bf4 { The Modern Bf4 System: White targets the backward d6 pawn immediately. }
    7... Bg7 { Complete the fianchetto without fear. [%cal Gf8g7] }
    8. Qa4+
    8... Bd7 { Block the check with tempo against White's queen! [%cal Gc8d7,Rd7a4] }
    9. Qb3
    9... Qc7 { Defend b7 and d6 solidly while preparing ...O-O and ...b5. [%cal Gd8c7] }
    10. e4
    10... O-O { Castle safely with active counterplay along the e-file and queenside. [%cal Ge8g8] }
  )
  7... Bg7 { Claim the long h8-a1 diagonal. [%cal Gf8g7,Gg7b2] }
  8. Bg2
  8... O-O { Castle early and prepare ...Re8 and ...a6-...b5. [%cal Ge8g8] }
  9. O-O
  9... Re8 { Seize the half-open e-file! [%cal Gf8e8] }
  10. Nd2
  10... a6 { Prepare ...b5 to launch Black's queenside majority! [%cal Ga7a6,Gb7b5] }
)
6... g6 { Prepare to unleash the powerhouse Benoni bishop on g7. [%cal Gg7g6,Gf8g7] }
7. Nf3 { Classical / Modern Main Line: White develops naturally before choosing Be2 or h3. }
(7. f4 { The Four Pawns Attack: White throws everything forward to smash through with e5. }
  7... Bg7 { Fianchetto immediately to pressure the long diagonal. [%cal Gf8g7] }
  8. Bb5+
  8... Nfd7! { Block the check cleanly, keeping the c8 bishop free and preparing ...a6 and ...Qh4+ ideas! [%cal Gf6d7] }
  9. a4
  9... O-O { Castle early before striking back at White's overextended center. [%cal Ge8g8] }
  10. Nf3
  10... Na6 { Head for b4 or c7 to support ...b5 and disrupt White's setup. [%cal Gb8a6,Ga6b4] }
  11. O-O
  11... Nb4 { Plant the knight on the juicy b4 outpost! [%cal Ga6b4] [%csl Gb4] }
)
(7. Bb5+ { The Taimanov / Flick-Knife Attack: White disrupts Black's piece coordination early. }
  7... Nfd7 { Keep the c8 bishop's diagonal open and avoid awkward pins. [%cal Gf6d7] }
  8. a4
  8... Bg7 { Complete the fianchetto rapidly. [%cal Gf8g7] }
  9. Nf3
  9... O-O { Castle safely before activating the queenside. [%cal Ge8g8] }
  10. O-O
  10... Na6 { Develop toward c7 or b4 to prepare ...Rb8 and ...b5. [%cal Gb8a6] }
  11. Bf4
  11... Qe7 { Defend d6 solidly and prepare ...Ne5 or ...Nb4! [%cal Gd8e7] }
)
7... Bg7 { Activate the dark-squared bishop along the monster h8-a1 diagonal! [%cal Gf8g7,Gg7b2] [%csl Gg7] }
8. Be2 { Classical Main Line: White prepares O-O, Nd2-c4, and e5. }
(8. h3 { Modern 8.h3 Mainline: White prevents ...Bg4 and prepares Bd3 and O-O. }
  8... O-O { Castle early and ready ...Re8 and ...b5. [%cal Ge8g8] }
  9. Bd3
  9... b5! { The dynamic Benoni pawn sacrifice: seize massive queenside initiative and open the a6-f1 diagonal! [%cal Gb7b5,Rb5c4] [%csl Gb5] }
  10. Nxb5
  10... Re8 { Immediately attack White's e4 pawn! [%cal Gf8e8,Re8e4] }
  11. O-O
  11... Nxe4 { Regain the pawn with active pieces and great dynamic play! [%cal Gf6e4] }
)
8... O-O { Castle safely and prepare ...Re8 and ...a6-...b5. [%cal Ge8g8] }
9. O-O
9... Re8 { Seize the half-open e-file and put concrete pressure on e4! [%cal Gf8e8,Re8e4] [%csl Re4] }
10. Nd2
10... Nbd7 { Develop smoothly and reinforce the critical e5 square. [%cal Gb8d7,Gd7e5] }
11. a4
11... Ne5 { Occupy the dream e5 central outpost! [%cal Gd7e5] [%csl Ge5] }
12. Qc2
12... g5 { Clamp down on f4 and seize kingside counterplay while keeping the queenside alive! [%cal Gg6g5] }
`,
    exercisesBySanPly: {
      'Re8:18': {
        prompt: 'Why does Black play 9...Re8 in the Classical Modern Benoni?',
        choices: [
          'To seize the half-open e-file, pressure White’s e4 pawn, and discourage White from playing e5 prematurely',
          'To prepare ...Re1# checkmate',
          'To defend the f8 square',
        ],
        answerIndex: 0,
        explanation:
          'Because Black traded ...exd5 on move 4, the e-file is half-open for Black’s rook, giving direct pressure against White’s e4 pawn.',
      },
      'b5:18': {
        prompt: 'What is the point of the thematic 9...b5! pawn sacrifice against 8.h3 O-O 9.Bd3?',
        choices: [
          'It activates Black’s queenside majority and opens lines so after 10.Nxb5 Re8, Black regains the pawn on e4 with active pieces',
          'It blunders a pawn for no compensation',
          'It traps White’s d3 bishop immediately',
        ],
        answerIndex: 0,
        explanation:
          '9...b5! is a signature Benoni resource: diverting the c3 knight leaves e4 vulnerable to ...Re8 and ...Nxe4.',
      },
      'Nfd7:14': {
        prompt: 'Against 7.Bb5+ (or 7.f4 Bg7 8.Bb5+), why does Black often block with ...Nfd7 instead of ...Bd7?',
        choices: [
          'To avoid trading off Black’s light-squared bishop or cluttering the queenside, while keeping ...a6 and ...Na6-b4 flexible',
          'Because ...Bd7 is illegal',
          'To immediately capture on b5',
        ],
        answerIndex: 0,
        explanation:
          'Blocking with ...Nfd7 preserves Black’s piece flexibility and lets Black target the b5 bishop with ...a6 while developing smoothly.',
      },
    },
  },
  {
    id: 'catalog-benko-gambit-black',
    title: 'Benko Gambit',
    eco: 'A57-A59',
    color: 'b',
    category: '1.d4',
    tags: ['Gambit', 'Positional', 'Aggressive'],
    description:
      'Long-term positional pawn sacrifice that trades a queenside flank pawn for lasting pressure down the open a- and b-files, covering the Fully Accepted (Fianchetto & King Walk), Zaitsev 5.Nc3, Half-Accepted 5.b6, 5.e3, 5.f3, and Declined (4.Nf3 & 4.a4).',
    variations: [
      'Fully Accepted — Fianchetto (6.Nc3 d6 7.g3)',
      'Fully Accepted — King Walk (6.Nc3 d6 7.e4 Bxf1)',
      'Zaitsev System (5.Nc3)',
      'Half-Accepted (5.b6)',
      'Quiet 5.e3 Variation (5.e3)',
      'Sharp 5.f3 Variation (5.f3)',
      'Benko Declined — 4.Nf3',
      'Benko Declined — 4.a4',
    ],
    pgn: `
[Event "Benko Gambit"]
[Site "Chess Lab"]

1. d4
1... Nf6 { Control e4 flexibly. [%cal Gg8f6] }
2. c4
2... c5 { Strike the d4 pawn immediately. [%cal Gc7c5,Rc5d4] }
3. d5
3... b5! { The Benko Gambit: sacrifice a queenside pawn to rip open the a- and b-files for enduring pressure! [%cal Gb7b5,Rb5c4] [%csl Gb5] }
4. cxb5 { Accepted Benko: White takes the first pawn and faces 4...a6. }
(4. Nf3 { Benko Declined 4.Nf3: White develops and ignores the gambit pawn. }
  4... Bb7 { Put immediate pressure on White's d5 pawn! [%cal Gc8b7,Rb7d5] }
  5. Qc2
  5... bxc4 { Open the b-file and challenge White's center. [%cal Gb5c4] }
  6. e4
  6... e6! { Undermine White's d5 pawn before White can consolidate. [%cal Ge7e6,Re6d5] }
  7. Bxc4
  7... exd5 { Open the e-file and activate Black's pieces. [%cal Ge6d5] }
  8. exd5
  8... d6 { Keep a healthy structure with rapid development via ...Be7 and ...O-O. [%cal Gd7d6] }
  9. O-O
  9... Be7 { Prepare castling and target d5! [%cal Gf8e7] }
)
(4. a4 { Benko Declined 4.a4: White tries to keep the queenside closed. }
  4... b4! { Lock the queenside and claim permanent space and a protected passed-pawn structure! [%cal Gb5b4] [%csl Gb4] }
  5. Nf3
  5... g6 { Fianchetto the bishop onto the long diagonal. [%cal Gg7g6,Gf8g7] }
  6. Nbd2
  6... Bg7 { Claim the h8-a1 diagonal. [%cal Gf8g7] }
  7. e4
  7... d6 { Clamp down on e5 and prepare ...O-O and ...e6. [%cal Gd7d6] }
  8. Bd3
  8... O-O { Castle early with a rock-solid, active Benoni-style game. [%cal Ge8g8] }
  9. O-O
  9... e6 { Undermine d5 and activate Black's rooks. [%cal Ge7e6,Re6d5] }
)
4... a6! { Offer the second pawn to trade off White's b-pawn and open both the a- and b-files! [%cal Ga7a6,Ra6b5] [%csl Ga6] }
5. bxa6 { Fully Accepted Benko: White takes the extra pawn and must survive Black's relentless queenside pressure. }
(5. Nc3 { The Zaitsev System: White declines the second pawn and prepares e4. }
  5... axb5 { Open the a-file immediately and threaten ...b4! [%cal Ga6b5,Gb5b4] }
  6. e4
  6... b4 { Drive the c3 knight away and seize queenside space. [%cal Gb5b4,Rb4c3] }
  7. Nb5
  7... d6 { Prevent e5 and prepare ...g6, ...Bg7, and ...O-O. [%cal Gd7d6] }
  8. Bc4
  8... g6 { Fianchetto the bishop to pressure White's queenside and center. [%cal Gg7g6,Gf8g7] }
  9. Nf3
  9... Bg7 { Complete the fianchetto and prepare ...O-O and ...Nbd7. [%cal Gf8g7] }
)
(5. b6 { Half-Accepted Benko: White returns the pawn to keep the a- and b-files closed. }
  5... e6 { Undermine d5 immediately while White's b6 pawn is stranded. [%cal Ge7e6,Re6d5] }
  6. Nc3
  6... Nxd5 { Open the long diagonal and simplify into a great structure! [%cal Gf6d5] }
  7. Nxd5
  7... exd5 { Recapture toward the center and target the b6 pawn with ...Qxb6. [%cal Ge6d5] }
  8. Qxd5
  8... Nc6 { Develop with tempo on the queen and attack b6! [%cal Gb8c6,Rc6d5] }
  9. Nf3
  9... Rb8 { Attack the b6 pawn cleanly with active rooks and bishops. [%cal Ga8b8,Rb8b6] }
)
(5. e3 { Quiet 5.e3: White declines the pawn to keep a solid structure. }
  5... g6 { Prepare ...Bg7 and ...O-O while keeping pressure on b5. [%cal Gg7g6,Gf8g7] }
  6. Nc3
  6... Bg7 { Claim the long diagonal. [%cal Gf8g7] }
  7. Nf3
  7... O-O { Castle early before taking on b5. [%cal Ge8g8] }
  8. a4
  8... d6 { Solidify e5 and prepare ...axb5 and ...Na6-b4. [%cal Gd7d6] }
  9. Be2
  9... axb5 { Open the a-file and develop smoothly. [%cal Ga6b5] }
)
(5. f3 { Sharp 5.f3: White aims to play e4 and keep the queenside closed. }
  5... e6! { Immediately strike at White's d5 pawn while White's kingside is weakened! [%cal Ge7e6,Re6d5] }
  6. e4
  6... exd5 { Tear open the e-file toward White's uncastled king. [%cal Ge6d5] }
  7. exd5
  7... d6 { Cement e5 and prepare ...Be7, ...O-O, and ...axb5. [%cal Gd7d6] }
  8. Nc3
  8... g6 { Fianchetto the bishop onto the long diagonal with great play. [%cal Gg7g6,Gf8g7] }
  9. Nge2
  9... Bg7 { Complete the fianchetto and prepare ...O-O. [%cal Gf8g7] }
)
5... Bxa6 { Develop the bishop with tempo — notice how it prevents White from playing e4 without losing castling rights! [%cal Gc8a6,Ra6f1] [%csl Ga6] }
6. Nc3
6... d6 { Control e5 and prepare ...g6, ...Bg7, ...O-O, and ...Nbd7. [%cal Gd7d6] }
7. g3 { The Fianchetto Main Line: White avoids losing castling rights by fianchettoing on g2. }
(7. e4 { The King Walk Variation: White accepts ...Bxf1 Kxf1 to build a massive e4-d5 center. }
  7... Bxf1! { Strip White of castling rights immediately! [%cal Ga6f1] [%csl Gf1] }
  8. Kxf1
  8... g6 { Fianchetto the dark-squared bishop to g7 where it rakes across b2! [%cal Gg7g6,Gf8g7] }
  9. g3
  9... Bg7 { Seize the long diagonal. [%cal Gf8g7,Gg7b2] }
  10. Kg2
  10... O-O { Castle safely while preparing ...Nbd7, ...Qa5, and ...Rfb8! [%cal Ge8g8] }
  11. Nf3
  11... Nbd7 { Develop smoothly and pile up along the open a- and b-files! [%cal Gb8d7,Ga8b8] }
)
7... g6 { Prepare ...Bg7 to team up with the a- and b-file rooks! [%cal Gg7g6,Gf8g7] }
8. Bg2
8... Bg7 { Unleash the Benko bishop down the h8-a1 diagonal! [%cal Gf8g7,Gg7b2] [%csl Gb2] }
9. Nf3
9... O-O { Castle early and bring the rooks to the queenside files. [%cal Ge8g8] }
10. O-O
10... Nbd7 { Develop naturally and prepare ...Qa5, ...Rfb8, and ...Nb6-c4! [%cal Gb8d7,Gd8a5] }
11. Rb1
11... Qa5 { Pressure a2 and prepare ...Rfb8 with classic, effortless Benko compensation! [%cal Gd8a5,Ra5a2] [%csl Ra2] }
`,
    exercisesBySanPly: {
      'b5:6': {
        prompt: 'What is Black’s long-term compensation for sacrificing a pawn with 3...b5! and 4...a6! in the Benko Gambit?',
        choices: [
          'Immediate checkmate on move 7',
          'Open a- and b-files for Black’s rooks and queen, a powerful g7 bishop, and enduring pressure on White’s queenside even into the endgame',
          'Winning White’s queen on d1',
        ],
        answerIndex: 1,
        explanation:
          'Unlike tactical gambits that fizzle out after trades, the Benko Gambit’s positional pressure down the a- and b-files often grows even stronger in the endgame.',
      },
      'Bxf1:14': {
        prompt: 'When White plays 7.e4 in the Fully Accepted Benko Gambit, why does Black immediately play 7...Bxf1?',
        choices: [
          'To strip White of castling rights and force White to spend extra moves manually tucking the king on g2',
          'To win a rook on h1',
          'To open the h-file',
        ],
        answerIndex: 0,
        explanation:
          '7...Bxf1 forces 8.Kxf1, costing White castling rights and time while Black smoothly develops ...g6, ...Bg7, ...O-O, ...Nbd7, and ...Rfb8.',
      },
      'b4:8': {
        prompt: 'How should Black react if White tries to decline the Benko Gambit with 4.a4?',
        choices: [
          'Play 4...b4! to lock the queenside, gain space, and deny White’s knight the c3 square',
          'Play 4...bxa4 to open the a-file for White’s rook',
          'Play 4...a6 and hang the b5 pawn',
        ],
        answerIndex: 0,
        explanation:
          '4...b4! clamps down on the queenside, steals c3 from White’s b1 knight, and gives Black a comfortable Benoni-style game.',
      },
    },
  },
  {
    id: 'catalog-dutch-defense-black',
    title: 'Dutch Defense',
    eco: 'A80-A99',
    color: 'b',
    category: '1.d4',
    tags: ['Aggressive', 'Tactical', 'Semi-Open'],
    description:
      'Combative, unbalanced 1...f5 reply built around the dynamic Leningrad Dutch setup (...g6, ...Bg7, ...d6, ...e5), covering the Mainline 2.g3, 2.c4, 2.Nf3, Staunton Gambit 2.e4, Hopton 2.Bg5, 2.Nc3, and 2.Bf4.',
    variations: [
      'Leningrad Mainline (2.g3 Nf6 3.Bg2 g6)',
      '2.c4 Classical Order (2.c4 Nf6 3.Nc3 g6)',
      '2.Nf3 System (2.Nf3 Nf6 3.g3 g6)',
      'Staunton Gambit (2.e4 fxe4)',
      'Hopton / Anti-Dutch (2.Bg5)',
      'Korchnoi / 2.Nc3 (2.Nc3 Nf6 3.Bg5)',
      'London vs Dutch (2.Bf4)',
    ],
    pgn: `
[Event "Dutch Defense"]
[Site "Chess Lab"]

1. d4
1... f5! { The Dutch Defense: immediately seize control of e4 and steer the game into unbalanced, combative territory! [%cal Gf7f5,Gf5e4] [%csl Ge4] }
2. g3 { Mainline Fianchetto against the Dutch: White prepares Bg2 to contest the long diagonal. }
(2. c4 { Classical 2.c4 move order: White claims queenside space immediately. }
  2... Nf6 { Control e4 and develop naturally. [%cal Gg8f6,Gf6e4] }
  3. Nc3
  3... g6 { Steer directly into the dynamic Leningrad Dutch! [%cal Gg7g6,Gf8g7] }
  4. Nf3
  4... Bg7 { Claim the long diagonal. [%cal Gf8g7] }
  5. g3
  5... O-O { Castle early and prepare ...d6 and ...Qe8-...e5. [%cal Ge8g8] }
  6. Bg2
  6... d6 { Support ...e5 and keep White's pieces out of e5. [%cal Gd7d6] }
  7. O-O
  7... Qe8 { The signature Leningrad queen maneuver: prepare ...e5! [%cal Gd8e8,Ge7e5] [%csl Ge5] }
  8. d5
  8... Na6 { Head for c5 or c7 while keeping ...e5 and ...Bd7 ready. [%cal Gb8a6] }
  9. Rb1
  9... Bd7 { Complete development and prepare ...c6 or ...Nc5. [%cal Gc8d7] }
)
(2. Nf3 { Flexible 2.Nf3 move order: White develops before committing c4 or g3. }
  2... Nf6 { Develop and reinforce e4. [%cal Gg8f6] }
  3. g3
  3... g6 { Keep the consistent Leningrad fianchetto setup! [%cal Gg7g6,Gf8g7] }
  4. Bg2
  4... Bg7 { Claim the h8-a1 diagonal. [%cal Gf8g7] }
  5. O-O
  5... O-O { Castle early before committing the center pawns. [%cal Ge8g8] }
  6. c4
  6... d6 { Control e5 and prepare ...Qe8 or ...Nc6 followed by ...e5! [%cal Gd7d6] }
  7. Nc3
  7... Qe8 { Ready the thematic ...e5 central counterstrike! [%cal Gd8e8,Ge7e5] }
  8. b3
  8... e5! { Seize central space and open lines for Black's pieces! [%cal Ge7e5] }
)
(2. e4 { The Staunton Gambit: White sacrifices a pawn to attack Black's kingside light squares. }
  2... fxe4 { Accept the gambit pawn cleanly! [%cal Gf5e4] }
  3. Nc3
  3... Nf6 { Develop and defend e4 immediately. [%cal Gg8f6,Gf6e4] }
  4. Bg5
  4... Nc6! { Counterattack d4 and prepare ...d5 or ...e5! [%cal Gb8c6,Rc6d4] [%csl Rd4] }
  5. d5
  5... Ne5 { Plant the knight on an active central square! [%cal Gc6e5] }
  6. Qd4
  6... Nf7 { Kick the g5 bishop and defend e4 smoothly! [%cal Ge5f7,Rf7g5] }
  7. Bxf6
  7... exf6 { Open the f8 bishop's diagonal and keep the bishop pair! [%cal Ge7f6] }
  8. Nxe4
  8... f5 { Drive the knight back and prepare ...Be7 and ...O-O. [%cal Gf6f5,Rf5e4] }
)
(2. Bg5 { The Hopton Attack: White tries to disrupt Black's development and provoke ...h6/...g5. }
  2... g6 { Stay calm and stick to the Leningrad setup! [%cal Gg7g6,Gf8g7] }
  3. Nc3
  3... Bg7 { Fianchetto immediately, eyeing d4! [%cal Gf8g7,Gg7d4] }
  4. e4
  4... fxe4 { Accept the pawn cleanly while d4 is under fire. [%cal Gf5e4] }
  5. Nxe4
  5... d5! { Strike the center with tempo against the e4 knight! [%cal Gd7d5,Rd5e4] }
  6. Nc3
  6... Nc6 { Develop rapidly and pressure d4! [%cal Gb8c6,Rc6d4] }
  7. Nf3
  7... Bg4 { Pin f3 to pile up on d4 with a great position! [%cal Gc8g4,Rg4f3] }
)
(2. Nc3 { Korchnoi / 2.Nc3 Anti-Dutch: White prepares Bg5 or e4 immediately. }
  2... Nf6 { Control e4 and stop 3.e4 from coming free. [%cal Gg8f6,Gf6e4] }
  3. Bg5
  3... d5! { Seize central space and blunt White's tactical ambitions! [%cal Gd7d5] }
  4. Bxf6
  4... exf6 { Recapture toward the center and keep the bishop pair. [%cal Ge7f6] }
  5. e3
  5... c6 { Solidify d5 and prepare ...Bd6 and ...O-O. [%cal Gc7c6] }
  6. Bd3
  6... Bd6 { Place the bishop on its active diagonal. [%cal Gf8d6] }
  7. Qf3
  7... g6 { Defend f5 solidly and prepare ...O-O and ...Be6. [%cal Gg7g6] }
)
(2. Bf4 { London vs Dutch: White develops outside the pawn chain. }
  2... Nf6 { Control e4 and develop naturally. [%cal Gg8f6] }
  3. e3
  3... g6 { Keep the Leningrad structure! [%cal Gg7g6,Gf8g7] }
  4. Nf3
  4... Bg7 { Fianchetto onto the long diagonal. [%cal Gf8g7] }
  5. Be2
  5... O-O { Castle safely before striking the center. [%cal Ge8g8] }
  6. O-O
  6... d6 { Prepare ...Nc6 and ...e5 or ...Qe8! [%cal Gd7d6] }
  7. h3
  7... Nc6 { Prepare ...Qe8 and ...e5 with an active, flexible game. [%cal Gb8c6,Ge7e5] }
)
2... Nf6 { Develop and fight for the e4 square. [%cal Gg8f6,Gf6e4] }
3. Bg2
3... g6 { The Leningrad Dutch: combine the kingside fianchetto with ...f5 for dynamic central and kingside play! [%cal Gg7g6,Gf8g7] }
4. Nf3
4... Bg7 { Claim the long h8-a1 diagonal. [%cal Gf8g7] }
5. O-O
5... O-O { Castle early and prepare ...d6 and ...Qe8/...Nc6. [%cal Ge8g8] }
6. c4
6... d6 { Control e5 and set the stage for the thematic ...e5 break! [%cal Gd7d6] }
7. Nc3
7... Qe8! { Classic Leningrad Dutch maneuver: support ...e5 and keep the queen ready to swing to h5 or f7! [%cal Gd8e8,Ge7e5] [%csl Ge5] }
8. Re1 { White prepares e4 to challenge Black's center. }
8... e5! { Strike the center immediately and activate Black's entire army! [%cal Ge7e5,Re5d4] [%csl Ge5] }
9. dxe5
9... dxe5 { Recapture with a strong central presence and open lines. [%cal Gd6e5] }
10. e4
10... Nc6 { Develop rapidly and pressure d4! [%cal Gb8c6,Rc6d4] }
`,
    exercisesBySanPly: {
      'Qe8:14': {
        prompt: 'Why is 7...Qe8! the signature move of the Leningrad Dutch Defense?',
        choices: [
          'It prepares the thematic ...e5 central break while keeping the queen flexible to swing to h5 or f7',
          'It prepares to castle queenside',
          'It traps White’s c3 knight',
        ],
        answerIndex: 0,
        explanation:
          '7...Qe8 directly supports ...e5 (and avoids pins on the d-file), giving Black dynamic central and kingside play.',
      },
      'Nc6:8': {
        prompt: 'Against the Staunton Gambit (1.d4 f5 2.e4 fxe4 3.Nc3 Nf6 4.Bg5), why is 4...Nc6! a strong reply?',
        choices: [
          'It develops with tempo, hits d4, and avoids weakening the kingside while preparing ...Ne5-f7 to kick White’s bishop',
          'It immediately wins White’s queen',
          'It defends the f5 square',
        ],
        answerIndex: 0,
        explanation:
          '4...Nc6! fights for the initiative immediately; after 5.d5 Ne5 6.Qd4 Nf7, Black drives back White’s pieces and emerges with a great game.',
      },
      'e5:16': {
        prompt: 'In the Leningrad Dutch Mainline (7...Qe8 8.Re1), what is Black’s key thematic counterstrike?',
        choices: [
          '8...e5! to claim central space and open diagonals for Black’s bishops',
          '8...g5 to push the kingside pawns prematurely',
          '8...Kh8 to hide the king',
        ],
        answerIndex: 0,
        explanation:
          '8...e5! is the strategic heart of the Leningrad Dutch—it frees Black’s c8 bishop and meets White’s central play head-on.',
      },
    },
  },
  {
    id: 'catalog-queens-indian-black',
    title: "Queen's Indian Defense",
    eco: 'E12-E19',
    color: 'b',
    category: '1.d4',
    tags: ['Hypermodern', 'Positional', 'Solid'],
    description:
      'Refined hypermodern defense against 3.Nf3 that controls the e4 square with ...b6 and ...Bb7/...Ba6, covering the Fianchetto 4.g3 Ba6 (5.b3, 5.Qa4, 5.Nbd2), Petrosian 4.a3, Classical 4.Nc3, 4.e3, and 4.Bf4.',
    variations: [
      'Fianchetto Mainline (4.g3 Ba6 5.b3)',
      'Fianchetto Queen Defense (4.g3 Ba6 5.Qa4)',
      'Fianchetto Knight Defense (4.g3 Ba6 5.Nbd2)',
      'Petrosian System (4.a3 Bb7)',
      'Classical 4.Nc3 (4.Nc3 Bb7)',
      'Quiet 4.e3 System (4.e3 Bb7)',
      '4.Bf4 System (4.Bf4 Bb7)',
    ],
    pgn: `
[Event "Queen's Indian Defense"]
[Site "Chess Lab"]

1. d4
1... Nf6 { Control e4 flexibly. [%cal Gg8f6,Gf6e4] }
2. c4
2... e6 { Open the f8 bishop's diagonal and keep central options open. [%cal Ge7e6] }
3. Nf3
3... b6! { The Queen's Indian Defense: fight for the e4 square with pieces via ...Bb7 or ...Ba6! [%cal Gb7b6,Gc8b7,Gb7e4] [%csl Ge4] }
4. g3 { The Fianchetto Mainline: White contests the a8-h1 diagonal directly. }
(4. a3 { The Petrosian System: White prevents ...Bb4+ and prepares Nc3 and d5. }
  4... Bb7 { Seize the long diagonal and clamp down on e4! [%cal Gc8b7,Gb7e4] [%csl Ge4] }
  5. Nc3
  5... d5! { Strike the center immediately before White can play e4 or d5 for free! [%cal Gd7d5,Rd5c4] }
  6. cxd5
  6... Nxd5 { Recapture actively, keeping the long diagonal open for the b7 bishop! [%cal Gf6d5] }
  7. Qc2
  7... Nxc3 { Trade knights and prepare ...c5 to challenge White's center. [%cal Gd5c3] }
  8. bxc3
  8... Be7 { Develop smoothly and prepare ...O-O and ...c5. [%cal Gf8e7] }
  9. e4
  9... O-O { Castle safely and strike back with ...c5 next! [%cal Ge8g8,Gc7c5] }
)
(4. Nc3 { Classical 4.Nc3: White invites a Nimzo-style pin or plays for e4. }
  4... Bb7 { Control e4 along the long diagonal! [%cal Gc8b7,Gb7e4] }
  5. a3
  5... d5 { Contest the center immediately. [%cal Gd7d5] }
  6. cxd5
  6... Nxd5 { Keep the b7 bishop active on the open diagonal. [%cal Gf6d5] }
  7. e3
  7... Be7 { Prepare castling and ...O-O, ...c5. [%cal Gf8e7] }
  8. Bb5+
  8... c6 { Block the check cleanly and kick the bishop back! [%cal Gc7c6,Rc6b5] }
  9. Bd3
  9... O-O { Castle with an active, harmonious position. [%cal Ge8g8] }
)
(4. e3 { Quiet 4.e3 System: White develops solidly and avoids sharp 4.g3 Ba6 lines. }
  4... Bb7 { Take control of the a8-h1 diagonal immediately. [%cal Gc8b7,Gb7e4] }
  5. Bd3
  5... d5 { Claim central space and blunt White's d3 bishop. [%cal Gd7d5] }
  6. O-O
  6... Bd6 { Place the dark-squared bishop actively aiming at h2 and e5! [%cal Gf8d6] }
  7. b3
  7... O-O { Castle early and prepare ...Nbd7 and ...c5. [%cal Ge8g8] }
  8. Bb2
  8... Nbd7 { Complete minor-piece development with balanced, rich play. [%cal Gb8d7] }
)
(4. Bf4 { The 4.Bf4 System: White develops the dark-squared bishop outside the pawn chain. }
  4... Bb7 { Control e4 and pressure the long diagonal. [%cal Gc8b7,Gb7e4] }
  5. e3
  5... Bb4+! { Develop with check and disrupt White's smooth coordination! [%cal Gf8b4] }
  6. Nbd2
  6... O-O { Castle early before striking with ...d5 or ...c5. [%cal Ge8g8] }
  7. Bd3
  7... d5 { Challenge White's center cleanly. [%cal Gd7d5] }
  8. O-O
  8... Nbd7 { Develop smoothly and prepare ...c5 or ...Bd6! [%cal Gb8d7] }
)
4... Ba6! { Modern Mainline: immediately attack the undefended c4 pawn and disrupt White's smooth Bg2 setup! [%cal Gc8a6,Ra6c4] [%csl Rc4] }
5. b3 { Mainline defense: White supports c4 solidly while accepting a slightly weakened a8-h1 diagonal. }
(5. Qa4 { Queen Defense 5.Qa4: White defends c4 with the queen to avoid weakening the long diagonal. }
  5... Bb7 { Retreat with mission accomplished — White's queen is slightly exposed on a4! [%cal Ga6b7] }
  6. Bg2
  6... c5! { Strike White's center immediately! [%cal Gc7c5,Rc5d4] }
  7. dxc5
  7... bxc5 { Recapture toward the center and open the b-file! [%cal Gb6c5] }
  8. O-O
  8... Be7 { Develop calmly and prepare ...O-O and ...Nc6. [%cal Gf8e7] }
  9. Nc3
  9... O-O { Castle safely with active counterplay. [%cal Ge8g8] }
)
(5. Nbd2 { Knight Defense 5.Nbd2: White defends c4 with the knight and prepares Bg2 and e4. }
  5... Bb7 { Drop back to the long diagonal now that White's b1 knight is passively placed on d2! [%cal Ga6b7] }
  6. Bg2
  6... c5 { Challenge d4 immediately! [%cal Gc7c5,Rc5d4] }
  7. e4
  7... cxd4 { Open the center and win space for Black's pieces. [%cal Gc5d4] }
  8. Nxd4
  8... Nc6 { Challenge White's centralized knight immediately! [%cal Gb8c6,Rc6d4] }
  9. O-O
  9... Be7 { Prepare castling with a dynamic Hedgehog-style setup. [%cal Gf8e7] }
)
5... Bb4+! { Check first to lure White's bishop to d2, where it blocks the d-file and takes a square from the b1 knight! [%cal Gf8b4] [%csl Gb4] }
6. Bd2
6... Be7 { Drop back calmly — White's d2 bishop is slightly awkward and c5 is ready! [%cal Gb4e7] }
7. Bg2
7... c6! { Blunt White's g2 bishop and prepare ...d5 to build a rock-solid center! [%cal Gc7c6,Gd7d5] [%csl Gd5] }
8. O-O
8... d5 { Claim a strong central anchor with harmony across the board. [%cal Gd7d5] }
9. Bc3
9... O-O { Castle safely and prepare ...Nbd7 and ...Rc8! [%cal Ge8g8] }
10. Nbd2
10... Nbd7 { Complete development smoothly with a rock-solid, flexible position! [%cal Gb8d7] }
`,
    exercisesBySanPly: {
      'Ba6:8': {
        prompt: 'Why is 4...Ba6! the modern mainline against 4.g3 in the Queen’s Indian Defense?',
        choices: [
          'It immediately attacks the c4 pawn, forcing White into concessions (like 5.b3, 5.Qa4, or 5.Nbd2) before playing Bg2',
          'It threatens to win White’s rook on a1 on move 5',
          'It defends the f6 knight',
        ],
        answerIndex: 0,
        explanation:
          '4...Ba6 puts instant pressure on c4, disrupting White’s ideal piece coordination before White can comfortably fianchetto on g2.',
      },
      'Bb4+:10': {
        prompt: 'After 4.g3 Ba6 5.b3, why does Black insert 5...Bb4+! before retreating to e7?',
        choices: [
          'To lure White’s bishop to d2 (blocking the d-file and taking the d2 square from White’s knight) before playing ...Be7, ...c6, and ...d5',
          'To trade off Black’s dark-squared bishop on d2 immediately',
          'To win the b3 pawn',
        ],
        answerIndex: 0,
        explanation:
          '5...Bb4+! 6.Bd2 Be7 is a classic positional finesse: White’s bishop is less well-placed on d2 than on b2, making Black’s ...c6 and ...d5 plan much stronger.',
      },
      'd5:10': {
        prompt: 'Against the Petrosian System (4.a3 Bb7 5.Nc3), how should Black prevent White from seizing the entire center with e4?',
        choices: [
          'Play 5...d5! immediately to challenge c4 and open the long diagonal after 6.cxd5 Nxd5',
          'Play 5...a6 to mirror White',
          'Play 5...Be7 and allow 6.d5 and 7.e4',
        ],
        answerIndex: 0,
        explanation:
          '5...d5! strikes at the center right away, neutralizing White’s e4 ambitions and activating Black’s b7 bishop.',
      },
    },
  },
  {
    id: 'catalog-bogo-indian-black',
    title: 'Bogo-Indian Defense',
    eco: 'E11',
    color: 'b',
    category: '1.d4',
    tags: ['Solid', 'Positional', 'Hypermodern'],
    description:
      'Practical, low-theory companion to the Nimzo-Indian that checks on b4 immediately against 3.Nf3, covering 4.Bd2 Qe7 (5.g3, 5.e3, 5.Nc3, 5.a3), 4.Nbd2, 4.Nc3, and 4.Nfd2.',
    variations: [
      'Mainline 4.Bd2 Qe7 5.g3',
      'Solid 4.Bd2 Qe7 5.e3',
      'Knight 4.Bd2 Qe7 5.Nc3',
      'Exchange 4.Bd2 Qe7 5.a3',
      'Grünfeld Block (4.Nbd2)',
      'Nimzo Transpose (4.Nc3)',
      'Retreat Block (4.Nfd2)',
    ],
    pgn: `
[Event "Bogo-Indian Defense"]
[Site "Chess Lab"]

1. d4
1... Nf6 { Control e4 flexibly. [%cal Gg8f6,Gf6e4] }
2. c4
2... e6 { Open the diagonal for the f8 bishop. [%cal Ge7e6,Gf8b4] }
3. Nf3
3... Bb4+! { The Bogo-Indian Defense: develop with check to fight for dark squares and disrupt White's setup! [%cal Gf8b4] [%csl Gb4] }
4. Bd2 { Mainline reply: White challenges the checking bishop immediately. }
(4. Nbd2 { The Grünfeld Block: White avoids trading bishops and plans a3 to gain the bishop pair. }
  4... b6 { Prepare ...Bb7 to dominate the e4 square! [%cal Gb7b6,Gc8b7] }
  5. a3
  5... Bxd2+ { Trade off the bishop cleanly so White's pieces lose harmony. [%cal Gb4d2] }
  6. Qxd2
  6... Bb7 { Seize the long diagonal and control e4! [%cal Gc8b7,Gb7e4] [%csl Ge4] }
  7. e3
  7... O-O { Castle early and prepare ...d6 and ...Nbd7. [%cal Ge8g8] }
  8. Be2
  8... d6 { Control e5 and set up a rock-solid dark-square strategy! [%cal Gd7d6] }
  9. O-O
  9... Nbd7 { Complete development and prepare ...Ne4 or ...c5! [%cal Gb8d7,Gf6e4] }
)
(4. Nc3 { Knight Interposition: White transposes into a Nimzo-Indian structure with Nf3 already played. }
  4... c5! { Strike the center immediately before White consolidates! [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  5. e3
  5... O-O { Castle early and stay ahead in development. [%cal Ge8g8] }
  6. Bd3
  6... d5 { Contest the center directly. [%cal Gd7d5] }
  7. O-O
  7... Nc6 { Put pressure on d4 and prepare ...cxd4 or ...dxc4. [%cal Gb8c6,Rc6d4] }
  8. a3
  8... Bxc3 { Damage White's structure and clarify the center. [%cal Gb4c3] }
  9. bxc3
  9... dxc4 { Win a tempo against the d3 bishop before playing ...Qc7 and ...e5. [%cal Gd5c4] }
)
(4. Nfd2 { Rare 4.Nfd2 Retreat: White avoids trades and prepares a3 and Nc3. }
  4... O-O { Castle quickly while White's knights are tangled! [%cal Ge8g8] }
  5. a3
  5... Be7 { Drop back comfortably — White spent two tempi moving the f3 knight! [%cal Gb4e7] }
  6. Nc3
  6... d5! { Seize the center immediately! [%cal Gd7d5,Rd5c4] }
  7. e3
  7... c5 { Strike back at d4 and open lines for Black's pieces. [%cal Gc7c5,Rc5d4] }
  8. cxd5
  8... exd5 { Recapture actively with easy development for the c8 bishop. [%cal Ge6d5] }
)
4... Qe7! { The Classic Bogo-Indian mainline: defend b4, prepare ...Nc6 and ...e5, or trade on d2 on Black's terms! [%cal Gd8e7,Ge7b4] [%csl Ge7] }
5. g3 { Fianchetto Mainline: White prepares Bg2 and O-O to pressure the long diagonal. }
(5. e3 { Solid 5.e3: White develops quietly and prepares Bd3 and O-O. }
  5... Bxd2+ { Trade off the dark-squared bishops cleanly! [%cal Gb4d2] }
  6. Nbxd2
  6... d6 { Set up the classic dark-square pawn chain (...d6, ...e5) to blunt White's remaining bishop! [%cal Gd7d6,Ge6e5] }
  7. Be2
  7... O-O { Castle safely before pushing ...e5. [%cal Ge8g8] }
  8. O-O
  8... e5! { Claim central space and open the c8 bishop's diagonal! [%cal Ge6e5] [%csl Ge5] }
  9. Qc2
  9... Bg4 { Activate the light-squared bishop with active piece play. [%cal Gc8g4] }
)
(5. Nc3 { 5.Nc3: White develops the knight and threatens a3. }
  5... O-O { Castle early and stay flexible. [%cal Ge8g8] }
  6. e3
  6... d6 { Prepare ...e5 and ...Bxc3! [%cal Gd7d6] }
  7. Bd3
  7... Bxc3 { Trade on c3 before locking the center with ...e5. [%cal Gb4c3] }
  8. Bxc3
  8... Nbd7 { Support the liberating ...e5 central break! [%cal Gb8d7,Ge6e5] }
  9. O-O
  9... e5! { Equalize completely with active central play! [%cal Ge6e5] }
)
(5. a3 { Immediate 5.a3: White forces the bishop trade right away. }
  5... Bxd2+ { Capture on d2 cleanly. [%cal Gb4d2] }
  6. Qxd2
  6... d6 { Prepare ...e5 and ...O-O with a rock-solid dark-square structure. [%cal Gd7d6] }
  7. Nc3
  7... O-O { Castle early before striking the center. [%cal Ge8g8] }
  8. e4
  8... e5! { Challenge White's center immediately so Black never gets cramped! [%cal Ge6e5,Re5d4] [%csl Ge5] }
  9. d5
  9... a5 { Clamp down on White's queenside and secure c5 for Black's knight! [%cal Ga7a5] }
)
5... Nc6 { Develop actively and prepare ...Bxd2+ followed by ...d6 and ...e5! [%cal Gb8c6] }
6. Bg2
6... Bxd2+ { Trade off the dark-squared bishops so Black can build a rock-solid dark-square pawn chain! [%cal Gb4d2] }
7. Nbxd2
7... d6 { Prepare the thematic ...e5 central push! [%cal Gd7d6,Ge6e5] }
8. O-O
8... O-O { Complete kingside safety before opening the center. [%cal Ge8g8] }
9. e4
9... e5! { Meet White's center head-on and free the c8 bishop! [%cal Ge6e5] [%csl Ge5] }
10. d5
10... Nb8 { Reroute smoothly via ...a5 and ...Na6-c5 to dominate the c5 outpost! [%cal Gc6b8,Gb8a6,Ga6c5] }
`,
    exercisesBySanPly: {
      'Qe7:8': {
        prompt: 'What is the strategic purpose of 4...Qe7! after 1.d4 Nf6 2.c4 e6 3.Nf3 Bb4+ 4.Bd2?',
        choices: [
          'It defends b4 without immediately surrendering the bishop, while preparing ...Nc6, ...Bxd2+, ...d6, and the freeing ...e5 break',
          'It threatens ...Qxe2#',
          'It prepares ...O-O-O on move 5',
        ],
        answerIndex: 0,
        explanation:
          '4...Qe7 keeps the tension on b4 and directly supports Black’s core Bogo-Indian plan: trading dark-squared bishops and placing pawns on d6 and e5.',
      },
      'e5:18': {
        prompt: 'After trading dark-squared bishops with ...Bxd2+ in the Bogo-Indian (5.g3 Nc6 6.Bg2 Bxd2+ 7.Nbxd2 d6 8.O-O O-O 9.e4), why is 9...e5! the key move?',
        choices: [
          'It places Black’s pawns on dark squares (d6-e5) to complement Black’s remaining light-squared bishop and contest the center',
          'It sacrifices a pawn for a kingside mate',
          'It traps White’s g2 bishop immediately',
        ],
        answerIndex: 0,
        explanation:
          'Once dark-squared bishops are traded, putting pawns on d6 and e5 frees Black’s c8 bishop and gives Black a rock-solid central foothold.',
      },
      'Bb7:12': {
        prompt: 'Against 4.Nbd2 b6 5.a3 Bxd2+ 6.Qxd2, why does Black immediately play 6...Bb7?',
        choices: [
          'To control the e4 square along the long diagonal and follow up with ...O-O, ...d6, ...Nbd7, and ...Ne4',
          'To attack White’s b2 pawn immediately',
          'To prepare ...Bxf3 right away',
        ],
        answerIndex: 0,
        explanation:
          'With White’s dark-squared bishop still on c1, Black’s b7 bishop dominates the long diagonal and clamps down on e4.',
      },
    },
  },
];

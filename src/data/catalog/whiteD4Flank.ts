import type { CatalogOpening } from './types';

export const WHITE_D4_FLANK_OPENINGS: CatalogOpening[] = [
  {
    id: 'catalog-queens-gambit-white',
    title: "Queen's Gambit",
    eco: 'D06-D69',
    color: 'w',
    category: '1.d4',
    tags: ['Positional', 'Solid', 'Closed'],
    description:
      "Cornerstone 1.d4 opening fighting for central supremacy, covering the QGD Exchange, 4...Nxd5, Tarrasch, Queen's Gambit Accepted, Slav, Semi-Slav, Albin Countergambit, Chigorin, and Baltic defenses.",
    variations: [
      'QGD Exchange Variation (Carlsbad)',
      'QGD 4...Nxd5 Sideline',
      'Tarrasch Defense (3...c5)',
      "Queen's Gambit Accepted (2...dxc4)",
      'Slav Defense (2...c6)',
      'Semi-Slav Defense (2...c6 4...e6)',
      'Albin Countergambit (2...e5)',
      'Chigorin Defense (2...Nc6)',
      'Baltic / Keres Defense (2...Bf5)',
    ],
    pgn: `
[Event "Queen's Gambit"]
[Site "Chess Lab"]

1. d4 { Stake a firm claim in the center and open the c1-h6 diagonal. [%cal Gd2d4] [%csl Gc5,Ge5] }
1... d5
2. c4! { The Queen's Gambit: attack Black's d5 pawn with a wing pawn to fight for central dominance. [%cal Gc2c4,Rc4d5] [%csl Rd5] }
2... e6 { Queen's Gambit Declined: Black reinforces d5 solidly. }
(2... dxc4 { Queen's Gambit Accepted: Black surrenders the center to win temporary time. }
  3. Nf3 { Prevent ...e5 and prepare to recover the c4 pawn effortlessly. [%cal Gg1f3,Gf3e5] }
  3... Nf6
  4. e3 { Open the f1-a6 diagonal to recapture c4 next move. [%cal Ge2e3,Gf1c4] }
  4... e6
  5. Bxc4 { Recover the pawn with active development and a central majority. [%cal Gf1c4] }
  5... c5
  6. O-O { Castle quickly; White enjoys smooth piece coordination. [%cal Ge1g1] }
  6... a6
  7. Qe2 { Clear d1 for the rook and support e4 or Rd1 ideas. [%cal Gd1e2,Gf1d1] }
  7... b5
  8. Bb3 { Tuck the bishop onto the a2-g8 diagonal aiming at Black's kingside. [%cal Gc4b3,Rb3f7] }
  8... Bb7
  9. Rd1 { Seize the d-file opposite Black's queen and prepare dxc5 or e4. [%cal Gf1d1,Rd1d8] }
  9... Nbd7
  10. Nc3 { Complete development with strong central pressure and easy piece play. [%cal Gb1c3] }
)
(2... c6 { The Slav Defense: Black supports d5 without blocking the c8 bishop. }
  3. Nf3 { Develop naturally and keep c4 flexible. [%cal Gg1f3] }
  3... Nf6
  4. Nc3 { Increase pressure on d5 and prepare e3 or Bg5. [%cal Gb1c3,Rc3d5] }
  4... dxc4
  (4... e6 { The Semi-Slav Defense: Black builds an ultra-solid pawn triangle on c6-d5-e6. }
    5. e3 { Defend c4 calmly and open the diagonal for the light-squared bishop. [%cal Ge2e3,Gf1d3] }
    5... Nbd7
    6. Bd3 { Develop actively and prepare O-O and e4. [%cal Gf1d3] }
    6... dxc4
    7. Bxc4 { Recapture with tempo before Black can consolidate on the queenside. [%cal Gd3c4] }
    7... b5
    8. Bd3 { Retreat to the active b1-h7 diagonal while eyeing e4. [%cal Gc4d3,Ge3e4] }
    8... Bb7
    9. O-O { Castle safely before opening the center. [%cal Ge1g1] }
    9... a6
    10. e4! { Strike in the center to seize space and activate every White piece! [%cal Ge3e4,Ge4e5] [%csl Ge4,Gd5] }
    10... c5
    11. d5 { Push past the blockade to blow open lines against Black's uncastled king! [%cal Gd4d5,Rd5e6] }
  )
  5. a4! { Stop Black from clinging to the c4 pawn with ...b5. [%cal Ga2a4,Ra4b5] [%csl Gb5] }
  5... Bf5
  6. e3 { Prepare Bxc4 with a clean central pawn duo. [%cal Ge2e3,Gf1c4] }
  6... e6
  7. Bxc4 { Reclaim the pawn while keeping a strong center. [%cal Gf1c4] }
  7... Bb4
  8. O-O { Complete development; White will expand with Qe2 and e4. [%cal Ge1g1] }
  8... O-O
  9. Qe2 { Support the e4 central push and clear d1 for a rook. [%cal Gd1e2,Ge3e4] }
  9... Nbd7
  10. e4! { Seize the full center with tempo against the f5 bishop! [%cal Ge3e4,Re4f5] [%csl Gd4,Ge4] }
  10... Bg6
)
(2... e5 { The Albin Countergambit: Black sacrifices a pawn to cramp White with ...d4. }
  3. dxe5 { Accept the pawn cleanly. [%cal Gd4e5] }
  3... d4
  4. Nf3 { Attack d4 and prevent ...Qh4+ ideas. [%cal Gg1f3,Rf3d4] }
  4... Nc6
  5. g3 { Fianchetto the bishop to neutralize d4 and keep the extra pawn safely. [%cal Gg2g3,Gf1g2] }
  5... Be6
  6. Nbd2 { Defend c4 and prepare Bg2 and O-O with a clear extra pawn. [%cal Gb1d2,Gd2c4] }
  6... Qd7
  7. Bg2 { Complete the fianchetto and pressure Black's queenside. [%cal Gf1g2,Rg2b7] }
  7... O-O-O
  8. O-O { Castle into safety while Black's king faces future queenside play. [%cal Ge1g1] }
  8... Bh3
  9. Bxh3 { Trade off Black's most dangerous attacking piece. [%cal Gg2h3] }
  9... Qxh3
  10. Ne4 { Centralize the knight with an extra pawn and solid control. [%cal Gd2e4] }
)
(2... Nc6 { The Chigorin Defense: Black develops dynamically to pressure d4. }
  3. Nf3 { Defend d4 and keep central control. [%cal Gg1f3] }
  3... Bg4
  4. cxd5 { Force Black's hand immediately in the center. [%cal Gc4d5] }
  4... Bxf3
  5. gxf3 { Recapture toward the center and open the g-file while keeping the bishop pair! [%cal Gg2f3,Gg1g7] }
  5... Qxd5
  6. e3 { Solidify d4 and prepare Nc3 with tempo against Black's queen. [%cal Ge2e3,Gb1c3] }
  6... e5
  7. Nc3 { Develop with tempo on the queen. [%cal Gb1c3,Rc3d5] }
  7... Bb4
  8. Bd2 { Break the pin cleanly and threaten Nxd5. [%cal Gc1d2] }
  8... Bxc3
  9. bxc3 { Strengthen the center and open the b-file for the rook. [%cal Gb2c3,Ga1b1] }
  9... Qd6
  10. Rb1 { Pressure b7 immediately with a massive center and bishop pair. [%cal Ga1b1,Rb1b7] }
)
(2... Bf5 { The Baltic / Keres Defense: Black develops the c8 bishop early, leaving b7 vulnerable. }
  3. cxd5 { Immediately test Black's setup by taking on d5. [%cal Gc4d5] }
  3... Bxb1
  4. Qa4+! { Intermezzo check before recapturing on b1, disrupting Black's queenside! [%cal Gd1a4,Ra4e8] }
  4... c6
  5. Rxb1 { Recapture the bishop while keeping a clean central pawn majority. [%cal Ga1b1] }
  5... Qxd5
  6. Nf3 { Develop smoothly and guard d4. [%cal Gg1f3] }
  6... e6
  7. e3 { Open the diagonal for the f1 bishop. [%cal Ge2e3,Gf1c4] }
  7... Nf6
  8. Bd2 { Connect the pieces and prepare Bc4 or b4. [%cal Gc1d2] }
  8... Nbd7
  9. Bc4 { Develop with tempo against Black's queen! [%cal Gf1c4,Rc4d5] }
  9... Qf5
  10. O-O { Castle safely with the bishop pair and strong central control. [%cal Ge1g1] }
)
3. Nc3 { Pile pressure onto d5 and control e4. [%cal Gb1c3,Rc3d5] }
3... Nf6
(3... c5 { The Tarrasch Defense: Black fights actively for space at the cost of an isolated d-pawn. }
  4. cxd5 { Clarify the center immediately to saddle Black with an isolated d5 pawn. [%cal Gc4d5] }
  4... exd5
  5. Nf3 { Control d4 and prepare the deadly g3-Bg2 fianchetto against d5. [%cal Gg1f3,Gg2g3] }
  5... Nc6
  6. g3 { The Rubinstein/Schlechter setup: aim the f1 bishop straight at d5! [%cal Gg2g3,Gf1g2] [%csl Rd5] }
  6... Nf6
  7. Bg2 { Pressure d5 down the long diagonal. [%cal Gf1g2,Rg2d5] }
  7... Be7
  8. O-O { Castle safely before beginning the blockade on d4. [%cal Ge1g1] }
  8... O-O
  9. Bg5 { Pin the f6 knight to undermine Black's defense of d5. [%cal Gc1g5,Rg5f6] }
  9... cxd4
  10. Nxd4 { Plant the knight firmly on the dream blockade square in front of d5! [%cal Gf3d4] [%csl Gd4,Rd5] }
  10... h6
  11. Be3 { Keep the bishop active while maintaining total control over d4. [%cal Gg5e3] }
)
4. cxd5! { The Exchange Variation: fix the famous Carlsbad pawn structure and open the c-file. [%cal Gc4d5] [%csl Gc1,Gc7] }
4... exd5 { Black recaptures to keep a central pawn, locking in the c8 bishop. }
(4... Nxd5?! { Hands White a massive central pawn duo for free. }
  5. e4! { Seize the full center with tempo against the d5 knight. [%cal Ge2e4,Re4d5] [%csl Gd4,Ge4] }
  5... Nxc3
  6. bxc3 { Strengthen the d4 pawn and open the b-file. [%cal Gb2c3] }
  6... c5
  7. Nf3 { Develop cleanly with a dominant center. [%cal Gg1f3] }
  7... cxd4
  8. cxd4 { Maintain the imposing central phalanx. [%cal Gc3d4] [%csl Gd4,Ge4] }
  8... Bb4+
  9. Bd2 { Offer a favorable bishop trade to neutralize Black's activity. [%cal Gc1d2] }
  9... Bxd2+
  10. Qxd2 { Keep the queen active and prepare Bc4 and O-O. [%cal Gd1d2] }
  10... O-O
  11. Bc4 { Point the bishop at f7 with a crushing central space advantage. [%cal Gf1c4] }
)
5. Bg5 { Pin the f6 knight immediately, increasing pressure on d5. [%cal Gc1g5,Rg5f6] [%csl Rf6] }
5... Be7
6. e3 { Solidify d4 and open the diagonal for the light-squared bishop. [%cal Ge2e3,Gf1d3] }
6... c6
7. Bd3 { Aim the bishop straight at Black's kingside (h7). [%cal Gf1d3,Rd3h7] [%csl Rh7] }
7... Nbd7
8. Qc2 { Control e4 and keep the knight flexible for Nge2. [%cal Gd1c2,Gc2e4] }
8... O-O
9. Nge2 { Avoid ...Ne4 trades and prepare either O-O + minority attack (b4-b5) or kingside f3-e4! [%cal Gg1e2,Gf2f3,Ge3e4] }
9... Re8
10. O-O { Castle into safety and connect rooks. [%cal Ge1g1] }
10... Nf8
11. f3 { Prepare the thematic central break e4 to launch a kingside offensive! [%cal Gf2f3,Ge3e4] [%csl Ge4] }
`,
    exercisesBySanPly: {
      'c4:3': {
        prompt: "Why is 2. c4 in the Queen's Gambit not a true pawn sacrifice?",
        choices: [
          'Because Black is not allowed to capture on c4',
          'Because White can easily win the c4 pawn back (e.g. with e3 and Bxc4) while gaining central control',
          'Because White immediately mates on f7 if Black takes',
        ],
        answerIndex: 1,
        explanation:
          'If Black plays 2...dxc4 and tries to hold the pawn with ...b5, White undermines it with a4 and b3. Meanwhile, 2. c4 fights for the center with a wing pawn.',
      },
      'cxd5:7': {
        prompt: 'What is White’s long-term plan after 4. cxd5 exd5 in the QGD Exchange Variation?',
        choices: [
          'Either a queenside minority attack (b4-b5 to weaken c6) or a central f3 + e4 break',
          'Sacrificing the b2 pawn to open the b-file',
          'Trading all pieces immediately into a drawn pawn endgame',
        ],
        answerIndex: 0,
        explanation:
          'The Carlsbad structure gives White two classic plans: pushing b4-b5 to create a weak c6 pawn, or playing Nge2, f3, and e4 to launch a kingside attack.',
      },
      'a4:9': {
        prompt: 'In the Slav Defense (2...c6 3.Nf3 Nf6 4.Nc3 dxc4), why does White play 5. a4!?',
        choices: [
          'To stop Black from defending the c4 pawn with ...b5',
          'To prepare Ra3-g3 immediately',
          'To threaten a5-a6 winning Black’s queen',
        ],
        answerIndex: 0,
        explanation:
          '5. a4! prevents ...b5 so White can comfortably recapture on c4 with e3 and Bxc4 while keeping a strong center.',
      },
    },
  },

  {
    id: 'catalog-london-white',
    title: 'London System',
    eco: 'D02',
    color: 'w',
    category: '1.d4',
    tags: ['Solid', 'System', 'Positional'],
    description:
      "Ultra-reliable, easy-to-learn 1.d4 system with Bf4 and a rock-solid pawn pyramid, covering Black's Classical ...d5, early ...c5 & ...Qb6, ...Bf5 symmetry, ...e6 & ...Bd6, ...c6, King's Indian, and Anti-London ...Nh5.",
    variations: [
      'Classical ...d5 2...Nf6 Setup',
      'Early ...c5 & ...Qb6',
      'Symmetrical ...Bf5',
      'Early ...e6 & ...Bd6',
      'Solid ...c6 Setup',
      "King's Indian Setup (1...Nf6 2...g6)",
      'Anti-London ...Nh5 (1...Nf6 2...Nh5)',
    ],
    pgn: `
[Event "London System"]
[Site "Chess Lab"]

1. d4 { Claim central space and open the c1-h6 diagonal for the London bishop. [%cal Gd2d4] }
1... d5
(1... Nf6 { Black delays ...d5, often heading for a King's Indian or Anti-London setup. }
  2. Bf4 { Stick to the London bishop development immediately. [%cal Gc1f4] }
  2... g6 { King's Indian Setup: Black prepares to fianchetto on g7. }
  (2... Nh5 { Anti-London ...Nh5: Black immediately hunts down White's dark-squared bishop. }
    3. Bg5 { Step aside calmly while provoking weaknesses on Black's kingside. [%cal Gf4g5] }
    3... h6
    4. Bh4 { Maintain the diagonal pressure and invite ...g5. [%cal Gg5h4] }
    4... g5
    5. e3! { Open the queen's attack on the h5 knight while keeping the bishop safe! [%cal Ge2e3,Rd1h5] [%csl Rh5] }
    5... Nf6
    6. Bg3 { Retreat to a safe, active post now that Black's kingside is overextended. [%cal Gh4g3] }
    6... Bg7
    7. c4 { Strike the center immediately to punish Black's flank pawn moves. [%cal Gc2c4] }
    7... c5
    8. Nc3 { Develop actively and control d5. [%cal Gb1c3,Gc3d5] }
    8... cxd4
    9. exd4 { Keep a strong center and open lines for the f1 bishop. [%cal Ge3d4] }
    9... O-O
    10. Nf3 { Smooth development with extra space and a safer king. [%cal Gg1f3] }
  )
  3. Nc3 { Against ...g6, Jobava-style Nc3 + h4 is a fierce attacking plan! [%cal Gb1c3,Gh2h4] }
  3... d5
  4. e3 { Solidify d4 and open the f1-a6 diagonal. [%cal Ge2e3] }
  4... Bg7
  5. h4! { Launch a direct kingside pawn storm before Black settles in. [%cal Gh2h4,Gh4h5] [%csl Gh5] }
  5... O-O
  6. Be2 { Prepare h5 and control g4. [%cal Gf1e2] }
  6... c5
  7. h5 { Pry open the h-file toward Black's castled king! [%cal Gh4h5,Rh5g6] }
  7... Nc6
  8. hxg6 { Open the h-file for the h1 rook. [%cal Gh5g6,Rh1h8] }
  8... hxg6
  9. Nf3 { Develop naturally and prepare Qd2 or Ne5. [%cal Gg1f3] }
  9... Bf5
  10. Qd2 { Connect the rooks and keep both kingside and central options open. [%cal Gd1d2] }
)
2. Bf4 { The signature London move: develop the dark-squared bishop outside the pawn chain before playing e3. [%cal Gc1f4] [%csl Gf4] }
2... Nf6
(2... c5 { Black challenges White's center immediately. }
  3. e3 { Maintain the solid London triangle without flinching. [%cal Ge2e3] }
  3... Nc6
  4. c3 { Complete the rock-solid d4-e3-c3 pawn pyramid. [%cal Gc2c3] [%csl Gc3,Gd4,Ge3] }
  4... Qb6 { Black targets the b2 pawn vacated by White's bishop. }
  5. Qb3! { Defend b2 calmly and offer a favorable queen trade that opens the a-file. [%cal Gd1b3,Rb3b6] }
  5... c4
  6. Qc2 { Retreat cleanly — next come Nd2, e4, or b3 to undermine c4. [%cal Gb3c2] }
  6... Bf5
  7. Qc1 { Sidestep the bishop with zero weaknesses and prepare Nd2 and e4. [%cal Gc2c1] }
  7... e6
  8. Nd2 { Develop harmoniously and support e4 or b3. [%cal Gb1d2,Ge3e4] }
  8... Nf6
  9. Ngf3 { Control e5 and complete kingside development. [%cal Gg1f3] }
  9... Be7
  10. Be2 { Prepare O-O and an eventual b3 or e4 break. [%cal Gf1e2] }
)
3. e3 { Lock in the dark-squared bishop outside the chain and open the f1-a6 diagonal. [%cal Ge2e3] }
3... e6
(3... Bf5 { Black copies the London setup, leaving b7 undefended. }
  4. c4! { Switch gears immediately to punish Black's weakened queenside! [%cal Gc2c4,Rc4d5] [%csl Gb7] }
  4... e6
  5. Nc3 { Increase central pressure and prepare Qb3. [%cal Gb1c3] }
  5... c6
  6. Qb3 { Target b7 right away, forcing Black into passive defense. [%cal Gd1b3,Rb3b7] [%csl Rb7] }
  6... Qb6
  7. c5 { Gain queenside space and seize the b-file if queens come off. [%cal Gc4c5,Rc5b6] }
  7... Qxb3
  8. axb3 { Open the a-file for the a1 rook! [%cal Ga2b3,Ga1a7] }
  8... Nbd7
  9. b4 { Launch a queenside pawn march to squeeze Black. [%cal Gb3b4,Gb4b5] }
  9... Be7
  10. b5 { Undermine c6 and dominate the queenside! [%cal Gb4b5,Rb5c6] }
)
(3... c6 { Solid Slav-like Setup: Black fortifies d5 before deciding on the c8 bishop. }
  4. Nd2 { Keep c4 and c3 both available depending on Black's next move. [%cal Gb1d2] }
  4... Bf5
  5. Ngf3 { Develop smoothly and eye the e5 outpost. [%cal Gg1f3,Gf3e5] }
  5... e6
  6. c4 { Challenge the center now that Black's bishop has left the queenside. [%cal Gc2c4] }
  6... Nbd7
  7. Qb3 { Pressure b7 immediately! [%cal Gd1b3,Rb3b7] }
  7... Qb6
  8. c5 { Seize queenside space and invite a favorable queen trade. [%cal Gc4c5] }
  8... Qxb3
  9. axb3 { Open the a-file and prepare b4-b5. [%cal Ga2b3] }
  9... Be7
  10. b4 { Expand on the queenside with lasting structural pressure. [%cal Gb3b4] }
)
4. Nd2 { Develop flexibly without blocking the c-pawn; supports a future e4 or Ne5. [%cal Gb1d2] }
4... c5
(4... Bd6 { Black challenges the London bishop immediately before pushing ...c5. }
  5. Bg3! { Step back to g3; ...Bxg3 hxg3 gives White a dream open h-file. [%cal Gf4g3,Gh2g3] }
  5... O-O
  6. Bd3 { Point the bishop at h7 and prepare Ngf3 and Qe2. [%cal Gf1d3,Rd3h7] }
  6... b6
  7. Ngf3 { Control e5 and complete kingside development. [%cal Gg1f3,Gf3e5] }
  7... Bb7
  8. Qe2 { Prepare e4 or Ne5 while keeping castling flexible. [%cal Gd1e2,Ge3e4] }
  8... c5
  9. c3 { Complete the London pyramid to keep d4 rock-solid. [%cal Gc2c3] }
  9... Nc6
  10. Rd1 { Centralize the rook and prepare e4 or O-O with a harmonious game. [%cal Ga1d1] }
)
5. c3 { Build the famous London pyramid (c3-d4-e3) that resists any central counterattack. [%cal Gc2c3] [%csl Gc3,Gd4,Ge3] }
5... Nc6
6. Ngf3 { Control e5 — the dream outpost for White's knight! [%cal Gg1f3,Gf3e5] [%csl Ge5] }
6... Bd6
7. Bg3! { Step back calmly! If Black captures on g3, hxg3 opens the h-file for White's rook. [%cal Gf4g3,Gh2g3] [%csl Gh1,Gh7] }
7... O-O
8. Bd3 { Aim at h7; next plans include Ne5, f4, and a kingside attack. [%cal Gf1d3,Rd3h7] [%csl Rh7] }
8... b6
9. Ne5 { Plant the knight on the dominant e5 outpost! [%cal Gf3e5] [%csl Ge5] }
9... Bb7
10. f4 { Cement the e5 knight forever and prepare Qf3 or O-O for a kingside attack! [%cal Gf2f4,Gf4e5] [%csl Ge5] }
`,
    exercisesBySanPly: {
      'Bf4:3': {
        prompt: 'Why does White play 2. Bf4 before 3. e3 in the London System?',
        choices: [
          'To attack the c7 pawn immediately on move 3',
          'To develop the dark-squared bishop outside the pawn chain so it is not trapped behind e3',
          'Because 2. e3 is a blunder against 2...Bg4',
        ],
        answerIndex: 1,
        explanation:
          'Developing Bf4 first solves the classic "bad c1 bishop" problem of 1.d4 openings before closing the chain with e3 and c3.',
      },
      'Bg3:13': {
        prompt: 'When Black challenges the London bishop with ...Bd6, why is 7. Bg3! the standard reply?',
        choices: [
          'Because if Black plays ...Bxg3, White recaptures hxg3 and gets an open h-file for the rook',
          'Because 7. Bxd6 loses the queen',
          'Because White wants to retreat the bishop to h2 and f1',
        ],
        answerIndex: 0,
        explanation:
          '7. Bg3 refuses to help Black develop with ...Qxd6, and invites ...Bxg3 hxg3, giving White a semi-open h-file pointing at Black’s kingside.',
      },
      'Qb3:9': {
        prompt: 'Against 2...c5 3.e3 Nc6 4.c3 Qb6, why is 5. Qb3! White’s cleanest defense of b2?',
        choices: [
          'It immediately wins the c5 pawn',
          'It defends b2 and offers a queen trade that opens the a-file for White’s rook',
          'It threatens checkmate on b8',
        ],
        answerIndex: 1,
        explanation:
          'If Black trades queens with ...Qxb3, White recaptures axb3 and gains an open a-file; if Black pushes ...c4, White retreats Qc2 and undermines c4 later.',
      },
    },
  },

  {
    id: 'catalog-catalan-white',
    title: 'Catalan Opening',
    eco: 'E00-E09',
    color: 'w',
    category: '1.d4',
    tags: ['Positional', 'Solid', 'Closed'],
    description:
      "Grandmaster favorite combining Queen's Gambit central pressure with a deadly g2 fianchetto bishop, covering the Closed Catalan, Open Catalan, 4...Bb4+ check, Tarrasch ...c5, Slav-Catalan, and ...b6 Fianchetto.",
    variations: [
      'Closed Catalan (4...Be7 6...dxc4)',
      'Solid Closed Catalan (6...Nbd7)',
      'Open Catalan (4...dxc4 5...Nc6)',
      'Open Catalan Classical (4...dxc4 5...a6)',
      'Check Variation (4...Bb4+)',
      'Tarrasch / ...c5 Setup (3...c5)',
      'Slav-Catalan (4...c6)',
      'Queenside Fianchetto (4...b6)',
    ],
    pgn: `
[Event "Catalan Opening"]
[Site "Chess Lab"]

1. d4 { Take the center cleanly. [%cal Gd2d4] }
1... Nf6
2. c4 { Grab queenside space and prepare to fight for d5. [%cal Gc2c4] }
2... e6
3. g3! { The Catalan Opening: prepare to place a monster bishop on the h1-a8 long diagonal. [%cal Gg2g3,Gf1g2] [%csl Gg2] }
3... d5
(3... c5 { The Tarrasch / ...c5 Setup: Black strikes the center before playing ...d5. }
  4. Nf3 { Develop naturally and prepare to recapture on d4 with the knight. [%cal Gg1f3] }
  4... cxd4
  5. Nxd4 { Centralize the knight with an eye on b5 and f5. [%cal Gf3d4] }
  5... d5
  6. Bg2 { Unleash the Catalan bishop straight onto d5! [%cal Gf1g2,Rg2d5] }
  6... e5
  7. Nf3 { Attack the e5 pawn immediately! [%cal Gd4f3,Rf3e5] }
  7... d4
  8. O-O { Castle quickly; White will undermine Black's overextended center with e3! [%cal Ge1g1,Ge2e3] }
  8... Nc6
  9. e3 { Strike the d4 wedge while Black's king is still in the center. [%cal Ge2e3,Re3d4] [%csl Rd4] }
  9... Bc5
  10. exd4 { Open the e-file toward Black's king with strong initiative. [%cal Ge3d4,Rf1e1] }
  10... exd4
)
4. Bg2 { Unleash the Catalan bishop! It exerts relentless pressure on d5 and Black's entire queenside. [%cal Gf1g2,Rg2d5,Rg2b7] [%csl Rd5,Rb7] }
4... Be7 { The Closed Catalan: Black develops solidly and prepares to castle. }
(4... dxc4 { The Open Catalan: Black takes the pawn immediately to test White's compensation. }
  5. Nf3 { Develop and prepare to recover c4 with Qa4 or Ne5. [%cal Gg1f3] }
  5... Nc6
  (5... a6 { Open Catalan Classical: Black prepares ...b5 to hold c4 and expand. }
    6. O-O { Castle immediately; long-diagonal pressure matters more than grabbing c4 right away. [%cal Ge1g1] }
    6... Nc6
    7. e3 { Keep d4 rock-solid and prepare Qe2 and Rd1. [%cal Ge2e3] }
    7... Bd7
    8. Qe2 { Target c4 and clear d1 for the rook. [%cal Gd1e2,Re2c4] }
    8... b5
    9. Rd1 { Line up the rook on the d-file before breaking with Ne5. [%cal Gf1d1] }
    9... Rb8
    10. Ne5! { Activate the knight and unleash the g2 bishop against c6 and b7! [%cal Gf3e5,Rg2c6] [%csl Rc6] }
    10... Nxe5
    11. dxe5 { Drive Black's f6 knight away with a ferocious central initiative! [%cal Gd4e5,Re5f6] }
  )
  6. Qa4 { Pin the c6 knight and threaten Qxc4 with a strong initiative. [%cal Gd1a4,Ra4c4,Ra4c6] [%csl Rc4] }
  6... Bb4+
  7. Bd2 { Block the check and challenge Black's active bishop. [%cal Gc1d2,Rd2b4] }
  7... Nd5
  8. Bxb4 { Remove the defender and keep long-diagonal pressure. [%cal Gd2b4] }
  8... Nxb4
  9. O-O { Castle into safety; White will win c4 back with a3 and Na3/Nbd2. [%cal Ge1g1] }
  9... Rb8
  10. Nc3 { Develop with tempo ideas and control e4 and d5. [%cal Gb1c3] }
  10... O-O
  11. Rfd1 { Seize the d-file with huge positional compensation for the temporary pawn. [%cal Gf1d1] }
)
(4... Bb4+ { Black throws in an early check to disrupt White's queenside. }
  5. Bd2 { Offer a bishop trade — trading dark-squared bishops favors White's light-square grip. [%cal Gc1d2,Rd2b4] }
  5... Be7
  6. Nf3 { Develop and prepare to castle. [%cal Gg1f3] }
  6... O-O
  7. O-O { Safe king with full Catalan pressure intact. [%cal Ge1g1] }
  7... c6
  8. Qc2 { Control e4 and clear d1 for the rook. [%cal Gd1c2,Gf1d1] }
  8... b6
  9. Rd1 { Place the rook opposite Black's queen and prepare e4 or Bf4. [%cal Gf1d1] }
  9... Bb7
  10. Bf4 { Activate the bishop to control e5 and c7. [%cal Gd2f4,Gf4e5] }
  10... Nbd7
  11. Nc3 { Complete development with a smooth space advantage. [%cal Gb1c3] }
)
(4... c6 { The Slav-Catalan: Black reinforces d5 solidly to blunt the g2 bishop. }
  5. Nf3 { Develop naturally and prepare O-O. [%cal Gg1f3] }
  5... Nbd7
  6. O-O { Castle quickly and prepare Nbd2 or Nfd2 to push e4. [%cal Ge1g1] }
  6... Bd6
  7. Nfd2! { Clever Catalan maneuver: clear the g2 bishop's diagonal and prepare e4! [%cal Gf3d2,Ge2e4] [%csl Ge4] }
  7... O-O
  8. Nc3 { Add another piece fighting for e4. [%cal Gb1c3,Gc3e4] }
  8... b6
  9. e4! { Seize the center with a space advantage! [%cal Ge2e4,Re4d5] }
  9... dxe4
  10. Ndxe4 { Recapture with tempo on the d6 bishop. [%cal Gd2e4,Re4d6] }
  10... Nxe4
  11. Nxe4 { Maintain strong central control and the bishop pair potential. [%cal Gc3e4] }
)
(4... b6 { Queenside Fianchetto: Black tries to neutralize the h1-a8 diagonal with ...Bb7. }
  5. cxd5 { Open the c-file immediately before Black consolidates. [%cal Gc4d5] }
  5... exd5
  6. Nf3 { Develop cleanly and control e5. [%cal Gg1f3] }
  6... Bb7
  7. O-O { Castle safely before activating the queenside pieces. [%cal Ge1g1] }
  7... Be7
  8. Nc3 { Pressure d5 and prepare Bf4 and Rc1. [%cal Gb1c3] }
  8... O-O
  9. Bf4 { Claim the h2-b8 diagonal and target c7. [%cal Gc1f4,Rf4c7] }
  9... Nbd7
  10. Rc1 { Dominate the open c-file with a classic Catalan positional squeeze. [%cal Ga1c1,Rc1c7] }
  10... c5
)
5. Nf3 { Develop naturally and prepare O-O. [%cal Gg1f3] }
5... O-O
6. O-O { Complete kingside development — White is happy to gambit c4 for long-diagonal domination. [%cal Ge1g1] }
6... dxc4 { Black finally takes c4 to relieve central tension. }
(6... Nbd7 { Black keeps the center closed and avoids giving up the long diagonal. }
  7. Qc2 { Prepare Rd1 and e4 to open the center on White's terms. [%cal Gd1c2] }
  7... c6
  8. Nbd2 { Support an eventual e4 break without blocking the c-file. [%cal Gb1d2,Ge2e4] }
  8... b6
  9. e4! { Seize the center with a space advantage while Black's pieces are passive. [%cal Ge2e4,Re4d5] [%csl Ge4] }
  9... Bb7
  10. Rd1 { Centralize the rook with a dream Catalan position. [%cal Gf1d1] }
  10... Rc8
  11. b3 { Prepare Bb2 and solidify the queenside before opening lines. [%cal Gb2b3,Gc1b2] }
)
7. Qc2 { Immediately target c4 and clear d1 for the rook. [%cal Gd1c2,Rc2c4] [%csl Rc4] }
7... a6
8. Qxc4 { Reclaim the pawn cleanly before Black can play ...b5 with tempo. [%cal Gc2c4] }
8... b5
9. Qc2 { Step back along the c-file while the g2 bishop slices straight through to a8! [%cal Gc4c2,Rg2a8] [%csl Ra8] }
9... Bb7
10. Bd2 { Prepare Ba5 or Rc1 to dominate the c-file and dark squares. [%cal Gc1d2,Gd2a5] }
10... Be4
11. Qc1 { Sidestep the bishop calmly and prepare Nc3 or Ba5 with lasting pressure. [%cal Gc2c1] }
`,
    exercisesBySanPly: {
      'g3:5': {
        prompt: 'What is the signature strategic weapon of the Catalan Opening (3. g3 and 4. Bg2)?',
        choices: [
          'A direct kingside mating attack with h4-h5',
          'The g2 fianchetto bishop exerting long-term pressure down the h1-a8 diagonal against Black’s center and queenside',
          'Trading off the g2 bishop for Black’s f6 knight as early as possible',
        ],
        answerIndex: 1,
        explanation:
          'The Catalan bishop on g2 is a positional monster that pressures d5, b7, and a8, often giving White huge compensation even if Black grabs the c4 pawn.',
      },
      'Bg2:7': {
        prompt: 'Why is White happy to allow ...dxc4 in the Catalan after 4. Bg2?',
        choices: [
          'Because capturing on c4 opens the h1-a8 diagonal for White’s g2 bishop and lets White regain the pawn with superior piece activity',
          'Because White immediately wins Black’s rook on a8 on move 5',
          'Because Black cannot develop the c8 bishop after ...dxc4',
        ],
        answerIndex: 0,
        explanation:
          'When Black plays ...dxc4, the d5 blocker disappears, turning the g2 bishop into a laser beam across the entire board.',
      },
      'Nfd2:13': {
        prompt: 'Against the Slav-Catalan (4...c6), what is the point of the maneuver 7. Nfd2!?',
        choices: [
          'To trade knights on c4 immediately',
          'To uncover the g2 bishop’s diagonal and support a strong e4 central break',
          'To defend the b3 square',
        ],
        answerIndex: 1,
        explanation:
          '7. Nfd2 unblocks the g2 bishop and prepares Nc3 + e4, breaking open the center while Black’s queenside is still cramped.',
      },
    },
  },

  {
    id: 'catalog-english-white',
    title: 'English Opening',
    eco: 'A10-A39',
    color: 'w',
    category: 'Flank',
    tags: ['Positional', 'Hypermodern', 'Solid'],
    description:
      'Flexible flank opening controlling d5 from the wing, covering the Reversed Sicilian, Closed Reversed Sicilian, Symmetrical English, Anglo-Indian Mikenas-Carls, Caro-Kann, Agincourt, Dutch, and Modern setups.',
    variations: [
      'Reversed Sicilian (1...e5 2...Nf6)',
      'Reversed Closed Sicilian (1...e5 2...Nc6)',
      'Symmetrical English (1...c5)',
      'Anglo-Indian Mikenas-Carls (1...Nf6)',
      'Caro-Kann Setup (1...c6)',
      'Agincourt Defense (1...e6)',
      'Dutch Setup (1...f5)',
      'Modern / Keres Setup (1...g6)',
    ],
    pgn: `
[Event "English Opening"]
[Site "Chess Lab"]

1. c4 { The English Opening: fight for the central d5 square from the flank and keep your d-pawn flexible. [%cal Gc2c4,Gc4d5] [%csl Gd5] }
1... e5 { The Reversed Sicilian: Black grabs space in the center, giving White a Sicilian Defense with an extra tempo! }
(1... c5 { The Symmetrical English: Black mirrors White's control of d4 and d5. }
  2. Nc3 { Add another piece controlling d5. [%cal Gb1c3,Gc3d5] }
  2... Nc6
  3. g3 { Prepare the classic English fianchetto on g2. [%cal Gg2g3,Gf1g2] }
  3... g6
  4. Bg2 { Dominate the h1-a8 diagonal. [%cal Gf1g2,Rg2d5] }
  4... Bg7
  5. Nf3 { Develop naturally and prepare d4. [%cal Gg1f3] }
  5... Nf6
  6. O-O { Castle first before opening the center. [%cal Ge1g1] }
  6... O-O
  7. d4! { Break the symmetry and seize active central play. [%cal Gd2d4,Rd4c5] [%csl Gd4] }
  7... cxd4
  8. Nxd4 { Recapture actively with open lines and pressure on c6. [%cal Gf3d4,Rd4c6] }
  8... Nxd4
  9. Qxd4 { Centralize the queen safely with pressure down the d-file and long diagonal. [%cal Gd1d4] }
  9... d6
  10. Qd3 { Tuck the queen away from ...Be6/...Bf5 tempos and prepare b3 and Bb2. [%cal Gd4d3] }
)
(1... Nf6 { The Anglo-Indian Defense: Black develops flexibly. }
  2. Nc3 { Fight for d5 and e4. [%cal Gb1c3,Gc3e4] }
  2... e6
  3. e4! { The Mikenas-Carls Attack: seize e4 immediately before Black plays ...d5 comfortably. [%cal Ge2e4] [%csl Ge4,Gd5] }
  3... d5
  4. e5 { Drive the f6 knight away and claim kingside space. [%cal Ge4e5,Re5f6] }
  4... d4
  5. exf6 { Take the knight and shatter Black's kingside structure. [%cal Ge5f6] }
  5... dxc3
  6. bxc3 { Strengthen the center and open the b-file. [%cal Gb2c3] }
  6... Qxf6
  7. d4 { Build a powerful central pawn duo with easy development. [%cal Gd2d4] [%csl Gd4,Gc4] }
  7... c5
  8. Nf3 { Develop cleanly and prepare Bd3 and O-O. [%cal Gg1f3] }
  8... h6
  9. Bd3 { Aim at the kingside and clear the way for castling. [%cal Gf1d3] }
  9... Nc6
  10. O-O { Safe king with a dominant center and active bishops. [%cal Ge1g1] }
)
(1... c6 { Caro-Kann Setup: Black aims for a solid Slav-like structure. }
  2. Nf3 { Develop and control e5 and d4. [%cal Gg1f3] }
  2... d5
  3. e3 { Defend c4 calmly and keep the structure flexible. [%cal Ge2e3] }
  3... Nf6
  4. Nc3 { Increase pressure on d5. [%cal Gb1c3,Rc3d5] }
  4... e6
  5. b3 { Prepare a queenside fianchetto to fight for e5 and d4. [%cal Gb2b3,Gc1b2] }
  5... Nbd7
  6. Bb2 { Activate the bishop along the long a1-h8 diagonal. [%cal Gc1b2,Gb2e5] }
  6... Bd6
  7. Qc2 { Control e4 and prepare Be2 and O-O. [%cal Gd1c2] }
  7... O-O
  8. Be2 { Develop smoothly and stay ready to strike with d4. [%cal Gf1e2] }
  8... b6
  9. O-O { Castle safely before opening the center. [%cal Ge1g1] }
  9... Bb7
  10. d4 { Seize the center with harmonious piece coordination. [%cal Gd2d4] }
)
(1... e6 { Agincourt Defense: Black prepares ...d5 while keeping the c-pawn flexible. }
  2. Nf3 { Develop smoothly and keep Catalan/Réti options open. [%cal Gg1f3] }
  2... d5
  3. g3 { Fianchetto the light-squared bishop to pressure d5. [%cal Gg2g3,Gf1g2] }
  3... Nf6
  4. Bg2 { Claim the h1-a8 diagonal. [%cal Gf1g2,Rg2d5] }
  4... Be7
  5. O-O { Castle quickly and keep central flexibility. [%cal Ge1g1] }
  5... O-O
  6. b3 { Prepare a classic double fianchetto with Bb2. [%cal Gb2b3,Gc1b2] }
  6... c5
  7. Bb2 { Both bishops slice straight through the center from the flanks! [%cal Gc1b2,Gb2e5,Gg2d5] }
  7... Nc6
  8. e3 { Solidify the center and prepare Nc3 and Qe2. [%cal Ge2e3] }
  8... b6
  9. Nc3 { Add central control and pressure d5. [%cal Gb1c3] }
  9... Bb7
  10. Qe2 { Connect rooks and prepare d3 or Rfd1 with a rich positional edge. [%cal Gd1e2] }
)
(1... f5 { Dutch Setup: Black grabs e4 from the flank, inviting a sharp struggle. }
  2. Nf3 { Develop and control e5 immediately. [%cal Gg1f3] }
  2... Nf6
  3. g3 { Fianchetto on g2 — the classic positional antidote to the Dutch! [%cal Gg2g3,Gf1g2] }
  3... g6
  4. Bg2 { Aim straight down the long diagonal at Black's queenside. [%cal Gf1g2] }
  4... Bg7
  5. O-O { Castle rapidly before seizing the center with d4. [%cal Ge1g1] }
  5... O-O
  6. d4 { Claim central space now that Black's kingside is slightly loosened. [%cal Gd2d4] }
  6... d6
  7. Nc3 { Prepare d5 or e4 to dominate the center. [%cal Gb1c3] }
  7... Nc6
  8. d5! { Gain space with tempo against Black's c6 knight! [%cal Gd4d5,Rd5c6] }
  8... Ne5
  9. Nxe5 { Trade off Black's active knight and shatter Black's pawn chain. [%cal Gf3e5] }
  9... dxe5
  10. e4 { Fix Black's doubled e-pawns and seize a clear positional advantage. [%cal Ge2e4] }
)
(1... g6 { Modern / Keres Setup: Black fianchettoes immediately without committing central pawns. }
  2. Nc3 { Fight for d5 and e4 right away. [%cal Gb1c3] }
  2... Bg7
  3. g3 { Mirror the fianchetto to contest the long diagonal. [%cal Gg2g3,Gf1g2] }
  3... d6
  4. Bg2 { Place the bishop on its strongest diagonal. [%cal Gf1g2] }
  4... e5
  5. d3 { Keep the center flexible and prepare e4 or Rb1-b4. [%cal Gd2d3] }
  5... f5
  6. e4! { Meet Black's ...f5 with a Botvinnik-style central clamp! [%cal Ge2e4] [%csl Gd5] }
  6... Nf6
  7. Nge2 { Develop smoothly without blocking the f-pawn. [%cal Gg1e2] }
  7... O-O
  8. O-O { Castle into safety and prepare Nd5 or f4. [%cal Ge1g1] }
  8... Nc6
  9. Nd5 { Occupy the dominant central outpost! [%cal Gc3d5] [%csl Gd5] }
)
2. Nc3 { Clamp down on d5 and prepare a kingside fianchetto. [%cal Gb1c3,Gc3d5] [%csl Gd5] }
2... Nf6
(2... Nc6 { Reversed Closed Sicilian: Black keeps the center closed and plans a kingside attack. }
  3. g3 { Fianchetto the bishop to dominate the light squares. [%cal Gg2g3,Gf1g2] }
  3... g6
  4. Bg2 { Claim the h1-a8 diagonal. [%cal Gf1g2,Rg2c6] }
  4... Bg7
  5. Nf3 { Develop cleanly and control d4 and e5. [%cal Gg1f3] }
  5... d6
  6. O-O { Castle early and prepare a queenside pawn storm with Rb1 and b4! [%cal Ge1g1] }
  6... f5
  7. d3 { Guard e4 and open the c1-h6 diagonal. [%cal Gd2d3] }
  7... Nf6
  8. Rb1! { Prepare the signature English queenside expansion b4-b5! [%cal Ga1b1,Gb2b4] }
  8... O-O
  9. b4 { Launch the queenside attack to undermine Black's c6 knight. [%cal Gb2b4,Gb4b5] }
  9... h6
  10. b5 { Drive the knight back and open lines for the g2 bishop! [%cal Gb4b5,Rb5c6] }
)
3. g3 { Fianchetto the light-squared bishop to supercharge White's grip on the light squares. [%cal Gg2g3,Gf1g2] }
3... d5 { Black strikes in the center like an Open Sicilian in reverse. }
4. cxd5 { Trade a wing pawn for Black's central d-pawn! [%cal Gc4d5] }
4... Nxd5
5. Bg2 { Develop with tempo against the d5 knight and own the long diagonal. [%cal Gf1g2,Rg2d5] [%csl Rd5] }
5... Nb6
6. Nf3 { Attack e5 and prepare O-O. [%cal Gg1f3,Rf3e5] }
6... Nc6
7. O-O { Castle quickly; White has a dream Reversed Dragon setup with an extra tempo. [%cal Ge1g1] }
7... Be7
8. d3 { Keep the center rock-solid and open the c1-h6 diagonal. [%cal Gd2d3] }
8... O-O
9. Be3 { Activate the dark-squared bishop and prepare Rc1, a3, and b4. [%cal Gc1e3,Ga1c1] }
9... Be6
10. Rc1 { Seize the semi-open c-file and prepare Ne4-c5! [%cal Ga1c1,Gc3e4] }
`,
    exercisesBySanPly: {
      'c4:1': {
        prompt: 'Which central square does 1. c4 immediately fight for in the English Opening?',
        choices: [
          'The e4 square',
          'The d5 square, from the flank',
          'The f5 square',
        ],
        answerIndex: 1,
        explanation:
          '1. c4 controls d5 with a wing pawn. Combined with Nc3 and Bg2, White builds a powerful grip on the light squares and the d5 outpost.',
      },
      'Bg2:9': {
        prompt: 'After 1. c4 e5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5 5. Bg2, why is 5. Bg2 so effective?',
        choices: [
          'It develops with tempo against the d5 knight while claiming the h1-a8 long diagonal',
          'It immediately wins the e5 pawn',
          'It forces Black to play ...f6',
        ],
        answerIndex: 0,
        explanation:
          '5. Bg2 attacks the d5 knight while activating the bishop on the long diagonal, giving White a Reversed Sicilian Dragon with a full extra tempo.',
      },
      'e4:5': {
        prompt: 'In the Anglo-Indian (1. c4 Nf6 2. Nc3 e6), what is the aggressive idea behind 3. e4!?',
        choices: [
          'To immediately seize central space and meet 3...d5 with 4. e5, gaining space and damaging Black’s structure',
          'To sacrifice the e4 pawn for no compensation',
          'To prepare Ke2 on move 4',
        ],
        answerIndex: 0,
        explanation:
          'The Mikenas-Carls Attack (3. e4!) grabs the center immediately; after 3...d5 4. e5 d4 5. exf6 dxc3 6. bxc3, White gets a powerful central pawn mass.',
      },
    },
  },

  {
    id: 'catalog-reti-white',
    title: 'Réti Opening',
    eco: 'A04-A09',
    color: 'w',
    category: 'Flank',
    tags: ['Hypermodern', 'Positional', 'Solid'],
    description:
      "Hypermodern 1.Nf3 opening that attacks the center from the flanks with double fianchettoes, covering the Réti Declined, Advance (2...d4), Accepted (2...dxc4), Slav Setup, King's Indian Reversed, Symmetrical 1...c5, and Dutch 1...f5.",
    variations: [
      'Réti Declined (2...e6)',
      'Réti Advance Variation (2...d4)',
      'Réti Gambit Accepted (2...dxc4)',
      'Slav Setup (2...c6)',
      "King's Indian Reversed (1...Nf6)",
      'Symmetrical Réti (1...c5)',
      'Lisitsyn Gambit vs Dutch (1...f5)',
    ],
    pgn: `
[Event "Réti Opening"]
[Site "Chess Lab"]

1. Nf3 { Hypermodern development: control e5 and d4 without committing any central pawns yet. [%cal Gg1f3,Gf3d4,Gf3e5] [%csl Gd4,Ge5] }
1... d5
(1... Nf6 { Black mirrors White's flexible knight development. }
  2. g3 { Fianchetto the bishop and keep a King's Indian Attack / Réti hybrid. [%cal Gg2g3,Gf1g2] }
  2... g6
  3. Bg2 { Claim the h1-a8 long diagonal. [%cal Gf1g2] }
  3... Bg7
  4. O-O { Castle early before committing central pawns. [%cal Ge1g1] }
  4... O-O
  5. d3 { Support an eventual e4 advance. [%cal Gd2d3,Ge2e4] }
  5... d6
  6. e4 { Stake a claim in the center with a King's Indian Reversed setup! [%cal Ge2e4] }
  6... e5
  7. Nc3 { Develop actively and control d5. [%cal Gb1c3,Gc3d5] }
  7... Nc6
  8. h3 { Prevent ...Bg4 and prepare Be3 and Qd2. [%cal Gh2h3] }
  8... h6
  9. Be3 { Centralize the bishop and connect the rooks. [%cal Gc1e3] }
  9... Be6
  10. Qd2 { Target h6 and prepare d4 or Rae1 with flexible play. [%cal Gd1d2,Rd2h6] }
)
(1... c5 { Symmetrical Réti: Black fights for d4 right away. }
  2. c4 { Grab space on the queenside and challenge d5. [%cal Gc2c4] }
  2... Nc6
  3. d4! { Strike the center immediately to enter a favorable Reversed Sicilian/Maroczy structure! [%cal Gd2d4,Rd4c5] }
  3... cxd4
  4. Nxd4 { Centralize the knight with an active lead in development. [%cal Gf3d4] }
  4... Nf6
  5. Nc3 { Control e4 and d5. [%cal Gb1c3] }
  5... e6
  6. g3 { Fianchetto to put heavy pressure on Black's queenside. [%cal Gg2g3,Gf1g2] }
  6... Qb6
  7. Nb3 { Step aside calmly and prepare Bg2 and O-O. [%cal Gd4b3] }
  7... Ne5
  8. e4 { Seize the center and defend c4 while eyeing f4. [%cal Ge2e4] }
  8... Bb4
  9. Qe2 { Defend c4 and prepare f4 with a strong initiative. [%cal Gd1e2] }
  9... d6
  10. f4 { Drive the e5 knight away and claim kingside space! [%cal Gf2f4,Rf4e5] }
)
(1... f5 { Dutch Defense vs 1.Nf3: Black weakens the e8-h5 diagonal. }
  2. d3 { Prepare the sharp Lisitsyn-style e4 gambit! [%cal Gd2d3,Ge2e4] }
  2... Nf6
  3. e4! { Gambit a pawn to blow open lines against Black's weakened kingside! [%cal Ge2e4,Re4f5] }
  3... fxe4
  4. dxe4 { Open the d-file and invite ...Nxe4. [%cal Gd3e4] }
  4... Nxe4
  5. Bd3 { Develop with tempo against the e4 knight! [%cal Gf1d3,Rd3e4] }
  5... Nf6
  6. Ng5! { Threaten Nxh7 and Bg6+ against Black's fragile kingside! [%cal Gf3g5,Rg5h7] [%csl Rh7,Rg6] }
  6... g6
  7. h4 { Launch a direct assault on Black's g6 hook! [%cal Gh2h4,Gh4h5] }
  7... d5
  8. h5 { Rip open the kingside while Black is completely uncoordinated! [%cal Gh4h5,Rh5g6] }
  8... Bg4
  9. f3 { Kick the bishop and keep a raging kingside attack. [%cal Gf2f3,Rf3g4] }
)
2. c4! { The Réti Gambit: immediately challenge Black's d5 pawn from the flank! [%cal Gc2c4,Rc4d5] [%csl Rd5] }
2... e6 { Black defends d5 solidly and avoids giving up central control. }
(2... d4 { The Advance Variation: Black grabs space, inviting White to undermine d4. }
  3. b4! { Expand on the queenside immediately and prepare Bb2 to attack d4! [%cal Gb2b4,Gc1b2] [%csl Gd4] }
  3... f6
  4. e3 { Strike the d4 wedge right away while Black's king is still uncastled. [%cal Ge2e3,Re3d4] [%csl Rd4] }
  4... e5
  5. c5 { Clamp down on the queenside and open the c4 square for your bishop. [%cal Gc4c5,Gf1c4] }
  5... a5
  6. Qa4+ { Disrupt Black's queenside and defend b4 with check. [%cal Gd1a4,Ra4e8] }
  6... Bd7
  7. b5 { Lock in a powerful queenside majority and cramp Black's pieces. [%cal Gb4b5] }
  7... Bxc5
  8. Qc4 { Attack the c5 bishop while keeping strong central pressure. [%cal Ga4c4,Rc4c5] }
  8... Qe7
  9. exd4 { Open the e-file toward Black's king! [%cal Ge3d4] }
  9... exd4+
  10. Kd1 { Sidestep the check safely; White will soon bring the rook to e1 with huge compensation. [%cal Ge1d1,Gh1e1] }
)
(2... dxc4 { The Réti Accepted: Black takes the pawn, surrendering the central d5 square. }
  3. e3 { Prepare Bxc4 cleanly while keeping the f3 knight active. [%cal Ge2e3,Gf1c4] }
  3... Nf6
  4. Bxc4 { Recover the pawn with easy development and pressure on f7. [%cal Gf1c4,Rc4f7] }
  4... e6
  5. O-O { Castle rapidly; White's pieces flow out naturally. [%cal Ge1g1] }
  5... c5
  6. Qe2 { Prepare Rd1 and d4 to seize the center. [%cal Gd1e2,Gd2d4] }
  6... Nc6
  7. Rd1 { Ready to push d4 with a smooth positional advantage. [%cal Gf1d1,Gd2d4] }
  7... a6
  8. d4 { Seize the center with open lines for both bishops! [%cal Gd2d4] }
  8... b5
  9. Bb3 { Retreat to a safe, active diagonal eyeing f7. [%cal Gc4b3] }
  9... c4
  10. Bc2 { Preserve the bishop and prepare e4 to break Black's queenside expansion. [%cal Gb3c2,Ge3e4] }
)
(2... c6 { The Slav Setup: Black builds a sturdy triangle on c6-d5. }
  3. b3 { Fianchetto on the queenside first to control e5 and d4. [%cal Gb2b3,Gc1b2] }
  3... Nf6
  4. g3 { Prepare the classic Réti double fianchetto! [%cal Gg2g3,Gf1g2] }
  4... Bf5
  5. Bg2 { Claim the h1-a8 diagonal. [%cal Gf1g2] }
  5... e6
  6. Bb2 { Both bishops slice straight through the center from the flanks! [%cal Gc1b2,Gb2e5,Gg2d5] [%csl Gd5,Ge5] }
  6... Nbd7
  7. O-O { Safe king and harmonious hypermodern control. [%cal Ge1g1] }
  7... h6
  8. d3 { Keep the center flexible and prepare Nbd2 and e4. [%cal Gd2d3] }
  8... Be7
  9. Nbd2 { Support an eventual e4 break. [%cal Gb1d2,Ge2e4] }
  9... O-O
  10. Qc2 { Connect rooks and prepare e4 with a classic Réti squeeze. [%cal Gd1c2,Ge2e4] }
)
3. g3 { Prepare Bg2 to pressure d5 along the long diagonal. [%cal Gg2g3,Gf1g2] }
3... Nf6
4. Bg2 { Put the light-squared bishop on its best diagonal. [%cal Gf1g2,Rg2d5] }
4... Be7
5. O-O { Castle early and keep complete flexibility in the center. [%cal Ge1g1] }
5... O-O
6. b3 { Prepare the double fianchetto with Bb2! [%cal Gb2b3,Gc1b2] }
6... c5
7. Bb2 { Now both fianchetto bishops dominate the center from afar. [%cal Gc1b2,Gb2e5,Gg2d5] [%csl Gd5,Ge5] }
7... Nc6
8. e3 { Prepare Nc3, Qe2, and cxd5 with a classic Réti squeeze. [%cal Ge2e3] }
8... b6
9. Nc3 { Increase central pressure on d5. [%cal Gb1c3,Rc3d5] }
9... Bb7
10. cxd5 { Open the c-file and activate the g2 bishop! [%cal Gc4d5] }
10... Nxd5
11. Nxd5 { Simplify into a pleasant endgame-leaning pressure on Black's hanging pawns. [%cal Gc3d5] }
`,
    exercisesBySanPly: {
      'c4:3': {
        prompt: 'What is the hypermodern idea behind 1. Nf3 d5 2. c4 in the Réti Opening?',
        choices: [
          'To attack Black’s central d5 pawn from the flank and control the center with fianchettoed bishops',
          'To immediately push e4 and d4 on moves 3 and 4',
          'To trade queens on the d-file',
        ],
        answerIndex: 0,
        explanation:
          'The Réti uses flank pawns (c4) and fianchettoed bishops (Bg2, Bb2) to undermine and control the center without exposing central pawns early.',
      },
      'b4:5': {
        prompt: 'When Black pushes 2...d4 in the Réti, why does White respond with 3. b4!?',
        choices: [
          'To prevent Black from castling kingside',
          'To grab queenside space, prepare Bb2, and undermine Black’s d4 pawn with e3',
          'To trap Black’s queen on d8',
        ],
        answerIndex: 1,
        explanation:
          '3. b4 gains queenside space and clears b2 for the bishop so White can immediately attack Black’s overextended d4 pawn with e3 and Bb2.',
      },
      'e4:5': {
        prompt: 'Against 1. Nf3 f5 2. d3 Nf6, why is 3. e4! such a dangerous weapon?',
        choices: [
          'It gambits a pawn to open lines against Black’s weakened e8-h5 diagonal and kingside',
          'It forces an immediate queen trade',
          'It traps Black’s a8 rook',
        ],
        answerIndex: 0,
        explanation:
          'After 3. e4! fxe4 4. dxe4 Nxe4 5. Bd3 Nf6 6. Ng5!, White gets a fierce kingside attack exploiting Black’s early ...f5.',
      },
    },
  },

  {
    id: 'catalog-trompowsky-white',
    title: 'Trompowsky Attack',
    eco: 'A45',
    color: 'w',
    category: '1.d4',
    tags: ['Aggressive', 'Tactical', 'Positional'],
    description:
      'Offbeat, dangerous 1.d4 Nf6 2.Bg5 surprise weapon that sidesteps main-line Indian theory, covering 2...Ne4 (3...d5 and 3...c5), 2...e6, 2...c5, 2...d5, 2...g6, and 2...b6.',
    variations: [
      '2...Ne4 3...d5 Classical Main Line',
      '2...Ne4 3...c5 Sharp Counterplay',
      '2...e6 Solid Response',
      '2...c5 Counterattack',
      '2...d5 Classical Center',
      '2...g6 Fianchetto',
      '2...b6 Queenside Fianchetto',
    ],
    pgn: `
[Event "Trompowsky Attack"]
[Site "Chess Lab"]

1. d4 { Claim the center cleanly. [%cal Gd2d4] }
1... Nf6
2. Bg5! { The Trompowsky Attack: threaten to double Black's f-pawns with Bxf6 and sidestep all King's Indian and Nimzo-Indian theory! [%cal Gc1g5,Rg5f6] [%csl Rf6] }
2... Ne4 { Black's sharpest reply: dodge Bxf6 and attack the g5 bishop with tempo. }
(2... e6 { Black defends f6 with the queen, allowing White to seize the center. }
  3. e4! { Grab the full d4-e4 center immediately! [%cal Ge2e4] [%csl Gd4,Ge4] }
  3... h6
  4. Bxf6 { Trade off the defender and keep a powerful central presence. [%cal Gg5f6] }
  4... Qxf6
  5. Nc3 { Develop cleanly and prepare Qd2 and O-O-O for a kingside storm. [%cal Gb1c3] }
  5... d6
  6. Qd2 { Clear the way for queenside castling and connect rooks. [%cal Gd1d2,Ge1c1] }
  6... g5
  7. O-O-O { Castle opposite sides and launch a fast central and kingside attack! [%cal Ge1c1] }
  7... Nc6
  8. Bb5 { Pin the c6 knight and increase central pressure. [%cal Gf1b5,Rb5c6] }
  8... Bd7
  9. Nge2 { Keep the f-pawn free to push f4 later. [%cal Gg1e2,Gf2f4] }
  9... O-O-O
  10. Kb1 { Tuck the king into safety before attacking! [%cal Gc1b1] }
)
(2... c5 { Black counterattacks the center and prepares ...Qb6. }
  3. d5! { Gain central space immediately instead of trading. [%cal Gd4d5] [%csl Gd5] }
  3... Qb6
  4. Nc3! { Gambit the poisoned b2 pawn for a crushing lead in development! [%cal Gb1c3] [%csl Rb2] }
  4... Qxb2
  5. Bd2 { Protect c3 and prepare Rb1 to trap or chase Black's queen! [%cal Gg5d2,Ga1b1] }
  5... Qb6
  6. e4 { Seize the entire center while Black wasted three tempi with the queen. [%cal Ge2e4] [%csl Gd5,Ge4] }
  6... d6
  7. f4 { Build an overwhelming central phalanx with rapid development. [%cal Gf2f4] [%csl Gd5,Ge4,Gf4] }
  7... g6
  8. Nf3 { Develop cleanly and prepare Rb1 and Bb5+. [%cal Gg1f3] }
  8... Bg7
  9. Rb1 { Seize the open b-file with tempo against Black's queen! [%cal Ga1b1,Rb1b6] }
  9... Qd8
  10. Bb5+ { Develop with check and keep Black completely cramped! [%cal Gf1b5,Rb5e8] }
)
(2... d5 { Black stakes a classical claim in the center, allowing doubled pawns. }
  3. Bxf6! { Inflict doubled f-pawns right away for a lasting structural edge. [%cal Gg5f6] [%csl Rf6] }
  3... exf6
  4. e3 { Solidify d4 and prepare c4 and Bd3. [%cal Ge2e3] }
  4... Bd6
  5. c4 { Challenge d5 immediately while Black's structure is compromised. [%cal Gc2c4,Rc4d5] }
  5... dxc4
  6. Bxc4 { Develop with tempo and enjoy a cleaner pawn structure. [%cal Gf1c4] }
  6... O-O
  7. Nc3 { Smooth development with long-term endgame superiority. [%cal Gb1c3] }
  7... c6
  8. Nge2 { Route the knight toward g3 or f4 without blocking f3/e4 plans. [%cal Gg1e2] }
  8... Nd7
  9. O-O { Castle safely with a superior pawn structure. [%cal Ge1g1] }
  9... f5
  10. Qc2 { Target f5 and prepare Rad1 and e4. [%cal Gd1c2,Rc2f5] }
)
(2... g6 { Fianchetto Response: Black invites doubled f-pawns to keep the bishop pair. }
  3. Bxf6! { Damage Black's kingside structure immediately. [%cal Gg5f6] }
  3... exf6
  4. e3 { Keep d4 rock-solid and prepare g3-Bg2. [%cal Ge2e3] }
  4... Bg7
  5. g3 { Fianchetto to neutralize Black's g7 bishop on the long diagonal. [%cal Gg2g3,Gf1g2] }
  5... O-O
  6. Bg2 { Claim the h1-a8 diagonal. [%cal Gf1g2] }
  6... d6
  7. Ne2 { Keep the long diagonal open and prepare c4 and Nbc3. [%cal Gg1e2] }
  7... f5
  8. O-O { Castle into safety with a rock-solid structure. [%cal Ge1g1] }
  8... Nd7
  9. c4 { Grab queenside space and fight for d5. [%cal Gc2c4] }
  9... Nf6
  10. Nbc3 { Complete development with strong central control. [%cal Gb1c3] }
)
(2... b6 { Queenside Fianchetto: Black prepares ...Bb7 to contest the long diagonal. }
  3. Nd2 { Prepare e4 immediately to seize the center! [%cal Gb1d2,Ge2e4] }
  3... Bb7
  4. Ngf3 { Support e4 and develop harmoniously. [%cal Gg1f3,Gf3e4] }
  4... e6
  5. e4 { Build a dream d4-e4 center! [%cal Ge2e4] [%csl Gd4,Ge4] }
  5... h6
  6. Bxf6 { Trade off the knight before Black can stabilize. [%cal Gg5f6] }
  6... Qxf6
  7. Bd3 { Defend e4 and aim at the kingside. [%cal Gf1d3] }
  7... d6
  8. Qe2 { Prepare O-O-O and launch a kingside storm! [%cal Gd1e2,Ge1c1] }
  8... Nd7
  9. O-O-O { Castle queenside with a big lead in central space. [%cal Ge1c1] }
  9... g5
  10. h3 { Prevent ...g4 and prepare Kb1 and Rhe1. [%cal Gh2h3] }
)
3. Bf4 { Retreat to the active h2-b8 diagonal, eyeing c7 and keeping the bishop alive. [%cal Gg5f4,Rf4c7] [%csl Rc7] }
3... d5
(3... c5 { Sharp 3...c5: Black immediately strikes White's center and eyes ...Qb6. }
  4. f3! { Kick the e4 knight away immediately before Black gets active! [%cal Gf2f3,Rf3e4] }
  4... Qa5+
  5. c3 { Block the check solidly and keep the e4 knight under fire. [%cal Gc2c3] }
  5... Nf6
  6. d5 { Grab central space and cramp Black's queenside! [%cal Gd4d5] [%csl Gd5] }
  6... Qb6
  7. Bc1 { Clever retreat defending b2 cleanly before pushing e4! [%cal Gf4c1,Ge2e4] }
  7... e6
  8. e4 { Build a huge central phalanx. [%cal Ge2e4] [%csl Gd5,Ge4] }
  8... exd5
  9. exd5 { Keep the powerful d5 wedge cramping Black's pieces. [%cal Ge4d5] }
  9... d6
  10. Na3 { Route the knight to c4 to attack Black's queen and d6 pawn! [%cal Gb1a3,Ga3c4] }
)
4. e3 { Build a sturdy central chain and prepare Bd3 to kick the e4 knight. [%cal Ge2e3,Gf1d3] }
4... c5
5. Bd3 { Challenge Black's centralized e4 knight right away. [%cal Gf1d3,Rd3e4] [%csl Re4] }
5... Nf6
6. c3 { Reinforce d4 into a rock-solid pawn pyramid. [%cal Gc2c3] [%csl Gc3,Gd4,Ge3] }
6... Nc6
7. Nd2 { Develop harmoniously, controlling e4 and preparing Ngf3 and O-O. [%cal Gb1d2,Gd2e4] }
7... e6
8. Ngf3 { Control e5 and complete kingside development. [%cal Gg1f3,Gf3e5] }
8... Bd6
9. Bg3 { Step back calmly — ...Bxg3 hxg3 opens the h-file for White! [%cal Gf4g3,Gh2g3] }
9... O-O
10. Ne5 { Plant the knight on the dominant e5 outpost with a classic attacking setup! [%cal Gf3e5] [%csl Ge5] }
`,
    exercisesBySanPly: {
      'Bg5:3': {
        prompt: 'What is the main strategic point of 2. Bg5 in the Trompowsky Attack?',
        choices: [
          'To sidestep main-line Indian defenses while threatening to damage Black’s kingside pawns with Bxf6',
          'To win the e7 pawn immediately',
          'To prepare queenside castling on move 4 no matter what Black plays',
        ],
        answerIndex: 0,
        explanation:
          '2. Bg5 immediately poses an awkward question to Black’s f6 knight: either move it again (...Ne4), allow a big White center (2...e6 3.e4), or accept doubled pawns (2...d5 3.Bxf6).',
      },
      'e4:5': {
        prompt: 'Why is 3. e4! White’s strongest response to 2...e6 in the Trompowsky?',
        choices: [
          'Because 2...e6 leaves White uncontested in the center, letting White claim both d4 and e4 immediately',
          'Because it immediately traps Black’s queen',
          'Because it forces 3...Nxe4',
        ],
        answerIndex: 0,
        explanation:
          'Since 2...e6 does not contest e4, White seizes the full center with 3. e4! and enjoys an easy, aggressive setup with Nc3, Qd2, and O-O-O.',
      },
      'Nc3:7': {
        prompt: 'After 2...c5 3. d5! Qb6, why does White play 4. Nc3! allowing 4...Qxb2?',
        choices: [
          'Because White gets a crushing lead in development and central domination after 5. Bd2 Qb6 6. e4',
          'Because 4...Qxb2 is illegal',
          'Because White immediately mates on c7',
        ],
        answerIndex: 0,
        explanation:
          'The b2 pawn is poisoned: Black wastes multiple queen moves while White seizes the entire center with Bd2, e4, f4, Nf3, and Rb1.',
      },
    },
  },

  {
    id: 'catalog-jobava-london-white',
    title: 'Jobava London System',
    eco: 'D01',
    color: 'w',
    category: '1.d4',
    tags: ['Aggressive', 'System', 'Tactical'],
    description:
      'Dynamic modern twist on the London combining Nc3 and Bf4 to threaten Nb5 forks and rapid kingside attacks, covering 3...e6, 3...c5, 3...Bf5, 3...a6, 3...g6, 3...c6, and the 1...Nf6 move order.',
    variations: [
      'Main Line 3...e6 (4.Nb5 Fork)',
      'Counterattack 3...c5',
      'Symmetrical 3...Bf5',
      'Anti-Nb5 3...a6',
      'Fianchetto 3...g6 (h4-h5 Attack)',
      'Solid 3...c6',
      'Indian Move Order (1...Nf6 2.Nc3 d5 3.Bf4)',
    ],
    pgn: `
[Event "Jobava London System"]
[Site "Chess Lab"]

1. d4 { Stake a claim in the center and open the c1-h6 diagonal. [%cal Gd2d4] }
1... d5
(1... Nf6 { Indian Move Order: Black starts with ...Nf6, often transposing to 1...d5. }
  2. Nc3 { Control e4 immediately and prepare Bf4. [%cal Gb1c3,Gc3e4] }
  2... d5
  3. Bf4 { Reach the signature Jobava London formation! [%cal Gc1f4] }
  3... Bg4 { Black develops the bishop actively outside the pawn chain. }
  4. f3! { Kick the bishop immediately and prepare a massive e4 or g4 expansion! [%cal Gf2f3,Rf3g4] }
  4... Bf5
  5. g4 { Seize kingside space with tempo against Black's bishop! [%cal Gg2g4,Rg4f5] }
  5... Bg6
  6. h4 { Threaten h5 to trap or harass Black's g6 bishop! [%cal Gh2h4,Gh4h5] }
  6... h5
  7. g5 { Drive Black's f6 knight back to its starting square! [%cal Gg4g5,Rg5f6] }
  7... Ng8
  8. e4 { Build a huge central pawn duo while Black is completely passive. [%cal Ge2e4] [%csl Gd4,Ge4] }
  8... e6
  9. Qd2 { Connect rooks and prepare O-O-O for an all-out attack. [%cal Gd1d2,Ge1c1] }
  9... Nc6
  10. O-O-O { Castle queenside with overwhelming central and kingside space. [%cal Ge1c1] }
)
2. Nc3 { The Jobava London signature: develop the knight actively to control e4 and threaten Nb5! [%cal Gb1c3,Gc3b5] }
2... Nf6
3. Bf4! { Develop the dark-squared bishop to target c7 in tandem with Nb5! [%cal Gc1f4,Rf4c7] [%csl Rc7] }
3... e6 { Black fortifies d5, allowing White's signature Nb5 raid. }
(3... c5 { Black immediately challenges White's d4 pawn. }
  4. e3 { Defend d4 solidly and open the diagonal for the f1 bishop. [%cal Ge2e3] }
  4... cxd4
  5. exd4 { Recapture toward the center and open the e-file. [%cal Ge3d4] }
  5... a6
  6. Nf3 { Develop naturally and prepare Ne5! [%cal Gg1f3,Gf3e5] }
  6... Nc6
  7. Ne5 { Plant the knight on the dominant e5 outpost! [%cal Gf3e5] [%csl Ge5] }
  7... e6
  8. Nxc6 { Damage Black's queenside structure before Black consolidates. [%cal Ge5c6] }
  8... bxc6
  9. Bd3 { Aim at h7 and prepare O-O or Qf3. [%cal Gf1d3] }
  9... Bd6
  10. Qf3 { Defend f4 actively and eye a kingside attack! [%cal Gd1f3] }
)
(3... Bf5 { Symmetrical ...Bf5: Black copies the bishop move, inviting a fierce kingside storm. }
  4. f3! { Prepare e4 and g4 to drive Black's bishop back! [%cal Gf2f3,Gg2g4] }
  4... e6
  5. g4 { Gain kingside space with tempo! [%cal Gg2g4,Rg4f5] }
  5... Bg6
  6. h4 { Threaten h5 to win space and harass the g6 bishop. [%cal Gh2h4,Gh4h5] }
  6... h6
  7. e3 { Solidify d4 and prepare Bd3 to trade off Black's good bishop. [%cal Ge2e3,Gf1d3] }
  7... Bd6
  8. Nh3 { Keep the f-pawn and queen diagonal open while defending f4. [%cal Gg1h3] }
  8... a6
  9. Bd3 { Challenge Black's dark-squared bishop on d6. [%cal Gf1d3,Rd3g6] }
  9... Bxd3
  10. Qxd3 { Recapture actively with O-O-O and a kingside attack ready to roll. [%cal Gd1d3] }
)
(3... a6 { Anti-Nb5: Black spends a tempo to prevent 4.Nb5. }
  4. e3 { Open the f1-a6 diagonal and prepare a kingside pawn storm! [%cal Ge2e3] }
  4... e6
  5. g4! { Punish Black's slow ...a6 with immediate kingside aggression! [%cal Gg2g4,Gg4g5] }
  5... c5
  6. g5 { Kick the f6 knight and seize space. [%cal Gg4g5,Rg5f6] }
  6... Nfd7
  7. Nf3 { Develop cleanly and guard d4. [%cal Gg1f3] }
  7... Nc6
  8. h4 { Continue the kingside avalanche! [%cal Gh2h4,Gh4h5] }
  8... Be7
  9. Qd2 { Prepare O-O-O and h5-h6. [%cal Gd1d2,Ge1c1] }
  9... b5
  10. h5 { Open lines on the kingside before Black's counterplay arrives! [%cal Gh4h5] }
)
(3... g6 { Fianchetto Setup: Black prepares ...Bg7, walking straight into White's h4-h5 attack! }
  4. e3 { Solidify d4 and open the f1-a6 diagonal. [%cal Ge2e3] }
  4... Bg7
  5. h4! { Immediately launch the Jobava h-pawn battering ram! [%cal Gh2h4,Gh4h5] [%csl Gh5] }
  5... O-O
  6. h5! { Sacrifice a pawn to rip open the h-file straight to Black's king! [%cal Gh4h5,Rh5g6] }
  6... Nxh5
  7. Rxh5! { Exchange sacrifice to shatter Black's kingside shelter! [%cal Gh1h5] [%csl Rh5] }
  7... gxh5
  8. Qxh5 { Bring the queen into the attack with deadly threats on h7 and d5! [%cal Gd1h5,Rh5h7] }
  8... c6
  9. Bd3 { Threaten Qxh7#! [%cal Gf1d3,Rd3h7] [%csl Rh7] }
  9... f5
  10. Nf3 { Bring more attackers into the fray with O-O-O and Rh1 to follow! [%cal Gg1f3] }
)
(3... c6 { Solid ...c6: Black defends b5 and d5 cleanly. }
  4. e3 { Keep the center rock-solid and prepare f3 + g4. [%cal Ge2e3] }
  4... Bf5
  5. f3 { Prepare g4 and h4 to launch a kingside offensive! [%cal Gf2f3,Gg2g4] }
  5... e6
  6. g4 { Push the bishop back with tempo! [%cal Gg2g4,Rg4f5] }
  6... Bg6
  7. h4 { Keep expanding on the kingside. [%cal Gh2h4,Gh4h5] }
  7... h5
  8. g5 { Claim massive kingside space and drive the f6 knight away. [%cal Gg4g5,Rg5f6] }
  8... Nfd7
  9. Bd3 { Trade off Black's active g6 bishop. [%cal Gf1d3,Rd3g6] }
  9... Bxd3
  10. Qxd3 { Ready for e4, Nge2, and O-O-O with a clear space advantage. [%cal Gd1d3] }
)
4. Nb5! { Immediately threaten Nxc7+ forking Black's king and rook! [%cal Gc3b5,Rb5c7,Rf4c7] [%csl Rc7] }
4... Na6
5. e3 { Defend d4 and open the diagonal for the f1 bishop. [%cal Ge2e3] }
5... Be7
6. Nf3 { Develop smoothly while Black's a6 knight sits awkwardly on the rim. [%cal Gg1f3] }
6... O-O
7. Bd3 { Aim at h7 and prepare O-O or Ne5. [%cal Gf1d3,Rd3h7] }
7... c6
8. Nc3 { Retreat calmly now that Black's a6 knight is misplaced and c6 blocks the c-pawn. [%cal Gb5c3] }
8... Nb4
9. O-O { Castle into safety; trading on d3 only strengthens White's center. [%cal Ge1g1] }
9... Nxd3
10. cxd3 { Open the c-file and reinforce the e4 square for a strong central break! [%cal Gc2d3,Ge3e4] }
`,
    exercisesBySanPly: {
      'Nb5:7': {
        prompt: 'In the Jobava London (1.d4 d5 2.Nc3 Nf6 3.Bf4 e6), what does 4. Nb5! immediately threaten?',
        choices: [
          'Nxc7+, forking Black’s king and a8 rook',
          'Nxa7 winning the a7 pawn for free',
          'Nd6+ winning Black’s queen',
        ],
        answerIndex: 0,
        explanation:
          'Together with the f4 bishop, 4. Nb5! targets c7, forcing Black into awkward defenses like 4...Na6 or 4...Bd6.',
      },
      'h4:9': {
        prompt: 'Against 3...g6 4.e3 Bg7 in the Jobava London, why does White play 5. h4!?',
        choices: [
          'To prepare Rh3-a3',
          'To launch a direct h4-h5 kingside attack that pries open the h-file against Black’s fianchetto',
          'To stop Black from playing ...c5',
        ],
        answerIndex: 1,
        explanation:
          'Black’s g6 pawn gives White an instant hook: h4-h5 rips open the h-file (often even with Rxh5! and Qxh5) for a fierce attack.',
      },
      'f3:7': {
        prompt: 'When Black plays 3...Bf5 in the Jobava London, what is the point of 4. f3!?',
        choices: [
          'To prepare g4 and h4, gaining kingside space with tempo against Black’s f5 bishop',
          'To prepare Kf2 immediately',
          'To block the f4 bishop',
        ],
        answerIndex: 0,
        explanation:
          '4. f3 supports both g4 (kicking the f5 bishop) and a future e4 central break, seizing massive kingside space.',
      },
    },
  },

  {
    id: 'catalog-colle-white',
    title: 'Colle System',
    eco: 'D04-D05',
    color: 'w',
    category: '1.d4',
    tags: ['Solid', 'System', 'Positional'],
    description:
      'Classic, easy-to-learn 1.d4 system aiming for a powerful e4 central break or Colle-Zukertort kingside attack, covering Classical 3...e6, Colle-Zukertort vs ...b6, early ...Bf5, early ...Bg4, Slav-style ...c6, Fianchetto ...g6, and 3...c5.',
    variations: [
      'Classical Colle (3...e6 4.Bd3 c5)',
      'Colle-Zukertort vs ...b6 (4...b6)',
      'Early ...Bf5 (3...Bf5)',
      'Early ...Bg4 (3...Bg4)',
      'Slav-Style ...c6 (3...c6)',
      'Fianchetto ...g6 (3...g6)',
      'Early ...c5 Counterattack (3...c5)',
    ],
    pgn: `
[Event "Colle System"]
[Site "Chess Lab"]

1. d4 { Claim central space cleanly. [%cal Gd2d4] }
1... d5
2. Nf3 { Develop the kingside knight and control e5. [%cal Gg1f3,Gf3e5] }
2... Nf6
3. e3 { The Colle System: solidify d4 and open the f1-a6 diagonal for Bd3! [%cal Ge2e3,Gf1d3] }
3... e6 { Classical response: Black develops solidly and prepares ...c5 or ...b6. }
(3... Bf5 { Early ...Bf5: Black develops outside the pawn chain, leaving b7 undefended. }
  4. c4! { Switch to Queen's Gambit style to punish Black's early bishop excursion! [%cal Gc2c4,Rc4d5] }
  4... e6
  5. Nc3 { Pile pressure onto d5 and control e4. [%cal Gb1c3] }
  5... c6
  6. Bd3 { Challenge Black's active f5 bishop immediately. [%cal Gf1d3,Rd3f5] }
  6... Bxd3
  7. Qxd3 { Recapture actively and prepare e4! [%cal Gd1d3,Ge3e4] }
  7... Nbd7
  8. O-O { Castle safely before striking in the center. [%cal Ge1g1] }
  8... Bb4
  9. Bd2 { Break the pin and connect the rooks. [%cal Gc1d2] }
  9... O-O
  10. Rfe1 { Prepare the thematic e4 central push with a smooth edge. [%cal Gf1e1,Ge3e4] }
)
(3... Bg4 { Early ...Bg4: Black pins the f3 knight before playing ...e6. }
  4. c4! { Attack the center immediately while Black's queenside is undefended! [%cal Gc2c4] }
  4... e6
  5. Qb3! { Target b7 right away, forcing an awkward concession from Black! [%cal Gd1b3,Rb3b7] [%csl Rb7] }
  5... Qc8
  6. Ne5 { Break the pin with tempo against Black's g4 bishop! [%cal Gf3e5,Re5g4] }
  6... Bf5
  7. Nc3 { Develop actively and increase pressure on d5. [%cal Gb1c3] }
  7... c6
  8. Bd2 { Connect rooks and prepare Rc1. [%cal Gc1d2] }
  8... Nbd7
  9. Rc1 { Line up the rook opposite Black's queen on c8! [%cal Ga1c1,Rc1c8] }
  9... Bd6
  10. cxd5 { Open lines in the center while Black's queen is stuck on c8! [%cal Gc4d5] }
)
(3... c6 { Slav-Style ...c6: Black builds a sturdy c6-d5 barrier. }
  4. Bd3 { Point the bishop at h7 and prepare O-O and e4. [%cal Gf1d3,Rd3h7] }
  4... Bg4
  5. h3 { Put the question to Black's bishop immediately. [%cal Gh2h3,Rh3g4] }
  5... Bh5
  6. c4 { Grab queenside space and fight for the center. [%cal Gc2c4] }
  6... e6
  7. Nc3 { Develop actively and prepare e4. [%cal Gb1c3] }
  7... Nbd7
  8. O-O { Castle safely before opening the center. [%cal Ge1g1] }
  8... Bd6
  9. e4! { Break in the center to unleash White's bishops! [%cal Ge3e4,Re4d5] [%csl Ge4] }
  9... dxe4
  10. Nxe4 { Recapture actively with tempo on the d6 bishop. [%cal Gc3e4,Re4d6] }
  10... Nxe4
  11. Bxe4 { Enjoy a clean space advantage and active bishop pair. [%cal Gd3e4] }
)
(3... g6 { Fianchetto ...g6: Black prepares ...Bg7 to fight for d4. }
  4. Be2 { Develop solidly and prepare O-O and c4. [%cal Gf1e2] }
  4... Bg7
  5. O-O { Castle quickly before striking in the center. [%cal Ge1g1] }
  5... O-O
  6. c4 { Challenge Black's d5 pawn and claim queenside space. [%cal Gc2c4,Rc4d5] }
  6... c5
  7. cxd5 { Clarify the center to prepare e4. [%cal Gc4d5] }
  7... Nxd5
  8. e4! { Seize the full center with tempo against the d5 knight! [%cal Ge3e4,Re4d5] [%csl Gd4,Ge4] }
  8... Nf6
  9. Nc3 { Develop actively and defend e4. [%cal Gb1c3] }
  9... cxd4
  10. Nxd4 { Keep a strong central grip and smooth piece activity. [%cal Gf3d4] }
)
(3... c5 { Early ...c5: Black strikes White's center before playing ...e6. }
  4. c3 { Build the rock-solid Colle pawn pyramid c3-d4-e3. [%cal Gc2c3] [%csl Gc3,Gd4,Ge3] }
  4... Nc6
  5. Nbd2 { Support the future e4 push without blocking the c-pawn. [%cal Gb1d2] }
  5... Bg4
  6. Qa4! { Unpin the f3 knight and prepare Ne5 with strong pressure on c6! [%cal Gd1a4,Ga4c6] }
  6... Nd7
  7. Bb5 { Pin the c6 knight and intensify the queenside bind! [%cal Gf1b5,Rb5c6] }
  7... Qc7
  8. O-O { Castle quickly before opening the center with e4. [%cal Ge1g1] }
  8... e6
  9. e4! { Strike in the center while Black's king is still uncastled! [%cal Ge3e4] }
  9... dxe4
  10. Ne5 { Leap into the heart of the board with massive tactical threats! [%cal Gf3e5,Re5c6,Re5g4] }
)
4. Bd3 { The signature Colle bishop move: aim straight at h7 and support the future e4 break! [%cal Gf1d3,Rd3h7] [%csl Rh7] }
4... c5
(4... b6 { Colle-Zukertort Setup: Black prepares ...Bb7, so White mirrors with b3 and Bb2! }
  5. b3 { Launch the Colle-Zukertort plan: both bishops will aim straight at Black's kingside! [%cal Gb2b3,Gc1b2] }
  5... Bb7
  6. Bb2 { Claim the a1-h8 diagonal aiming directly at g7 and h8! [%cal Gc1b2,Rb2g7] [%csl Rg7] }
  6... Bd6
  7. O-O { Castle safely before planting the knight on e5. [%cal Ge1g1] }
  7... O-O
  8. Nbd2 { Support Ne5 and f4! [%cal Gb1d2,Gf3e5] }
  8... Nbd7
  9. Ne5! { Plant the knight on the dominant e5 outpost! [%cal Gf3e5] [%csl Ge5] }
  9... c5
  10. f4 { Cement the e5 knight and prepare Rf3-h3 for a classic kingside mating attack! [%cal Gf2f4,Gf1f3] }
)
5. c3 { Reinforce d4 so White can recapture cleanly and prepare e4. [%cal Gc2c3] [%csl Gc3,Gd4,Ge3] }
5... Nc6
6. Nbd2 { Complete the classic Colle formation supporting the e4 break! [%cal Gb1d2,Ge3e4] }
6... Bd6
7. O-O { Castle into safety right before opening the center. [%cal Ge1g1] }
7... O-O
8. dxc5 { Release the tension to clear e4 and win a tempo on the d6 bishop! [%cal Gd4c5] }
8... Bxc5
9. e4! { The thematic Colle central break: open the c1-h6 diagonal and seize active play! [%cal Ge3e4] [%csl Ge4] }
9... Qc7
10. Qe2 { Support e5 and connect rooks with a dream Colle attacking position! [%cal Gd1e2,Ge4e5] }
`,
    exercisesBySanPly: {
      'e4:17': {
        prompt: 'What is the signature central break of the Classical Colle System after 8. dxc5 Bxc5?',
        choices: [
          '9. e4!, opening the c1-h6 diagonal and seizing central space',
          '9. b4, sacrificing the b-pawn',
          '9. g4, weakening White’s own king',
        ],
        answerIndex: 0,
        explanation:
          'Everything in the Classical Colle (Bd3, c3, Nbd2, O-O) is built to prepare 9. e4!, unleashing White’s c1 bishop and launching a kingside initiative.',
      },
      'Ne5:17': {
        prompt: 'In the Colle-Zukertort (b3 + Bb2 + Bd3), why is 9. Ne5! followed by 10. f4 so dangerous?',
        choices: [
          'It forces an immediate draw by repetition',
          'It cements a monster knight on e5 and opens the f-file/third rank for Rf3-h3 against Black’s castled king',
          'It traps Black’s queen on d8',
        ],
        answerIndex: 1,
        explanation:
          'With Bb2 and Bd3 both aiming at Black’s kingside, Ne5 + f4 launches a classic Colle-Zukertort mating attack.',
      },
      'Qb3:9': {
        prompt: 'Against 3...Bg4 4. c4 e6 in the Colle, why does White play 5. Qb3!?',
        choices: [
          'To attack the undefended b7 pawn vacated by Black’s c8 bishop',
          'To trade queens immediately',
          'To defend the g4 square',
        ],
        answerIndex: 0,
        explanation:
          'Developing ...Bg4 early leaves b7 vulnerable; 5. Qb3! immediately forces Black into passive defense like 5...Qc8 or 5...b6.',
      },
    },
  },

  {
    id: 'catalog-torre-attack-white',
    title: 'Torre Attack',
    eco: 'A46-A48',
    color: 'w',
    category: '1.d4',
    tags: ['Positional', 'Solid', 'System'],
    description:
      'Flexible, low-theory 1.d4 Nf6 2.Nf3 system pinning Black with 3.Bg5, covering 3...c5, 3...Be7, 3...d5, 3...h6, 3...b6, the King’s Indian 2...g6, and Classical 2...d5.',
    variations: [
      'Sharp 3...c5 Counterplay',
      'Classical 3...Be7',
      'Central 3...d5',
      'Kicking the Bishop 3...h6',
      'Fianchetto 3...b6',
      "vs King's Indian (2...g6 3.Bg5)",
      'vs Classical ...d5 (2...d5 3.Bg5)',
    ],
    pgn: `
[Event "Torre Attack"]
[Site "Chess Lab"]

1. d4 { Claim the center cleanly. [%cal Gd2d4] }
1... Nf6
2. Nf3 { Develop the knight first, keeping c4, Bg5, and Bf4 all flexible. [%cal Gg1f3] }
2... e6
(2... g6 { King's Indian Setup: Black prepares ...Bg7. }
  3. Bg5 { The Torre Attack vs KID: pin or pressure f6 before Black settles in! [%cal Gc1g5,Rg5f6] }
  3... Bg7
  4. Nbd2 { Support an immediate e4 central advance! [%cal Gb1d2,Ge2e4] }
  4... O-O
  5. e4! { Seize the full d4-e4 center cleanly! [%cal Ge2e4] [%csl Gd4,Ge4] }
  5... d6
  6. c3 { Keep d4 rock-solid and prepare Bc4 or Be2. [%cal Gc2c3] }
  6... c5
  7. dxc5 { Open the d-file and clarify the center. [%cal Gd4c5] }
  7... dxc5
  8. Bc4 { Point the bishop at f7 and control d5. [%cal Gf1c4,Rc4f7] }
  8... Nc6
  9. O-O { Castle safely with a harmonious central clamp. [%cal Ge1g1] }
  9... Qc7
  10. Qe2 { Connect rooks and prepare Rfe1 and e5! [%cal Gd1e2,Ge4e5] }
)
(2... d5 { Classical ...d5: Black stakes a central claim before playing ...e6. }
  3. Bg5 { Pin or harass the f6 knight right away! [%cal Gc1g5,Rg5f6] }
  3... Ne4
  4. Bf4 { Retreat to the active h2-b8 diagonal, targeting c7. [%cal Gg5f4,Rf4c7] }
  4... c5
  5. e3 { Build the solid central chain and prepare Nbd2. [%cal Ge2e3] }
  5... Nc6
  6. Nbd2 { Challenge Black's centralized e4 knight! [%cal Gb1d2,Rd2e4] }
  6... Nxd2
  7. Qxd2 { Recapture actively and keep the c-pawn free for c3. [%cal Gd1d2] }
  7... e6
  8. c3 { Complete the sturdy c3-d4-e3 pawn pyramid. [%cal Gc2c3] }
  8... Bd6
  9. Bg3 { Step back calmly — ...Bxg3 hxg3 opens White's h-file! [%cal Gf4g3,Gh2g3] }
  9... O-O
  10. Bd3 { Aim at h7 with smooth piece coordination and O-O next. [%cal Gf1d3,Rd3h7] }
)
3. Bg5! { The Torre Attack: pin the f6 knight immediately and prepare e3, Nbd2, and Bd3! [%cal Gc1g5,Rg5f6] [%csl Rf6] }
3... c5 { Black's sharpest attempt to counterattack d4 and b2 immediately. }
(3... Be7 { Classical 3...Be7: Black breaks the pin calmly. }
  4. Nbd2 { Prepare e3, Bd3, and an eventual e4 or Ne5. [%cal Gb1d2] }
  4... d5
  5. e3 { Solidify d4 and open the f1-a6 diagonal. [%cal Ge2e3] }
  5... O-O
  6. Bd3 { Aim straight at Black's castled king! [%cal Gf1d3,Rd3h7] }
  6... b6
  7. O-O { Castle safely before launching a kingside attack. [%cal Ge1g1] }
  7... Bb7
  8. Ne5! { Occupy the dominant e5 outpost! [%cal Gf3e5] [%csl Ge5] }
  8... Nbd7
  9. f4 { Cement the e5 knight and prepare Rf3-h3 or Qf3! [%cal Gf2f4,Gf1f3] }
  9... c5
  10. c3 { Keep the center rock-solid while White's kingside attack builds. [%cal Gc2c3] }
)
(3... d5 { Central 3...d5: Black stakes a claim in the center immediately. }
  4. e3 { Keep the center solid and prepare Nbd2 and Bd3. [%cal Ge2e3] }
  4... Be7
  5. Nbd2 { Support e4 or Ne5 without blocking the c-pawn. [%cal Gb1d2] }
  5... O-O
  6. Bd3 { Point the bishop at h7! [%cal Gf1d3,Rd3h7] }
  6... c5
  7. c3 { Build the unbreakable c3-d4-e3 pyramid. [%cal Gc2c3] }
  7... Nc6
  8. O-O { Castle safely before planting a knight on e5. [%cal Ge1g1] }
  8... b6
  9. Ne5 { Claim the e5 outpost with tempo on c6! [%cal Gf3e5,Re5c6] }
  9... Bb7
  10. f4 { Cement e5 and prepare Qf3 or Rf3-h3! [%cal Gf2f4] }
)
(3... h6 { Black puts the question to the g5 bishop immediately. }
  4. Bh4 { Keep the annoying pin intact! [%cal Gg5h4,Rh4f6] }
  4... c5
  5. e3 { Solidify d4 cleanly. [%cal Ge2e3] }
  5... d5
  6. c3 { Complete the rock-solid pawn pyramid. [%cal Gc2c3] }
  6... Nc6
  7. Nbd2 { Develop flexibly and support e4 or Ne5. [%cal Gb1d2] }
  7... Be7
  8. Bd3 { Aim at the kingside and prepare O-O. [%cal Gf1d3] }
  8... O-O
  9. O-O { Safe king with easy play on the kingside. [%cal Ge1g1] }
  9... b6
  10. Ne5 { Seize the e5 outpost with a classic Torre bind! [%cal Gf3e5] [%csl Ge5] }
)
(3... b6 { Fianchetto 3...b6: Black prepares ...Bb7 to contest the central light squares. }
  4. Nbd2 { Support e4 and keep the c-pawn free. [%cal Gb1d2] }
  4... Bb7
  5. e3 { Solidify d4 and open the diagonal for Bd3. [%cal Ge2e3] }
  5... Be7
  6. Bd3 { Point at h7 and prepare O-O. [%cal Gf1d3] }
  6... d5
  7. O-O { Castle into safety before claiming e5. [%cal Ge1g1] }
  7... O-O
  8. Ne5 { Plant the knight on e5! [%cal Gf3e5] }
  8... Nbd7
  9. f4 { Cement the outpost and launch a kingside attack! [%cal Gf2f4] }
  9... Ne4
  10. Bxe7 { Trade off Black's dark-squared bishop to dominate the light squares. [%cal Gg5e7] }
  10... Qxe7
)
4. e3 { Keep the center rock-solid and invite Black to grab the poisoned b2 pawn. [%cal Ge2e3] }
4... Qb6
5. Nbd2! { Gambit the b2 pawn for a massive lead in development and open lines! [%cal Gb1d2] [%csl Rb2] }
5... Qxb2
6. Bd3 { Develop with a clear lead in activity and prepare O-O and Rb1! [%cal Gf1d3] }
6... cxd4
7. exd4 { Open the e-file and keep a strong central pawn on d4. [%cal Ge3d4] }
7... Be7
8. O-O { Castle rapidly while Black's queen is offside on b2! [%cal Ge1g1] }
8... Qb6
9. Nc4 { Activate the knight with tempo on Black's queen! [%cal Gd2c4,Rc4b6] }
9... Qc7
10. Nfe5 { Dominate the center with huge compensation and attacking chances! [%cal Gf3e5] [%csl Ge5] }
`,
    exercisesBySanPly: {
      'Bg5:5': {
        prompt: 'What is the signature idea behind 3. Bg5! in the Torre Attack?',
        choices: [
          'Pinning Black’s f6 knight to prepare a harmonious setup with e3, Nbd2, Bd3, and Ne5/e4',
          'Immediately sacrificing the bishop on f6 on move 4 no matter what Black plays',
          'Preparing to play a4 and Ra3',
        ],
        answerIndex: 0,
        explanation:
          '3. Bg5 pins the f6 knight, sidestepping heavy Nimzo/Queen’s Indian theory while setting up an easy, aggressive plan with Bd3, Ne5, and f4 or e4.',
      },
      'Nbd2:9': {
        prompt: 'After 3...c5 4. e3 Qb6 in the Torre Attack, why does White play 5. Nbd2! allowing 5...Qxb2?',
        choices: [
          'Because White forgets about the b2 pawn',
          'Because 5...Qxb2 wastes queen tempi, giving White a big lead in development with Bd3, O-O, and Nc4',
          'Because 5...Qxb2 loses the queen immediately to 6. Rb1',
        ],
        answerIndex: 1,
        explanation:
          '5. Nbd2! is a classic positional gambit: after 5...Qxb2 6. Bd3, White castles rapidly and dominates the center while Black’s queen scrambles back to safety.',
      },
      'e4:9': {
        prompt: 'Against 2...g6 3. Bg5 Bg7 4. Nbd2 O-O, why is 5. e4! so strong?',
        choices: [
          'It immediately wins Black’s g7 bishop',
          'It seizes a full d4-e4 central duo because Black has not contested e4 with ...d5',
          'It forces Black to play 5...f5',
        ],
        answerIndex: 1,
        explanation:
          'When Black fianchettoes with ...g6 instead of ...d5, 4. Nbd2 and 5. e4! let White build a dominant classical center.',
      },
    },
  },

  {
    id: 'catalog-kings-indian-attack-white',
    title: "King's Indian Attack",
    eco: 'A07-A08',
    color: 'w',
    category: 'Flank',
    tags: ['System', 'Hypermodern', 'Aggressive'],
    description:
      "Bobby Fischer's universal 1.Nf3 & 2.g3 attacking system featuring Bg2, d3, Nbd2, e4-e5, and a kingside storm, covering Classical 2...Nf6 3...e6, ...c6 & ...Bg4, ...Bf5, early ...c5, Reversed French 1...c5, Symmetrical 1...Nf6, and 1...e6.",
    variations: [
      'Classical Setup (2...Nf6 3...e6)',
      'Slav / ...c6 & ...Bg4 Setup',
      '...Bf5 Active Bishop Setup',
      'Early ...c5 Central Challenge',
      'Reversed Sicilian / French (1...c5 2.g3)',
      'Symmetrical Fianchetto (1...Nf6 2.g3 g6)',
      'French Move Order (1...e6 2.g3 d5)',
    ],
    pgn: `
[Event "King's Indian Attack"]
[Site "Chess Lab"]

1. Nf3 { Flexible hypermodern start: control e5 and d4 without committing central pawns. [%cal Gg1f3] }
1... d5
(1... c5 { Reversed Sicilian / French: Black fights for d4 from the flank. }
  2. g3 { Enter the King's Indian Attack setup immediately! [%cal Gg2g3,Gf1g2] }
  2... Nc6
  3. Bg2 { Claim the h1-a8 long diagonal. [%cal Gf1g2] }
  3... g6
  4. O-O { Castle early and keep complete flexibility. [%cal Ge1g1] }
  4... Bg7
  5. d3 { Prepare the thematic e4 advance! [%cal Gd2d3,Ge2e4] }
  5... e6
  6. e4 { Seize central space and open the c1-h6 diagonal. [%cal Ge2e4] }
  6... Nge7
  7. Re1 { Support e4 and prepare Nbd2, c3, or e5. [%cal Gf1e1] }
  7... O-O
  8. Nbd2 { Develop harmoniously toward f1-h2 or c4. [%cal Gb1d2] }
  8... d6
  9. c3 { Control d4 and prepare a4 or d4 breaks. [%cal Gc2c3] }
  9... Rb8
  10. a4 { Slow down Black's ...b5 expansion on the queenside. [%cal Ga2a4,Ra4b5] }
)
(1... Nf6 { Symmetrical Indian Move Order: Black develops smoothly. }
  2. g3 { Fianchetto the bishop for a universal KIA setup. [%cal Gg2g3,Gf1g2] }
  2... g6
  3. Bg2 { Claim the long diagonal. [%cal Gf1g2] }
  3... Bg7
  4. O-O { Castle rapidly. [%cal Ge1g1] }
  4... O-O
  5. d3 { Support e4 and keep the center flexible. [%cal Gd2d3,Ge2e4] }
  5... d6
  6. e4 { Take central space with a King's Indian Reversed! [%cal Ge2e4] }
  6... e5
  7. Nbd2 { Avoid blocking the c-pawn and prepare c3 and Re1. [%cal Gb1d2] }
  7... Nc6
  8. c3 { Control d4 and prepare b4 or d4. [%cal Gc2c3] }
  8... a5
  9. a4 { Secure the c4 outpost for the d2 knight! [%cal Ga2a4] [%csl Gc4] }
  9... h6
  10. Re1 { Complete development with flexible central and queenside play. [%cal Gf1e1] }
)
(1... e6 { French Move Order: Black prepares ...d5 cleanly. }
  2. g3 { Stick to the universal King's Indian Attack! [%cal Gg2g3,Gf1g2] }
  2... d5
  3. Bg2 { Activate the light-squared bishop on the long diagonal. [%cal Gf1g2] }
  3... Nf6
  4. O-O { Castle early. [%cal Ge1g1] }
  4... Be7
  5. d3 { Prepare Nbd2 and e4! [%cal Gd2d3,Ge2e4] }
  5... O-O
  6. Nbd2 { Support the e4 central push. [%cal Gb1d2,Ge2e4] }
  6... b6
  7. e4! { Strike the center and open lines for the pieces! [%cal Ge2e4] }
  7... Bb7
  8. Re1 { Support e5 and clear f1 for the classic Nf1-h2/g4 maneuver! [%cal Gf1e1,Gd2f1] }
  8... c5
  9. e5! { Claim kingside space and drive the f6 knight away! [%cal Ge4e5,Re5f6] [%csl Ge5] }
  9... Nfd7
  10. Nf1 { Begin the famous Fischer maneuver Nf1-h2-g4 and h4! [%cal Gd2f1,Gf1h2] }
)
2. g3 { The King's Indian Attack: fianchetto on g2 and prepare d3, Nbd2, and e4! [%cal Gg2g3,Gf1g2] [%csl Gg2] }
2... Nf6
(2... c6 { Slav / ...c6 & ...Bg4 Setup: Black builds a solid triangle and develops the bishop outside. }
  3. Bg2 { Claim the h1-a8 long diagonal. [%cal Gf1g2] }
  3... Bg4
  4. O-O { Castle early; White does not fear ...Bxf3. [%cal Ge1g1] }
  4... Nd7
  5. d3 { Prepare Nbd2 and e4! [%cal Gd2d3,Ge2e4] }
  5... e6
  6. Nbd2 { Support e4 and keep the f3 knight backed up. [%cal Gb1d2] }
  6... Ngf6
  7. e4 { Strike the center cleanly! [%cal Ge2e4] }
  7... Be7
  8. h3 { Put the question to Black's g4 bishop. [%cal Gh2h3,Rh3g4] }
  8... Bh5
  9. Qe2 { Unpin and prepare Re1 and e5 or g4! [%cal Gd1e2,Ge4e5] }
  9... O-O
  10. Re1 { Complete development with strong kingside attacking prospects. [%cal Gf1e1] }
)
3. Bg2 { Place the bishop on its powerhouse g2 square. [%cal Gf1g2,Rg2d5] }
3... e6
(3... Bf5 { ...Bf5 Setup: Black develops the light-squared bishop actively before ...e6. }
  4. O-O { Castle safely first. [%cal Ge1g1] }
  4... e6
  5. d3 { Prepare Nbd2, Qe1, and e4! [%cal Gd2d3,Ge2e4] }
  5... h6
  6. Nbd2 { Support e4 cleanly. [%cal Gb1d2] }
  6... Be7
  7. Qe1 { Clever KIA move: support e4 while dodging ...Bb4 or ...dxe4 queen trades! [%cal Gd1e1,Ge2e4] }
  7... O-O
  8. e4! { Seize the center with tempo against the f5 bishop! [%cal Ge2e4,Re4f5] }
  8... Bh7
  9. Qe2 { Step out to e2 to connect rooks and prepare e5 or Ne5. [%cal Ge1e2] }
  9... c5
  10. Ne5 { Occupy e5 and prepare f4 for a fierce kingside attack! [%cal Gf3e5,Gf2f4] }
)
(3... c5 { Early ...c5: Black grabs queenside space immediately. }
  4. O-O { Castle early and let Black overextend. [%cal Ge1g1] }
  4... Nc6
  5. d3 { Prepare Nbd2 and e4! [%cal Gd2d3,Ge2e4] }
  5... e5
  6. Nbd2 { Support e4 without blocking the c-pawn. [%cal Gb1d2] }
  6... Be7
  7. e4 { Strike the center to challenge Black's pawn chain! [%cal Ge2e4,Re4d5] }
  7... O-O
  8. exd5 { Open the e-file and unleash the g2 bishop! [%cal Ge4d5,Rg2a8] }
  8... Nxd5
  9. Re1 { Target the e5 pawn immediately! [%cal Gf1e1,Re1e5] }
  9... f6
  10. c3 { Prepare d4 to blow open the center while Black's king is exposed on the a2-g8 diagonal! [%cal Gc2c3,Gd3d4] }
)
4. O-O { Castle early into a rock-solid fortress. [%cal Ge1g1] }
4... Be7
5. d3 { Prepare the signature KIA e4 break! [%cal Gd2d3,Ge2e4] }
5... O-O
6. Nbd2 { Support e4 and prepare the classic Re1-Nf1 maneuver. [%cal Gb1d2,Ge2e4] }
6... c5
7. e4! { Seize the center and open the c1-h6 diagonal! [%cal Ge2e4] [%csl Ge4] }
7... Nc6
8. Re1 { Back up e4 and clear the f1 square for White's knight! [%cal Gf1e1,Gd2f1] }
8... b5
9. e5! { The thematic KIA space-gaining push: drive Black's f6 knight away and launch a kingside attack! [%cal Ge4e5,Re5f6] [%csl Ge5] }
9... Nd7
10. Nf1 { Iconic KIA maneuver: reroute the knight to h2-g4 (or e3-g4) while h4, Bf4, and Qd2 pile onto Black's king! [%cal Gd2f1,Gf1h2,Gh2g4] }
`,
    exercisesBySanPly: {
      'e5:17': {
        prompt: 'In the King’s Indian Attack, why does White push 9. e5! after 7. e4 Nc6 8. Re1 b5?',
        choices: [
          'To trade off all pawns in the center immediately',
          'To kick Black’s f6 defender away, gain kingside space, and launch a direct kingside attack',
          'To defend the b2 pawn',
        ],
        answerIndex: 1,
        explanation:
          '9. e5! drives away Black’s key kingside defender (...Nd7), clamps down on f6, and gives White a lasting kingside attack with Nf1, h4, Bf4, and Qd2.',
      },
      'Nf1:19': {
        prompt: 'What is the strategic goal of the classic maneuver 8. Re1 followed by 10. Nf1 in the KIA?',
        choices: [
          'To clear the c1 bishop’s diagonal and reroute the knight to h2-g4 (or e3-g4) to attack Black’s kingside',
          'To trade knights on d2',
          'To defend the g2 bishop from ...Bxg2',
        ],
        answerIndex: 0,
        explanation:
          'Nf1 is Bobby Fischer’s signature KIA maneuver: it unlocks the c1 bishop and brings the knight to g4 (via h2 or e3) to overwhelm Black’s kingside.',
      },
      'g3:3': {
        prompt: 'What makes the King’s Indian Attack (1.Nf3, 2.g3, Bg2, O-O, d3, Nbd2, e4) a "system" opening?',
        choices: [
          'White can play the same cohesive setup against almost any Black response (French, Sicilian, Caro-Kann, ...d5)',
          'White never moves the e-pawn',
          'White always castles queenside',
        ],
        answerIndex: 0,
        explanation:
          'The KIA is a universal attacking system: White develops with Nf3, g3, Bg2, O-O, d3, Nbd2, and e4 against virtually any Black pawn structure.',
      },
    },
  },

  {
    id: 'catalog-birds-opening-white',
    title: "Bird's Opening",
    eco: 'A02-A03',
    color: 'w',
    category: 'Flank',
    tags: ['Aggressive', 'Hypermodern', 'Tactical'],
    description:
      "Unconventional, aggressive 1.f4 flank opening seizing control of e5 right away (a Dutch Defense with an extra tempo), covering Dutch Reversed 1...d5, From's Gambit 1...e5, 1...Nf6, 1...c5, 1...g6, 1...d6, and 1...b6.",
    variations: [
      'Dutch Reversed (1...d5)',
      "From's Gambit (1...e5)",
      'Indian Response (1...Nf6)',
      'Sicilian / English Style (1...c5)',
      'Modern Fianchetto (1...g6)',
      'Pirc / Solid (1...d6)',
      'Queenside Fianchetto (1...b6)',
    ],
    pgn: `
[Event "Bird's Opening"]
[Site "Chess Lab"]

1. f4 { Bird's Opening: clamp down on the central e5 square from the wing — a Dutch Defense with an extra tempo! [%cal Gf2f4,Gf4e5] [%csl Ge5] }
1... d5 { The Classical Dutch Reversed: Black stakes a central claim immediately. }
(1... e5 { From's Gambit: Black sacrifices a pawn to attack White's weakened e1-h4 diagonal! }
  2. fxe5 { Accept the gambit cleanly — White is ready to neutralize Black's attack. [%cal Gf4e5] }
  2... d6
  3. exd6 { Take the second pawn and invite Black's bishop out. [%cal Ge5d6] }
  3... Bxd6
  4. Nf3! { Essential defense: guard h4 to stop ...Qh4+! [%cal Gg1f3,Gf3h4] [%csl Gh4] }
  4... g5 { Black launches a wild kingside pawn storm trying to dislodge the f3 knight. }
  5. d4! { Strike back in the center and open the c1-h6 diagonal! [%cal Gd2d4] }
  5... g4
  6. Ng5 { Jump forward actively to target f7 and e4! [%cal Gf3g5,Rg5f7] }
  6... f5
  7. e4! { Blow open the center while Black's king is stuck in the middle! [%cal Ge2e4] }
  7... h6
  8. e5 { Counterattack the d6 bishop with tempo! [%cal Ge4e5,Re5d6] }
  8... Be7
  9. Nh3! { Clever tactical defense: if ...gxh3, Qh5+ shatters Black's position! [%cal Gg5h3] }
  9... gxh3
  10. Qh5+ { Unleash a devastating check with huge attacking compensation! [%cal Gd1h5,Rh5e8] }
)
(1... Nf6 { Indian Response: Black develops flexibly to control e4 and d5. }
  2. Nf3 { Add another piece controlling e5 and d4. [%cal Gg1f3,Gf3e5] }
  2... g6
  3. b3 { Fianchetto the c1 bishop to supercharge White's grip on e5! [%cal Gb2b3,Gc1b2] [%csl Ge5] }
  3... Bg7
  4. Bb2 { Claim the a1-h8 long diagonal! [%cal Gc1b2,Gb2e5] }
  4... O-O
  5. e3 { Solidify the center and open the f1-a6 diagonal. [%cal Ge2e3] }
  5... d6
  6. Be2 { Develop smoothly and prepare O-O. [%cal Gf1e2] }
  6... c5
  7. O-O { Castle safely with harmonious control over e5. [%cal Ge1g1] }
  7... Nc6
  8. Qc1 { Side-step the long diagonal and prepare d3 and Nbd2. [%cal Gd1c1] }
  8... a6
  9. d3 { Keep the center flexible and prepare e4 or Nbd2. [%cal Gd2d3] }
  9... b5
  10. Nbd2 { Complete development with strong central and kingside prospects. [%cal Gb1d2] }
)
(1... c5 { Sicilian / English Response: Black fights for d4 from the flank. }
  2. Nf3 { Develop and control e5 and d4. [%cal Gg1f3] }
  2... Nc6
  3. e3 { Open the diagonal for Bb5 or Be2. [%cal Ge2e3] }
  3... g6
  4. Bb5 { Pin the c6 knight to fight for e5 and damage Black's queenside! [%cal Gf1b5,Rb5c6] }
  4... Bg7
  5. O-O { Castle early before committing central pawns. [%cal Ge1g1] }
  5... Nf6
  6. Bxc6 { Inflict doubled c-pawns and tighten White's grip on e5! [%cal Gb5c6] }
  6... bxc6
  7. d3 { Prepare e4 to seize central space! [%cal Gd2d3,Ge3e4] }
  7... O-O
  8. e4 { Build a strong central pawn chain and open the c1-h6 diagonal. [%cal Ge3e4] }
  8... d6
  9. Nc3 { Develop cleanly and control d5. [%cal Gb1c3] }
  9... Rb8
  10. Qe1 { Swing the queen toward h4 for a classic Bird's kingside attack! [%cal Gd1e1,Ge1h4] }
)
(1... g6 { Modern Fianchetto: Black prepares ...Bg7 without committing the center. }
  2. Nf3 { Develop cleanly and prepare e4. [%cal Gg1f3] }
  2... Bg7
  3. e4! { Seize central space immediately — a Grand Prix / Austrian Attack hybrid! [%cal Ge2e4] [%csl Ge4,Gf4] }
  3... d5
  4. e5 { Gain space and blunt Black's g7 bishop! [%cal Ge4e5] }
  4... c5
  5. d4 { Cement the central pawn chain! [%cal Gd2d4] }
  5... Nc6
  6. c3 { Support d4 solidly. [%cal Gc2c3] }
  6... cxd4
  7. cxd4 { Maintain the imposing d4-e5-f4 pawn phalanx. [%cal Gc3d4] }
  7... Bg4
  8. Be3 { Reinforce d4 and connect the pieces. [%cal Gc1e3] }
  8... e6
  9. Nc3 { Develop actively and prepare Be2 and O-O. [%cal Gb1c3] }
  9... Nge7
  10. Be2 { Break the pin and prepare O-O with a clear space advantage. [%cal Gf1e2] }
)
(1... d6 { Solid 1...d6: Black prepares ...e5 to challenge f4. }
  2. Nf3 { Control e5 and develop smoothly. [%cal Gg1f3] }
  2... Nc6
  3. e4! { Seize the center immediately! [%cal Ge2e4] }
  3... e5
  4. Bb5 { Pin the c6 knight and threaten Bxc6 + fxe5! [%cal Gf1b5,Rb5c6] }
  4... Bd7
  5. Nc3 { Defend e4 and complete queenside development. [%cal Gb1c3] }
  5... Nf6
  6. d3 { Solidify e4 and prepare O-O. [%cal Gd2d3] }
  6... Be7
  7. O-O { Castle early and open the f-file soon! [%cal Ge1g1] }
  7... O-O
  8. Bxc6 { Remove the defender of e5! [%cal Gb5c6] }
  8... Bxc6
  9. fxe5 { Open the f-file for White's rook! [%cal Gf4e5,Rf1f7] }
  9... dxe5
  10. Nxe5 { Win the e5 pawn cleanly with a strong initiative! [%cal Gf3e5] }
)
(1... b6 { Queenside Fianchetto: Black prepares ...Bb7 to contest the long diagonal. }
  2. Nf3 { Develop and control e5. [%cal Gg1f3] }
  2... Bb7
  3. e3 { Solidify the center and prepare b3 + Bb2. [%cal Ge2e3] }
  3... e6
  4. b3 { Mirror the fianchetto to fight for e5 and neutralize Black's b7 bishop! [%cal Gb2b3,Gc1b2] }
  4... Nf6
  5. Bb2 { Claim the a1-h8 long diagonal! [%cal Gc1b2] }
  5... Be7
  6. Be2 { Develop smoothly and prepare O-O. [%cal Gf1e2] }
  6... O-O
  7. O-O { Castle into safety. [%cal Ge1g1] }
  7... c5
  8. Qe1 { Begin the classic Qe1-g3/h4 kingside maneuver! [%cal Gd1e1,Ge1g3] }
  8... Nc6
  9. d3 { Keep the center flexible and prepare Nbd2 and e4. [%cal Gd2d3] }
  9... d5
  10. Nbd2 { Complete development with a rich attacking setup. [%cal Gb1d2] }
)
2. Nf3 { Reinforce control of e5 and guard against ...Qh4+. [%cal Gg1f3,Gf3e5] }
2... Nf6
3. e3 { Open the diagonal for Be2 and keep the center flexible. [%cal Ge2e3] }
3... g6
4. Be2 { Develop smoothly and prepare O-O. [%cal Gf1e2] }
4... Bg7
5. O-O { Castle early — White is playing a Classical Dutch with a full extra tempo! [%cal Ge1g1] }
5... O-O
6. d3 { Prepare Qe1-h4 and an eventual e4 break! [%cal Gd2d3,Ge3e4] }
6... c5
7. Qe1 { The iconic Dutch/Bird queen transfer to h4 to attack Black's kingside! [%cal Gd1e1,Ge1h4] }
7... Nc6
8. Qh4 { Plant the queen on h4, aiming at h7 and preparing e4 or Ng5! [%cal Ge1h4,Rh4h7] [%csl Rh7] }
8... b6
9. Nbd2 { Support the e4 central break! [%cal Gb1d2,Ge3e4] }
9... Bb7
10. e4! { Seize the center and open the c1-h6 diagonal to fuel White's kingside attack! [%cal Ge3e4] [%csl Ge4] }
`,
    exercisesBySanPly: {
      'f4:1': {
        prompt: 'Which central square does 1. f4 immediately fight for in Bird’s Opening?',
        choices: [
          'The d5 square',
          'The e5 square, playing a Dutch Defense with an extra tempo',
          'The c4 square',
        ],
        answerIndex: 1,
        explanation:
          '1. f4 clamps down on e5 from the flank and prepares a Reversed Dutch setup with Nf3, e3, Be2, O-O, and Qe1-h4.',
      },
      'Nf3:7': {
        prompt: 'After From’s Gambit (1.f4 e5 2.fxe5 d6 3.exd6 Bxd6), why is 4. Nf3! essential?',
        choices: [
          'To guard the h4 square and prevent Black’s deadly ...Qh4+ check',
          'To immediately capture on d6',
          'To prepare O-O-O',
        ],
        answerIndex: 0,
        explanation:
          'Because 1. f4 opens the e1-h4 diagonal, 4. Nf3! is vital to cover h4 and stop ...Qh4+ while developing a piece.',
      },
      'Qh4:15': {
        prompt: 'What is the purpose of the classic 7. Qe1 and 8. Qh4 maneuver in Bird’s Opening?',
        choices: [
          'To defend the a1 rook',
          'To transfer the queen to the kingside for an attack on h7 while supporting e4 and Ng5',
          'To trade queens on h4',
        ],
        answerIndex: 1,
        explanation:
          'Just like in the Classical Dutch Defense, Qe1-h4 brings the queen straight to the kingside attack while clearing e1 for a rook or e4 push.',
      },
    },
  },

  {
    id: 'catalog-larsens-opening-white',
    title: 'Nimzo-Larsen Attack',
    eco: 'A01',
    color: 'w',
    category: 'Flank',
    tags: ['Hypermodern', 'Positional', 'Tactical'],
    description:
      "Bent Larsen's razor-sharp hypermodern 1.b3 opening placing a laser bishop on b2 to strike at e5 and g7, covering Modern 1...e5 (2...Nc6 & 2...d6), Classical 1...d5, Indian 1...Nf6, English 1...c5, Symmetrical 1...b6, and 1...e6.",
    variations: [
      'Modern 1...e5 2...Nc6 (4.Bb5)',
      'Modern 1...e5 2...d6',
      'Classical 1...d5',
      'Indian 1...Nf6',
      'English 1...c5 (4.f4)',
      'Symmetrical 1...b6',
      'Solid 1...e6',
    ],
    pgn: `
[Event "Nimzo-Larsen Attack"]
[Site "Chess Lab"]

1. b3 { The Nimzo-Larsen Attack: prepare Bb2 to control the a1-h8 long diagonal and pressure the center from afar! [%cal Gb2b3,Gc1b2] [%csl Gb2,Ge5] }
1... e5 { Modern Response: Black grabs the center immediately, inviting White's pressure on e5. }
(1... d5 { Classical 1...d5: Black stakes a central claim on the dark squares. }
  2. Bb2 { Claim the a1-h8 diagonal immediately! [%cal Gc1b2,Gb2e5] }
  2... Nf6
  3. e3 { Open the f1-a6 diagonal and prepare Nf3 and c4. [%cal Ge2e3] }
  3... e6
  4. Nf3 { Control e5 and complete kingside development. [%cal Gg1f3,Gf3e5] }
  4... Be7
  5. c4! { Challenge Black's d5 pawn from the flank! [%cal Gc2c4,Rc4d5] }
  5... O-O
  6. Nc3 { Increase central pressure on d5. [%cal Gb1c3,Rc3d5] }
  6... c5
  7. cxd5 { Open the c-file and clarify the center. [%cal Gc4d5] }
  7... Nxd5
  8. Nxd5 { Trade off Black's centralized knight to expose d5. [%cal Gc3d5] }
  8... exd5
  9. d4! { Strike Black's hanging pawns and open lines for both bishops! [%cal Gd2d4,Rd4c5] }
  9... Nc6
  10. Be2 { Develop calmly and prepare O-O with lasting pressure against Black's center. [%cal Gf1e2] }
)
(1... Nf6 { Indian 1...Nf6: Black develops flexibly without committing central pawns. }
  2. Bb2 { Put the bishop on its powerhouse long diagonal. [%cal Gc1b2] }
  2... g6
  3. e4! { Seize the center immediately while Black has not played ...d5! [%cal Ge2e4] [%csl Ge4] }
  3... d6
  4. g3 { Mirror the fianchetto to fight for the light squares too! [%cal Gg2g3,Gf1g2] }
  4... Bg7
  5. Bg2 { Both bishops slice across the entire board! [%cal Gf1g2] }
  5... O-O
  6. Ne2 { Keep the long diagonal open and prepare O-O and d3. [%cal Gg1e2] }
  6... e5
  7. O-O { Castle early into safety. [%cal Ge1g1] }
  7... Nc6
  8. d3 { Keep the center rock-solid and prepare Nd2 and f4! [%cal Gd2d3] }
  8... Re8
  9. Nd2 { Develop harmoniously without blocking the b2 bishop. [%cal Gb1d2] }
  9... d5
  10. exd5 { Open the e-file and unleash the g2 bishop! [%cal Ge4d5] }
)
(1... c5 { English 1...c5: Black fights for d4 and opens the queen's diagonal. }
  2. Bb2 { Claim the long diagonal right away. [%cal Gc1b2] }
  2... Nc6
  3. e3 { Open the diagonal for Bb5 and keep the structure flexible. [%cal Ge2e3] }
  3... Nf6
  4. f4! { Clamp down on e5 in Bird-Larsen style! [%cal Gf2f4,Gf4e5] [%csl Ge5] }
  4... d5
  5. Bb5 { Pin the c6 knight to tighten White's grip on e5! [%cal Gf1b5,Rb5c6] }
  5... Bd7
  6. Nf3 { Add another piece controlling e5! [%cal Gg1f3,Gf3e5] }
  6... e6
  7. O-O { Castle safely with a dream Nimzo-Indian Reversed setup! [%cal Ge1g1] }
  7... Be7
  8. d3 { Prepare Nbd2 and Qe2/Ne5. [%cal Gd2d3] }
  8... O-O
  9. Nbd2 { Support e4 or Ne5 cleanly. [%cal Gb1d2] }
  9... a6
  10. Bxc6 { Trade off the knight to dominate the e5 square and dark squares. [%cal Gb5c6] }
)
(1... b6 { Symmetrical 1...b6: Black mirrors White's fianchetto. }
  2. Bb2 { Claim the long diagonal first! [%cal Gc1b2] }
  2... Bb7
  3. e3 { Solidify the center and prepare Nf3 and Be2. [%cal Ge2e3] }
  3... Nf6
  4. Nf3 { Control e5 and develop smoothly. [%cal Gg1f3] }
  4... e6
  5. Be2 { Develop calmly and prepare O-O and c4. [%cal Gf1e2] }
  5... Be7
  6. O-O { Castle early. [%cal Ge1g1] }
  6... O-O
  7. c4 { Grab queenside space and fight for d5. [%cal Gc2c4] }
  7... c5
  8. Nc3 { Control d5 and prepare d4! [%cal Gb1c3] }
  8... Nc6
  9. d4! { Break the symmetry first with an extra tempo! [%cal Gd2d4,Rd4c5] }
  9... cxd4
  10. Nxd4 { Active central piece play with a pleasant edge. [%cal Gf3d4] }
)
(1... e6 { Solid 1...e6: Black keeps both ...d5 and ...b6 open. }
  2. Bb2 { Place the bishop on b2 to eye g7 and e5. [%cal Gc1b2] }
  2... Nf6
  3. e3 { Open the f1-a6 diagonal cleanly. [%cal Ge2e3] }
  3... b6
  4. Nf3 { Develop naturally and control e5. [%cal Gg1f3] }
  4... Bb7
  5. Be2 { Prepare O-O and c4. [%cal Gf1e2] }
  5... Be7
  6. O-O { Castle into safety. [%cal Ge1g1] }
  6... O-O
  7. c4 { Claim queenside space and challenge d5. [%cal Gc2c4] }
  7... c5
  8. Nc3 { Increase central pressure on d5. [%cal Gb1c3] }
  8... d5
  9. cxd5 { Open the c-file and fight for central control. [%cal Gc4d5] }
  9... Nxd5
  10. Nxd5 { Simplify into a clean positional squeeze against Black's queenside. [%cal Gc3d5] }
)
2. Bb2 { Immediately attack Black's e5 pawn along the a1-h8 diagonal! [%cal Gc1b2,Rb2e5] [%csl Re5] }
2... Nc6
(2... d6 { Modern 2...d6: Black defends e5 solidly with a pawn. }
  3. e3 { Keep the center flexible and prepare c4 and g3. [%cal Ge2e3] }
  3... Nf6
  4. c4 { Control d5 from the flank like an English Opening! [%cal Gc2c4,Gc4d5] }
  4... g6
  5. Nc3 { Pile more pressure onto d5. [%cal Gb1c3,Gc3d5] }
  5... Bg7
  6. g3 { Prepare the double fianchetto with Bg2! [%cal Gg2g3,Gf1g2] }
  6... O-O
  7. Bg2 { Both fianchetto bishops dominate the center! [%cal Gf1g2] }
  7... Re8
  8. Nge2 { Keep the g2 diagonal unobstructed and prepare O-O and d4. [%cal Gg1e2] }
  8... c6
  9. O-O { Castle early before contesting the center. [%cal Ge1g1] }
  9... d5
  10. cxd5 { Open the c-file and fight for d5 with superior piece coordination. [%cal Gc4d5] }
)
3. e3 { Open the diagonal for Bb5 to pin the c6 knight and threaten e5! [%cal Ge2e3,Gf1b5] }
3... Nf6
4. Bb5! { Pin the defender of e5 — a Reversed Nimzo-Indian with an extra tempo! [%cal Gf1b5,Rb5c6] [%csl Rc6,Re5] }
4... Bd6
5. Na3! { Clever Nimzo-Larsen maneuver: head to c4 to harass Black's d6 bishop without blocking the b2 bishop! [%cal Gb1a3,Ga3c4] }
5... Na5
6. Be2 { Sidestep ...c6/...a6 tempos cleanly and keep both bishops active. [%cal Gb5e2] }
6... a6
7. c4 { Grab queenside space and clamp down on d5! [%cal Gc2c4] }
7... O-O
8. Nc2 { Reroute the knight flexibly to support d4 or e1-f3. [%cal Ga3c2] }
8... Re8
9. Nf3 { Add pressure on e5 and prepare O-O. [%cal Gg1f3,Rf3e5] }
9... c5
10. d3 { Keep a rock-solid hedgehog-like center while Black's a5 knight is offside! [%cal Gd2d3] }
`,
    exercisesBySanPly: {
      'Bb2:3': {
        prompt: 'What is the immediate tactical point of 1. b3 e5 2. Bb2 in the Nimzo-Larsen Attack?',
        choices: [
          'It immediately attacks Black’s e5 pawn along the a1-h8 long diagonal',
          'It prepares a4-a5 on the next move',
          'It threatens Bxf6 right away',
        ],
        answerIndex: 0,
        explanation:
          '2. Bb2 puts instant pressure on e5, forcing Black to defend it with ...Nc6 or ...d6 while White follows up with e3 and Bb5.',
      },
      'Bb5:7': {
        prompt: 'After 1. b3 e5 2. Bb2 Nc6 3. e3 Nf6, why is 4. Bb5! White’s signature follow-up?',
        choices: [
          'It pins the c6 knight that defends e5, creating immediate central pressure',
          'It wins Black’s a8 rook',
          'It prevents Black from playing ...d6',
        ],
        answerIndex: 0,
        explanation:
          '4. Bb5! pins the defender of e5 (threatening Bxc6 and Bxe5), giving White a dynamic Nimzo-Indian in reverse.',
      },
      'Na3:9': {
        prompt: 'After 4. Bb5 Bd6, why does White play 5. Na3! instead of 5. Nc3?',
        choices: [
          'Because 5. Nc3 is illegal',
          'Because 5. Na3 keeps the b2 bishop’s long diagonal open and prepares Nc4 to attack Black’s d6 bishop',
          'Because White wants to sacrifice the knight on b5',
        ],
        answerIndex: 1,
        explanation:
          'Blocking the b2 bishop with Nc3 would dull White’s best piece; 5. Na3! leaves the diagonal wide open and eyes c4.',
      },
    },
  },
];

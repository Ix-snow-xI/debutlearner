import type { CatalogOpening } from './types';

export const BLACK_E4_OPENINGS: CatalogOpening[] = [
  {
    id: 'catalog-sicilian-najdorf-black',
    title: 'Sicilian Defense: Najdorf',
    eco: 'B90-B99',
    color: 'b',
    category: '1.e4',
    tags: ['Aggressive', 'Tactical', 'Semi-Open'],
    description:
      'The sharpest and most respected Sicilian weapon for Black, fighting for dynamic counterplay against the English Attack, 6.Bg5, Classical, Fischer-Sozin, Adams Attack, Amsterdam, Fianchetto, Moscow, and Alapin.',
    variations: [
      'English Attack (6.Be3)',
      'Bg5 Main Line (6.Bg5)',
      'Classical / Opocensky (6.Be2)',
      'Fischer-Sozin Attack (6.Bc4)',
      'Adams Attack (6.h3)',
      'Amsterdam Variation (6.f4)',
      'Fianchetto Variation (6.g3)',
      'Moscow Variation (3.Bb5+)',
      'Alapin Anti-Sicilian (2.c3)',
    ],
    pgn: `
[Event "Sicilian Defense: Najdorf"]
[Site "Chess Lab"]

1. e4
1... c5 { Fight for the d4 square asymmetrically from move one, unbalancing the pawn structure. [%cal Gc7c5,Gc5d4] [%csl Gd4] }
2. Nf3 { White prepares the Open Sicilian with d4. }
(2. c3 { The Alapin Anti-Sicilian: White prepares a solid d4 pawn center. }
  2... Nf6! { Attack e4 immediately and provoke e5. [%cal Gg8f6,Rf6e4] [%csl Re4] }
  3. e5
  3... Nd5 { Centralize the knight where it cannot easily be harassed. [%cal Gf6d5] [%csl Gd5] }
  4. d4
  4... cxd4 { Trade off White's central support to open lines. [%cal Gc5d4] }
  5. Nf3
  5... Nc6 { Develop with pressure on the d4 and e5 squares. [%cal Gb8c6,Rc6e5] }
  6. cxd4
  6... d6 { Undermine White's e5 spearhead and open the c8 bishop's diagonal. [%cal Gd7d6,Rd6e5] [%csl Re5] }
  7. Bc4
  7... Nb6 { Retreat with tempo against the c4 bishop. [%cal Gd5b6,Rb6c4] }
  8. Bb5
  8... dxe5 { Liquidate the center while White's pieces are exposed. [%cal Gd6e5] }
  9. Nxe5
  9... Bd7 { Break the pin cleanly and complete queenside development. [%cal Gc8d7] }
)
2... d6 { Control e5 and open the diagonal for the light-squared bishop. [%cal Gd7d6,Gd6e5] }
3. d4 { White opens the center for the Open Sicilian. }
(3. Bb5+ { The Moscow Variation: White avoids Open Sicilian theory with an early check. }
  3... Bd7 { Challenge the active light-squared bishop immediately. [%cal Gc8d7,Rd7b5] }
  4. Bxd7+
  4... Qxd7 { Recapture with the queen so the b8 knight keeps the natural c6 square. [%cal Gd8d7] }
  5. O-O
  5... Nf6 { Develop with tempo against e4. [%cal Gg8f6,Rf6e4] }
  6. Re1
  6... Nc6 { Control d4 and e5 solidly. [%cal Gb8c6] }
  7. c3
  7... e6 { Prepare ...d5 to strike at White's central setup. [%cal Ge7e6,Gd6d5] }
  8. d4
  8... cxd4 { Clarify the center before counterstriking. [%cal Gc5d4] }
  9. cxd4
  9... d5! { Claim equal central space and activate Black's pieces. [%cal Gd6d5,Rd5e4] [%csl Gd5] }
  10. e5
  10... Ne4 { Plant the knight on a powerful central outpost. [%cal Gf6e4] [%csl Ge4] }
)
3... cxd4 { Exchange a flank pawn for White's central d-pawn, securing a long-term central majority. [%cal Gc5d4] }
4. Nxd4
4... Nf6 { Develop with tempo by attacking e4. [%cal Gg8f6,Rf6e4] }
5. Nc3
5... a6! { The signature Najdorf move: stop Bb5+ and Nb5 while preparing ...e5 and queenside expansion with ...b5. [%cal Ga7a6,Ga6b5] [%csl Gb5] }
6. Be3 { The English Attack: White plans f3, Qd2, O-O-O, and a kingside pawn storm. }
(6. Bg5 { The Main Line: White immediately threatens to damage Black's kingside structure. }
  6... e6 { Blunt the g5 bishop and prepare ...Be7 and ...Nbd7. [%cal Ge7e6,Gf8e7] }
  7. f4
  7... Be7 { Break the pin and prepare kingside castling. [%cal Gf8e7] }
  8. Qf3
  8... Qc7 { Control e5 and step off the d-file while preparing ...Nbd7 and ...b5. [%cal Gd8c7,Gc7e5] }
  9. O-O-O
  9... Nbd7 { Complete queenside development and support ...b5 counterplay. [%cal Gb8d7,Gb7b5] }
  10. g4
  10... b5! { Launch queenside counterplay directly against White's castled king. [%cal Gb7b5,Gc8b7] [%csl Gb5] }
  11. Bxf6
  11... Nxf6 { Keep the e7 bishop defending the kingside and prepare ...Bb7. [%cal Gd7f6] }
  12. g5
  12... Nd7 { Reroute smoothly to c5 or b6 while maintaining a resilient fortress. [%cal Gf6d7] }
)
(6. Be2 { The Classical / Opocensky Variation: solid positional development. }
  6... e5! { Seize central space with tempo against the d4 knight. [%cal Ge7e5,Re5d4] [%csl Gd4] }
  7. Nb3
  7... Be7 { Develop calmly and prepare castling. [%cal Gf8e7] }
  8. O-O
  8... O-O { Tuck the king away before launching ...Be6 and ...Nbd7. [%cal Ge8g8] }
  9. Be3
  9... Be6 { Fight for the critical d5 outpost and complete minor-piece development. [%cal Gc8e6,Ge6d5] [%csl Gd5] }
  10. Qd2
  10... Nbd7 { Cover d5 and prepare ...b5 or ...Rc8. [%cal Gb8d7,Gb7b5] }
  11. a4
  11... Rc8 { Seize the half-open c-file with dynamic queenside play. [%cal Ga8c8] }
)
(6. Bc4 { The Fischer-Sozin Attack: White aims the bishop straight at e6 and f7. }
  6... e6 { Blunt the c4 bishop's diagonal immediately. [%cal Ge7e6] [%csl Gd5,Gf5] }
  7. Bb3
  7... b5 { Gain queenside space and prepare ...Bb7 to pressure e4. [%cal Gb7b5,Gc8b7] }
  8. O-O
  8... Be7 { Develop smoothly and ready kingside castling. [%cal Gf8e7] }
  9. Qf3
  9... Qc7 { Step off the long diagonal and prepare ...O-O and ...Nbd7. [%cal Gd8c7] }
  10. Qg3
  10... O-O { Castle safely; Bh6 is easily met by ...Ne8. [%cal Ge8g8] }
  11. Bh6
  11... Ne8 { Defend g7 solidly without weakening the kingside pawns. [%cal Gf6e8,Ge8g7] }
)
(6. h3 { The Adams Attack: White prepares g4 and Bg2 to seize kingside space. }
  6... e5 { Claim the center and push the d4 knight back. [%cal Ge7e5,Re5d4] }
  7. Nde2
  7... h5! { Stop g4 in its tracks and gain kingside space. [%cal Gh7h5] [%csl Gg4] }
  8. g3
  8... Be6 { Control d5 and develop actively. [%cal Gc8e6,Ge6d5] }
  9. Bg2
  9... Nbd7 { Support c5 and b6 while keeping the c-file open. [%cal Gb8d7] }
  10. O-O
  10... Rc8 { Claim the c-file and prepare ...b5 counterplay. [%cal Ga8c8,Gb7b5] }
  11. Be3
  11... Be7 { Complete development with a flexible, rock-solid Najdorf setup. [%cal Gf8e7] }
)
(6. f4 { The Amsterdam Variation: White pushes f4 early for a direct kingside initiative. }
  6... e5 { Strike back in the center immediately. [%cal Ge7e5,Re5d4] }
  7. Nf3
  7... Nbd7 { Reinforce e5 and prepare ...Be7 and ...O-O. [%cal Gb8d7] }
  8. a4
  8... Be7 { Develop harmoniously and ready castling. [%cal Gf8e7] }
  9. Bd3
  9... O-O { Safeguard the king before opening the center. [%cal Ge8g8] }
  10. O-O
  10... exf4 { Release tension to activate the d7 knight on e5. [%cal Ge5f4,Gd7e5] }
  11. Bxf4
  11... Qb6+ { Seize the initiative with a disruptive check hitting b2. [%cal Gd8b6,Rb6b2] }
)
(6. g3 { The Fianchetto Variation: White develops positionally with Bg2 and O-O. }
  6... e5 { Grab central space and kick the d4 knight. [%cal Ge7e5,Re5d4] }
  7. Nde2
  7... Be7 { Develop calmly and prepare kingside castling. [%cal Gf8e7] }
  8. Bg2
  8... O-O { Castle safely before expanding on the queenside. [%cal Ge8g8] }
  9. O-O
  9... b5 { Claim queenside space and prepare ...Bb7. [%cal Gb7b5,Gc8b7] }
  10. h3
  10... Nbd7 { Prepare ...Nb6 or ...Nc5 with harmonious piece play. [%cal Gb8d7] }
  11. g4
  11... Bb7 { Put immediate pressure on White's e4 pawn. [%cal Gc8b7,Rb7e4] }
)
6... e5! { Claim central space and drive White's knight away from d4. [%cal Ge7e5,Re5d4] [%csl Gd4] }
7. Nb3
7... Be6 { Control d5 and prepare rapid development. [%cal Gc8e6,Ge6d5] [%csl Gd5] }
8. f3
8... Be7 { Develop smoothly and keep the option of castling or ...h5. [%cal Gf8e7] }
9. Qd2
9... O-O { Castle into safety and prepare ...Nbd7, ...b5, and ...Rc8. [%cal Ge8g8] }
10. O-O-O
10... Nbd7 { Reinforce the queenside and ready ...b5 and ...Nb6-c4 counterplay. [%cal Gb8d7,Gb7b5] }
11. g4
11... b5! { Counterattack immediately on the queenside before White's kingside storm lands. [%cal Gb7b5,Rb5b4] [%csl Gb5] }
12. g5
12... b4 { Counter-attack the c3 knight to seize dynamic tactical counterplay. [%cal Gb5b4,Rb4c3] [%csl Rc3] }
`,
    exercisesBySanPly: {
      'a6:10': {
        prompt: 'What is the main purpose of 5...a6 in the Sicilian Najdorf?',
        choices: [
          'To prevent White pieces from using b5 while preparing ...e5 and queenside expansion with ...b5',
          'To immediately trap White’s d4 knight on the next move',
          'To prepare ...Ra7 and defend the seventh rank',
        ],
        answerIndex: 0,
        explanation:
          '5...a6 takes away b5 from White’s bishop and knights, making ...e5 safe and setting up future ...b5 counterplay on the queenside.',
      },
      'e5:12': {
        prompt: 'Why does Black play 6...e5 against 6.Be3 or 6.Be2 even though it leaves d5 weak?',
        choices: [
          'It immediately wins the d4 knight',
          'It grabs central space with tempo, opens lines for Black’s pieces, and Black can control d5 with ...Be6 and ...Nbd7',
          'It forces a queen trade on d1',
        ],
        answerIndex: 1,
        explanation:
          '6...e5 kicks the d4 knight to a less active square, frees Black’s f8 bishop, and gives dynamic piece activity that compensates for the d5 square.',
      },
      'b5:22': {
        prompt: 'In the English Attack (10.O-O-O Nbd7 11.g4), why does Black immediately answer with 11...b5?',
        choices: [
          'Opposite-side castling is a race, so Black must launch fast queenside counterplay against White’s king',
          'To prepare castling queenside',
          'To stop White from playing Bg2',
        ],
        answerIndex: 0,
        explanation:
          'When White pushes g4 in opposite-side castling, passive play gets mated; 11...b5 starts the counterattack with ...b4 and ...Nb6-c4.',
      },
    },
  },
  {
    id: 'catalog-sicilian-dragon-black',
    title: 'Sicilian Defense: Dragon',
    eco: 'B70-B79',
    color: 'b',
    category: '1.e4',
    tags: ['Aggressive', 'Tactical', 'Semi-Open'],
    description:
      'Fierce kingside fianchetto Sicilian built around the g7 Dragon bishop and c-file counterplay against the Yugoslav Attack (9.Bc4 and 9.O-O-O), Classical, Levenfish, Positional 7.Be2, Fianchetto, and Moscow.',
    variations: [
      'Yugoslav Attack (9.Bc4)',
      'Yugoslav Attack (9.O-O-O)',
      'Classical Variation (6.Be2)',
      'Levenfish Attack (6.f4)',
      'Positional Be3 & Be2 (7.Be2)',
      'Fianchetto Variation (6.g3)',
      'Moscow Anti-Dragon (3.Bb5+)',
    ],
    pgn: `
[Event "Sicilian Defense: Dragon"]
[Site "Chess Lab"]

1. e4
1... c5 { Stake an asymmetrical claim to d4 right away. [%cal Gc7c5,Gc5d4] }
2. Nf3 { White heads for the Open Sicilian. }
2... d6 { Support the center and prepare ...Nf6. [%cal Gd7d6] }
3. d4 { White opens the center immediately. }
(3. Bb5+ { The Moscow Anti-Dragon: White sidesteps the Open Sicilian with check. }
  3... Bd7 { Offer a favorable trade of light-squared bishops. [%cal Gc8d7,Rd7b5] }
  4. Bxd7+
  4... Qxd7 { Recapture cleanly while leaving c6 open for the knight. [%cal Gd8d7] }
  5. c4
  5... Nc6 { Control d4 and prepare a Dragon-style kingside fianchetto. [%cal Gb8c6,Gc6d4] }
  6. Nc3
  6... Nf6 { Develop actively and eye e4. [%cal Gg8f6] }
  7. O-O
  7... g6 { Fianchetto the bishop to dominate the h8-a1 diagonal. [%cal Gg7g6,Gf8g7] }
  8. d4
  8... cxd4 { Open the c-file and activate the g7 bishop. [%cal Gc5d4] }
  9. Nxd4
  9... Bg7 { Complete the fianchetto with strong pressure on d4. [%cal Gf8g7,Gg7d4] }
)
3... cxd4 { Open the c-file for Black's heavy pieces. [%cal Gc5d4] }
4. Nxd4
4... Nf6 { Attack e4 with tempo. [%cal Gg8f6,Rf6e4] }
5. Nc3
5... g6! { The Dragon move: fianchetto the dark-squared bishop to rule the h8-a1 diagonal. [%cal Gg7g6,Gf8g7] [%csl Gg7] }
6. Be3 { The Yugoslav Attack: the sharpest test of the Dragon. }
(6. Be2 { The Classical Variation: White castles kingside and plays for positional control. }
  6... Bg7 { Unleash the Dragon bishop down the long diagonal. [%cal Gf8g7,Gg7d4] }
  7. O-O
  7... O-O { Complete kingside safety first. [%cal Ge8g8] }
  8. Be3
  8... Nc6 { Develop and increase pressure on the d4 knight. [%cal Gb8c6,Rc6d4] }
  9. Nb3
  9... Be6 { Control d5 and prepare ...Na5 or ...Rc8. [%cal Gc8e6,Ge6d5] }
  10. f4
  10... Na5 { Target the c4 outpost and challenge White's queenside. [%cal Gc6a5,Ga5c4] [%csl Gc4] }
  11. f5
  11... Bc4 { Trade off White's strong light-squared bishop and seize c4. [%cal Ge6c4,Rc4e2] }
)
(6. f4 { The Levenfish Attack: White threatens 7.e5 to disrupt Black's kingside. }
  6... Nc6! { Counteract 7.e5 by developing with central pressure. [%cal Gb8c6,Rc6d4] }
  7. Nxc6
  7... bxc6 { Reinforce d5 and open the b-file for counterplay. [%cal Gb7c6] }
  8. e5
  8... Nd7 { Step aside calmly and attack the advanced e5 pawn. [%cal Gf6d7,Rd7e5] }
  9. exd6
  9... exd6 { Open the e-file and keep the d5 square under control. [%cal Ge7d6] }
  10. Be3
  10... Bg7 { Activate the Dragon bishop with rapid development. [%cal Gf8g7] }
  11. Qd2
  11... O-O { Castle into safety with a lively, balanced middlegame. [%cal Ge8g8] }
)
(6. g3 { The Fianchetto Variation: White aims for a calm positional battle. }
  6... Bg7 { Claim the long dark-squared diagonal immediately. [%cal Gf8g7] }
  7. Bg2
  7... O-O { Castle early and prepare queenside activity. [%cal Ge8g8] }
  8. O-O
  8... Nc6 { Develop with pressure against d4. [%cal Gb8c6,Rc6d4] }
  9. Nde2
  9... Bd7 { Prepare ...Rc8 and ...Ne5-c4 counterplay. [%cal Gc8d7,Ga8c8] }
  10. h3
  10... Rc8 { Seize the half-open c-file. [%cal Ga8c8] }
  11. Re1
  11... Ne5 { Jump into the center targeting the c4 outpost. [%cal Gc6e5,Ge5c4] }
)
6... Bg7 { Activate the prized Dragon bishop aiming straight at White's queenside. [%cal Gf8g7,Gg7b2] [%csl Gb2] }
7. f3 { White builds the Yugoslav fortress before Qd2 and O-O-O. }
(7. Be2 { The Positional 7.Be2: White keeps the option of castling either side without committing to f3. }
  7... O-O { Castle quickly and stay ready for ...d5. [%cal Ge8g8] }
  8. Qd2
  8... d5! { Strike in the center immediately while White's king is still on e1. [%cal Gd6d5,Rd5e4] [%csl Gd5] }
  9. exd5
  9... Nxd5 { Open the g7 bishop's diagonal with active piece play. [%cal Gf6d5] }
  10. Nxd5
  10... Qxd5 { Centralize the queen with pressure on g2 and a2. [%cal Gd8d5] }
  11. Bf3
  11... Qc4 { Keep the queen active and disrupt White's castling plans. [%cal Gd5c4] }
)
7... O-O { Castle quickly so your rook can join the queenside attack via c8. [%cal Ge8g8] }
8. Qd2
8... Nc6 { Develop rapidly and pressure d4. [%cal Gb8c6,Rc6d4] }
9. Bc4 { The Yugoslav 9.Bc4 Main Line: White prevents ...d5 and eyes f7. }
(9. O-O-O { The Yugoslav 9.O-O-O: White castles first, allowing Black's thematic central break. }
  9... d5! { Immediately blow open the center before White can attack on the kingside. [%cal Gd6d5,Rd5e4] [%csl Gd5] }
  10. exd5
  10... Nxd5 { Activate the Dragon bishop and attack e3. [%cal Gf6d5] }
  11. Nxc6
  11... bxc6 { Restore central control and open the b-file toward White's king. [%cal Gb7c6,Ga8b8] }
  12. Bd4
  12... e5 { Drive the bishop back and seize central space. [%cal Ge7e5,Re5d4] }
  13. Bc5
  13... Be6 { Defend d5 and develop the last minor piece with strong counterplay. [%cal Gc8e6] }
)
9... Bd7 { Prepare ...Rc8 and ...Ne5-c4 without allowing Nxc6 tactics. [%cal Gc8d7,Ga8c8] }
10. O-O-O
10... Rc8! { Seize the half-open c-file directly opposite White's king — classic Dragon counterplay. [%cal Ga8c8,Rc8c3] [%csl Rc3,Rc1] }
11. Bb3
11... Ne5 { Route the knight toward the prized c4 outpost. [%cal Gc6e5,Ge5c4] [%csl Gc4] }
12. h4
12... h5 { Slow down White's kingside pawn storm before launching ...Nc4 and ...Qa5. [%cal Gh7h5] [%csl Gg4] }
`,
    exercisesBySanPly: {
      'g6:10': {
        prompt: 'What is the core strategic idea of 5...g6 in the Sicilian Dragon?',
        choices: [
          'To trade dark-squared bishops immediately on h6',
          'To fianchetto the bishop on g7 so it dominates the h8-a1 diagonal and pressures White’s queenside',
          'To push ...g5 and attack White’s kingside on move 6',
        ],
        answerIndex: 1,
        explanation:
          'The Dragon bishop on g7 exerts tremendous long-range pressure on d4, c3, and b2, fueling Black’s queenside counterattack.',
      },
      'd5:18': {
        prompt: 'When White plays 9.O-O-O instead of 9.Bc4 in the Yugoslav Attack, why is 9...d5 so strong?',
        choices: [
          'Because without Bc4 controlling d5, Black can blow open the center immediately and activate the g7 bishop',
          'It forces a queen trade on d1',
          'It immediately wins White’s c3 knight',
        ],
        answerIndex: 0,
        explanation:
          '9.Bc4 normally stops ...d5. When White omits it with 9.O-O-O, 9...d5 strikes the center at once and gives Black fierce counterplay.',
      },
      'Rc8:20': {
        prompt: 'Why is 10...Rc8 such an important move against the Yugoslav Attack (10.O-O-O)?',
        choices: [
          'It places the rook on the half-open c-file aimed directly at White’s castled king and c3 knight',
          'It prepares to castle queenside',
          'It threatens to win the a2 pawn on the next move',
        ],
        answerIndex: 0,
        explanation:
          'Opposite-side castling is a race; ...Rc8 activates Black’s rook on the c-file, setting up ...Ne5-c4 and classic ...Rxc3 exchange sacrifices.',
      },
    },
  },
  {
    id: 'catalog-french-black',
    title: 'French Defense',
    eco: 'C00-C19',
    color: 'b',
    category: '1.e4',
    tags: ['Solid', 'Positional', 'Semi-Open', 'Closed'],
    description:
      'Rock-solid counterattacking defense against 1.e4 that undermines White’s center with ...d5 and ...c5 across the Winawer, Advance, Milner-Barry Gambit, Tarrasch, Exchange, King’s Indian Attack, and Two Knights.',
    variations: [
      'Winawer Main Line (3.Nc3 Bb4)',
      'Winawer Positional (4.exd5)',
      'Advance Main Line (3.e5)',
      'Milner-Barry Gambit (6.Bd3)',
      'Tarrasch Variation (3.Nd2)',
      'Exchange Variation (3.exd5)',
      'King’s Indian Attack (2.d3)',
      'Two Knights Variation (2.Nf3)',
    ],
    pgn: `
[Event "French Defense"]
[Site "Chess Lab"]

1. e4
1... e6 { Prepare a well-supported ...d5 strike in the center. [%cal Ge7e6,Gd7d5] [%csl Gd5] }
2. d4 { White claims the full center with d4 and e4. }
(2. d3 { The King's Indian Attack: White sidesteps main French lines for a slow kingside buildup. }
  2... d5 { Seize the center immediately. [%cal Gd7d5] }
  3. Nd2
  3... Nf6 { Develop with pressure on e4. [%cal Gg8f6] }
  4. Ngf3
  4... c5 { Claim queenside space and challenge d4. [%cal Gc7c5] }
  5. g3
  5... Nc6 { Develop harmoniously toward the center. [%cal Gb8c6] }
  6. Bg2
  6... Be7 { Prepare kingside castling before launching queenside play. [%cal Gf8e7] }
  7. O-O
  7... O-O { Tuck the king away safely. [%cal Ge8g8] }
  8. Re1
  8... b5 { Expand on the queenside to generate fast counterplay. [%cal Gb7b5] }
  9. e5
  9... Nd7 { Reroute smoothly to support ...a5, ...b4, and ...c4. [%cal Gf6d7] }
)
(2. Nf3 { The Two Knights French: White delays d4 to avoid the Winawer pin. }
  2... d5 { Challenge e4 immediately. [%cal Gd7d5,Rd5e4] }
  3. Nc3
  3... Nf6 { Pressure e4 and provoke e5. [%cal Gg8f6,Rf6e4] }
  4. e5
  4... Nfd7 { Step back cleanly to prepare the thematic ...c5 and ...f6 breaks. [%cal Gf6d7,Gc7c5] }
  5. d4
  5... c5 { Attack the d4 base of White's pawn chain. [%cal Gc7c5,Rc5d4] }
  6. dxc5
  6... Nc6 { Develop and target both c5 and e5. [%cal Gb8c6,Rc6e5] }
  7. Bf4
  7... Bxc5 { Recover the pawn with active piece development. [%cal Gf8c5] }
  8. Bd3
  8... f6! { Undermine White's e5 spearhead immediately. [%cal Gf7f6,Rf6e5] [%csl Re5] }
  9. exf6
  9... Nxf6 { Activate the knight with a healthy central structure. [%cal Gd7f6] }
)
2... d5 { Immediately challenge White's e4 pawn. [%cal Gd7d5,Rd5e4] [%csl Re4] }
3. Nc3 { The Classical / Winawer challenge: White defends e4 with the knight. }
(3. e5 { The Advance Variation: White locks the center and claims kingside space. }
  3... c5! { Strike the base of White's d4-e5 pawn chain right away. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
  4. c3
  4... Nc6 { Pile pressure onto d4. [%cal Gb8c6,Rc6d4] }
  5. Nf3
  5... Qb6 { Add a third attacker to d4 and eye the b2 pawn. [%cal Gd8b6,Rb6d4,Rb6b2] [%csl Rd4] }
  6. a3 { White prepares b4 to gain queenside space. }
  (6. Bd3 { The Milner-Barry Gambit: White sacrifices the d4 pawn for rapid development. }
    6... cxd4 { Open the center before taking the gambit pawn. [%cal Gc5d4] }
    7. cxd4
    7... Bd7 { Defend against Bb5+ tactics before capturing on d4. [%cal Gc8d7] }
    8. O-O
    8... Nxd4 { Accept the central pawn safely now that the pin is neutralized. [%cal Gc6d4] }
    9. Nxd4
    9... Qxd4 { Grab the pawn cleanly with an active queen. [%cal Gb6d4] }
    10. Nc3
    10... a6 { Prevent Nb5 and prepare ...Ne7-c6 to consolidate the extra pawn. [%cal Ga7a6] }
    11. Qe2
    11... Ne7 { Develop smoothly and prepare ...Nc6 to challenge e5. [%cal Gg8e7,Ge7c6] }
  )
  6... c4 { Clamp down on the queenside and restrict White's light-squared bishop. [%cal Gc5c4] }
  7. Nbd2
  7... Na5 { Cement control over the b3 outpost. [%cal Gc6a5,Ga5b3] }
  8. Be2
  8... Bd7 { Prepare ...Ne7 and ...O-O-O or ...Be7. [%cal Gc8d7] }
  9. O-O
  9... Ne7 { Reroute the knight flexibly to c8 or f5. [%cal Gg8e7] }
  10. Re1
  10... Qc7 { Free the b6 square and reinforce the e5/c4 complex. [%cal Gb6c7] }
)
(3. Nd2 { The Tarrasch Variation: White avoids the Winawer pin while keeping c3 available. }
  3... Nf6 { Put immediate pressure on e4. [%cal Gg8f6,Rf6e4] }
  4. e5
  4... Nfd7 { Step back cleanly to support the thematic ...c5 and ...f6 breaks. [%cal Gf6d7,Gc7c5] }
  5. Bd3
  5... c5 { Attack the d4 base of White's center. [%cal Gc7c5,Rc5d4] }
  6. c3
  6... Nc6 { Develop and increase pressure on d4. [%cal Gb8c6,Rc6d4] }
  7. Ne2
  7... cxd4 { Open the c-file before attacking the center again. [%cal Gc5d4] }
  8. cxd4
  8... f6! { Undermine the e5 spearhead while White's pieces are still coordinating. [%cal Gf7f6,Rf6e5] [%csl Re5] }
  9. exf6
  9... Nxf6 { Recapture actively with open lines for both bishops and rooks. [%cal Gd7f6] }
  10. O-O
  10... Bd6 { Aim at h2 and prepare kingside castling. [%cal Gf8d6] }
)
(3. exd5 { The Exchange Variation: symmetrical pawn structure with open e-file. }
  3... exd5 { Recapture symmetrically, freeing the c8 bishop. [%cal Ge6d5] }
  4. Nf3
  4... Nf6 { Develop naturally and control e4. [%cal Gg8f6] }
  5. Bd3
  5... Bd6 { Place the bishop on its most active diagonal. [%cal Gf8d6] }
  6. O-O
  6... O-O { Equalize comfortably with healthy piece play. [%cal Ge8g8] }
  7. Bg5
  7... Bg4 { Mirror White's active pin and contest the center. [%cal Gc8g4,Rg4f3] }
  8. Nbd2
  8... Nbd7 { Complete minor-piece development smoothly. [%cal Gb8d7] }
  9. c3
  9... c6 { Solidify d5 and prepare ...Qc7 and ...Rfe8. [%cal Gc7c6] }
  10. Qc2
  10... Qc7 { Connect the rooks and contest the b8-h2 diagonal. [%cal Gd8c7] }
)
3... Bb4! { The Winawer Variation: pin the c3 knight to neutralize its defense of e4. [%cal Gf8b4,Rb4c3] [%csl Rc3,Re4] }
4. e5 { White gains space and accepts the Winawer structural battle. }
(4. exd5 { The Winawer Positional Exchange: White relieves tension early. }
  4... exd5 { Free the c8 bishop with easy development. [%cal Ge6d5] }
  5. Bd3
  5... Nc6 { Attack d4 and develop actively. [%cal Gb8c6,Rc6d4] }
  6. Nge2
  6... Nge7 { Prepare ...Bf5 to trade off White's strong d3 bishop. [%cal Gg8e7,Gc8f5] }
  7. O-O
  7... Bf5 { Challenge White's best minor piece immediately. [%cal Gc8f5,Rf5d3] }
  8. Bxf5
  8... Nxf5 { Recapture with a well-placed knight eyeing d4. [%cal Ge7f5] }
  9. Qd3
  9... Qd7 { Protect f5 and prepare ...O-O-O or ...O-O. [%cal Gd8d7] }
)
4... c5! { Immediately attack the base of White's central pawn chain. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
5. a3
5... Bxc3+ { Double White's c-pawns in exchange for the dark-squared bishop. [%cal Gb4c3] }
6. bxc3
6... Ne7 { Route the knight flexibly to c6 or f5 without blocking the f-pawn. [%cal Gg8e7] }
7. Qg4
7... Qc7 { Defend g7 indirectly (8.Qxg7 runs into ...Rg8 and ...cxd4) while pressuring c3 and e5. [%cal Gd8c7,Rc7c3,Rc7e5] }
8. Qxg7
8... Rg8 { Seize the g-file with tempo against White's queen. [%cal Gh8g8,Rg8g7] }
9. Qxh7
9... cxd4 { Open the c-file and attack c3 immediately. [%cal Gc5d4,Rd4c3] }
10. Ne2
10... Nbc6 { Develop with tempo against the e5 pawn. [%cal Gb8c6,Rc6e5] }
11. f4
11... Bd7 { Prepare ...O-O-O and fierce counterplay against White's uncastled king. [%cal Gc8d7,Ge8c8] }
`,
    exercisesBySanPly: {
      'Bb4:6': {
        prompt: 'What is the main point of 3...Bb4 in the Winawer French?',
        choices: [
          'To trade bishops on d2',
          'To pin the c3 knight defending e4, forcing White to clarify the center or accept doubled c-pawns',
          'To immediately win the a2 pawn',
        ],
        answerIndex: 1,
        explanation:
          '3...Bb4 undermines e4 by pinning c3, inviting 4.e5 c5 where Black attacks d4 and creates sharp structural imbalances.',
      },
      'c5:8': {
        prompt: 'Why does Black play ...c5 so early in both the Winawer and Advance French?',
        choices: [
          'To attack the d4 base of White’s central pawn chain and create queenside counterplay',
          'To prevent White from castling kingside',
          'To open the h-file for Black’s rook',
        ],
        answerIndex: 0,
        explanation:
          'In the French Defense, ...c5 is the essential pawn break that puts White’s d4-e5 chain under constant pressure.',
      },
      'f6:16': {
        prompt: 'In the Tarrasch French (3.Nd2 Nf6 4.e5 Nfd7 ... 8.cxd4), why is 8...f6 the key follow-up?',
        choices: [
          'It attacks the e5 spearhead of White’s center and opens the f-file for Black’s rook',
          'It traps White’s d3 bishop immediately',
          'It prepares castling queenside on the next move',
        ],
        answerIndex: 0,
        explanation:
          'After attacking d4 with ...c5, Black hits the front of White’s chain with ...f6 to break up White’s space advantage and activate the f8 rook.',
      },
    },
  },
  {
    id: 'catalog-caro-kann-black',
    title: 'Caro-Kann Defense',
    eco: 'B10-B19',
    color: 'b',
    category: '1.e4',
    tags: ['Solid', 'Positional', 'Semi-Open'],
    description:
      'Ultra-reliable 1...c6 defense that supports ...d5 without trapping the c8 bishop, covering the Classical, Advance Short & Tal, Exchange, Panov-Botvinnik, Fantasy, Two Knights, and 3.Nd2.',
    variations: [
      'Classical Main Line (3.Nc3 dxe4 4.Nxe4 Bf5)',
      'Advance Short Variation (3.e5 Bf5 4.Nf3)',
      'Advance Tal Variation (3.e5 Bf5 4.h4)',
      'Exchange Variation (3.exd5)',
      'Panov-Botvinnik Attack (4.c4)',
      'Fantasy Variation (3.f3)',
      'Two Knights Attack (2.Nc3 d5 3.Nf3)',
      'Classical 3.Nd2 Sideline (6.Nf3)',
    ],
    pgn: `
[Event "Caro-Kann Defense"]
[Site "Chess Lab"]

1. e4
1... c6 { Prepare ...d5 while keeping the c8-h3 diagonal open for your light-squared bishop. [%cal Gc7c6,Gd7d5] [%csl Gd5] }
2. d4 { White builds a classical two-pawn center. }
(2. Nc3 { The Two Knights Attack: White develops knights first to sidestep main d4 theory. }
  2... d5 { Claim your share of the center immediately. [%cal Gd7d5,Rd5e4] }
  3. Nf3
  3... Bg4! { Pin the f3 knight before closing the pawn chain with ...e6. [%cal Gc8g4,Rg4f3] [%csl Gg4] }
  4. h3
  4... Bxf3 { Trade the bishop for the knight to leave a rock-solid dark-square structure. [%cal Gg4f3] }
  5. Qxf3
  5... e6 { Solidify d5 and open the f8 bishop's diagonal. [%cal Ge7e6] }
  6. d3
  6... Nf6 { Develop naturally and control e4. [%cal Gg8f6] }
  7. Be2
  7... Nbd7 { Prepare ...Bd6 and ...O-O with a harmonious setup. [%cal Gb8d7] }
  8. O-O
  8... Bd6 { Place the bishop actively pointing at h2. [%cal Gf8d6] }
  9. d4
  9... dxe4 { Open the position now that Black is fully developed. [%cal Gd5e4] }
  10. Nxe4
  10... Nxe4 { Simplify into an equal, comfortable middlegame. [%cal Gf6e4] }
)
2... d5 { Challenge White's central e4 pawn with solid pawn backing. [%cal Gd7d5,Rd5e4] }
3. Nc3 { The Classical Variation: White defends e4 naturally. }
(3. e5 { The Advance Variation: White grabs space on the kingside. }
  3... Bf5! { Develop the light-squared bishop outside the pawn chain before playing ...e6. [%cal Gc8f5] [%csl Gf5] }
  4. Nf3 { The Short Variation: White develops smoothly and aims for a quiet edge. }
  (4. h4 { The Tal Variation: White immediately tries to harass the f5 bishop. }
    4... h5! { Stop g4 and carve out a permanent outpost for the light-squared bishop. [%cal Gh7h5] [%csl Gg4] }
    5. Bd3
    5... Bxd3 { Trade off White's active light-squared bishop cleanly. [%cal Gf5d3] }
    6. Qxd3
    6... e6 { Lock in a resilient dark-square chain. [%cal Ge7e6] }
    7. Bg5
    7... Qa5+ { Step out with check and prepare ...Qa6 to trade queens. [%cal Gd8a5] }
    8. Nd2
    8... Qa6 { Offer a favorable queen exchange that neutralizes White's initiative. [%cal Ga5a6,Ra6d3] }
    9. Qxa6
    9... Nxa6 { Develop the knight and prepare ...c5. [%cal Gb8a6,Gc6c5] }
    10. Ngf3
    10... c5 { Strike White's d4 base in a comfortable endgame. [%cal Gc6c5,Rc5d4] }
  )
  4... e6 { Lock in a rock-solid dark-square chain now that the c8 bishop is active. [%cal Ge7e6] }
  5. Be2
  5... c5! { Undermine White's d4-e5 center at once. [%cal Gc6c5,Rc5d4] [%csl Rd4] }
  6. Be3
  6... cxd4 { Clarify the center before White can stabilize d4. [%cal Gc5d4] }
  7. Nxd4
  7... Ne7 { Reroute the knight to c6 to pressure e5 and d4. [%cal Gg8e7,Ge7c6] }
  8. O-O
  8... Nbc6 { Increase pressure on the center and challenge d4. [%cal Gb8c6,Rc6d4] }
  9. Bb5
  9... a6 { Put the question to White's bishop right away. [%cal Ga7a6,Ra6b5] }
  10. Bxc6+
  10... Nxc6 { Recapture with active piece play and pressure on e5. [%cal Ge7c6] }
)
(3. exd5 { The Exchange Variation: White clarifies the center early. }
  3... cxd5 { Recapture symmetrically with an open c-file. [%cal Gc6d5] }
  4. Bd3 { White develops classically for a Carlsbad middlegame. }
  (4. c4 { The Panov-Botvinnik Attack: White plays for an isolated queen's pawn (IQP) initiative. }
    4... Nf6 { Control d5 and develop rapidly. [%cal Gg8f6,Gf6d5] }
    5. Nc3
    5... Nc6 { Pile pressure onto White's d4 pawn. [%cal Gb8c6,Rc6d4] }
    6. Bg5
    6... e6 { Solidify d5 and open the f8 bishop's diagonal. [%cal Ge7e6] }
    7. Nf3
    7... Be7 { Break the pin and prepare castling. [%cal Gf8e7] }
    8. c5
    8... O-O { Castle safely before undermining White's queenside with ...b6 or ...Ne4. [%cal Ge8g8] }
    9. Bb5
    9... Ne4! { Seize the central outpost and force favorable exchanges. [%cal Gf6e4] [%csl Ge4] }
    10. Bxe7
    10... Qxe7 { Connect the rooks with a strong central foothold. [%cal Gd8e7] }
  )
  4... Nc6 { Develop with immediate pressure against d4. [%cal Gb8c6,Rc6d4] }
  5. c3
  5... Nf6 { Control e4 and prepare ...Bg4 or ...Qc7. [%cal Gg8f6] }
  6. Bf4
  6... Bg4 { Develop actively with tempo against the queen or f3. [%cal Gc8g4] }
  7. Qb3
  7... Qd7 { Defend b7 cleanly and prepare ...e6 and ...Bd6. [%cal Gd8d7,Gd7b7] }
  8. Nd2
  8... e6 { Solidify the center and prepare to trade dark-squared bishops. [%cal Ge7e6] }
  9. Ngf3
  9... Bd6 { Challenge White's active f4 bishop directly. [%cal Gf8d6,Rd6f4] }
  10. Bxd6
  10... Qxd6 { Equalize effortlessly with healthy queenside minority-attack prospects. [%cal Gd7d6] }
)
(3. f3 { The Fantasy Variation: White reinforces e4 with a pawn to keep a broad center. }
  3... dxe4 { Open the center immediately to punish the weakened e1-h4 diagonal. [%cal Gd5e4] }
  4. fxe4
  4... e5! { Strike back in the center before White can consolidate. [%cal Ge7e5,Re5d4] [%csl Rd4] }
  5. Nf3
  5... exd4 { Win central space and liquidate White's pawn duo. [%cal Ge5d4] }
  6. Bc4
  6... Be6 { Neutralize White's dangerous c4 bishop right away. [%cal Gc8e6,Re6c4] }
  7. Bxe6
  7... fxe6 { Open the f-file and keep control over d5. [%cal Gf7e6] }
  8. O-O
  8... Nf6 { Develop and defend d5 while preparing ...Bc5 or ...Qd7. [%cal Gg8f6] }
  9. Ng5
  9... e5 { Push the e-pawn to safety and claim central space. [%cal Ge6e5] }
  10. Nd2
  10... Qd7 { Defend e6/f7 squares and prepare ...Na6 and ...O-O-O. [%cal Gd8d7] }
)
3... dxe4 { Trade in the center to clear lines for active piece play. [%cal Gd5e4] }
4. Nxe4
4... Bf5! { The Classical signature: develop the bishop with tempo before closing the chain with ...e6. [%cal Gc8f5,Rf5e4] [%csl Gf5] }
5. Ng3
5... Bg6 { Tuck the bishop onto the active h7-b1 diagonal. [%cal Gf5g6] }
6. h4 { White immediately tries to gain kingside space and harass the g6 bishop. }
(6. Nf3 { The Classical 6.Nf3 Sideline: White develops calmly before pushing h4. }
  6... Nd7 { Cover e5 so White cannot jump in with Ne5. [%cal Gb8d7,Gd7e5] }
  7. Bc4
  7... e6 { Blunt the c4 bishop and open the f8 diagonal. [%cal Ge7e6] }
  8. O-O
  8... Ngf6 { Develop smoothly and prepare ...Bd6 and ...O-O. [%cal Gg8f6] }
  9. Re1
  9... Bd6 { Activate the bishop with a rock-solid, harmonious position. [%cal Gf8d6] }
)
6... h6 { Create the h7 retreat square so the g6 bishop cannot be trapped by h5. [%cal Gh7h6,Gg6h7] [%csl Gh7] }
7. Nf3
7... Nd7 { Cover e5 and prepare ...Ngf6, ...e6, and ...Be7 with a rock-solid position. [%cal Gb8d7,Gd7e5] }
8. h5
8... Bh7 { Drop back to the safe h7 perch where the bishop stays useful. [%cal Gg6h7] }
9. Bd3
9... Bxd3 { Trade off White's good light-squared bishop. [%cal Gh7d3] }
10. Qxd3
10... e6 { Solidify the center and free the f8 bishop. [%cal Ge7e6] }
11. Bf4
11... Qa5+ { Disrupt White's coordination with an active check before developing ...Ngf6. [%cal Gd8a5] }
12. Bd2
12... Bb4 { Force another favorable trade and ease any cramp. [%cal Gf8b4,Rb4d2] }
`,
    exercisesBySanPly: {
      'Bf5:8': {
        prompt: 'Why is 4...Bf5 the key move of the Classical Caro-Kann?',
        choices: [
          'It develops the light-squared bishop actively outside the pawn chain before Black plays ...e6',
          'It immediately wins the c2 pawn',
          'It forces White to castle queenside',
        ],
        answerIndex: 0,
        explanation:
          'Unlike the French Defense where the c8 bishop can be hemmed in by ...e6, the Caro-Kann brings it out to f5 first with tempo.',
      },
      'c5:10': {
        prompt: 'In the Advance Caro-Kann (3.e5 Bf5 4.Nf3 e6 5.Be2), why does Black play 5...c5?',
        choices: [
          'To open the h-file for the rook',
          'To challenge White’s d4 pawn and create active queenside counterplay',
          'To trap White’s light-squared bishop',
        ],
        answerIndex: 1,
        explanation:
          '5...c5 strikes at the base of White’s pawn chain on d4, preventing White from peacefully consolidating a space advantage.',
      },
      'e5:8': {
        prompt: 'Against the Fantasy Variation (3.f3 dxe4 4.fxe4), why does Black immediately strike with 4...e5?',
        choices: [
          'To challenge White’s center right away while White’s kingside and e1-h4 diagonal are weakened by f3',
          'To immediately win White’s h1 rook',
          'To prepare ...f6 on move 5',
        ],
        answerIndex: 0,
        explanation:
          'Pushing f3 weakens White’s dark squares and slows development; 4...e5 prevents White from building an unchallenged pawn center.',
      },
    },
  },
  {
    id: 'catalog-petroff-black',
    title: 'Petroff Defense',
    eco: 'C42-C43',
    color: 'b',
    category: '1.e4',
    tags: ['Solid', 'Positional', 'Open'],
    description:
      'Disciplined counterattacking reply to 2.Nf3 that avoids the Ruy Lopez and Italian Game, covering the Classical, Nimzowitsch Attack, 5.Qe2 Endgame, Cochrane Gambit, Steinitz Attack, Three Knights, and Italian Hybrid.',
    variations: [
      'Classical Main Line (3.Nxe5 d6 4.Nf3 Nxe4 5.d4)',
      'Nimzowitsch Attack (5.Nc3)',
      '5.Qe2 Endgame Line',
      'Cochrane Gambit (4.Nxf7)',
      'Steinitz Attack (3.d4)',
      'Three Knights (3.Nc3)',
      'Italian Hybrid (3.Bc4)',
    ],
    pgn: `
[Event "Petroff Defense"]
[Site "Chess Lab"]

1. e4
1... e5 { Claim an equal share of the center. [%cal Ge7e5] }
2. Nf3
2... Nf6! { Counterattack e4 instead of passively defending e5. [%cal Gg8f6,Rf6e4] [%csl Re4] }
3. Nxe5 { The Classical Petroff: White grabs the e5 pawn. }
(3. d4 { The Steinitz Attack: White immediately opens the center. }
  3... Nxe4 { Take the central pawn while staying active. [%cal Gf6e4] }
  4. Bd3
  4... d5 { Anchor the e4 knight solidly in the center. [%cal Gd7d5,Gd5e4] [%csl Ge4] }
  5. Nxe5
  5... Nd7 { Challenge White's outpost on e5 right away. [%cal Gb8d7,Rd7e5] }
  6. Nxd7
  6... Bxd7 { Develop with a clean, balanced structure. [%cal Gc8d7] }
  7. O-O
  7... Bd6 { Aim the bishop at h2 and prepare kingside castling. [%cal Gf8d6] }
  8. c4
  8... c6 { Reinforce d5 firmly before castling. [%cal Gc7c6,Gc6d5] }
  9. Nc3
  9... Nxc3 { Trade knights to eliminate any central pressure. [%cal Ge4c3] }
  10. bxc3
  10... O-O { Castle into safety with a completely equal game. [%cal Ge8g8] }
)
(3. Nc3 { The Petroff Three Knights: White defends e4 and invites a Four Knights. }
  3... Bb4! { Keep the Petroff spirit alive by pressuring the c3 defender of e4. [%cal Gf8b4,Rb4c3] }
  4. Nxe5
  4... O-O { Castle immediately so ...Re8 wins the e4 pawn back with interest. [%cal Ge8g8,Gf8e8] }
  5. Nd3
  5... Bxc3 { Damage White's structure before reclaiming the e4 pawn. [%cal Gb4c3] }
  6. dxc3
  6... Nxe4 { Regain the pawn with active piece play and an easy game. [%cal Gf6e4] }
  7. Be2
  7... d5 { Claim central space and open the c8 bishop's diagonal. [%cal Gd7d5] }
  8. O-O
  8... Nc6 { Develop naturally and prepare ...Bf5 or ...Re8. [%cal Gb8c6] }
  9. Re1
  9... Bf5 { Complete minor-piece development on active squares. [%cal Gc8f5] }
)
(3. Bc4 { The Italian Hybrid / Boden-Kieseritzky: White offers e4 for rapid kingside play. }
  3... Nxe4! { Accept the central pawn cleanly. [%cal Gf6e4] }
  4. Nc3
  4... Nxc3 { Avoid complications and simplify White's attacking pieces. [%cal Ge4c3] }
  5. dxc3
  5... f6! { Blunt the g5 square and solidly defend the e5 pawn. [%cal Gf7f6,Gf6e5] [%csl Ge5] }
  6. O-O
  6... Nc6 { Develop rapidly and prepare ...Qe7 or ...d6. [%cal Gb8c6] }
  7. Nh4
  7... g6 { Block Qh5+ and keep the kingside safe. [%cal Gg7g6] }
  8. f4
  8... Qe7 { Shield the e-file and prepare ...d6 and ...Be6. [%cal Gd8e7] }
  9. f5
  9... Qg7 { Defend g6 calmly while keeping the extra pawn. [%cal Ge7g7] }
)
3... d6! { Crucial finesse: kick the e5 knight BEFORE capturing on e4 (3...Nxe4? 4.Qe2! is unpleasant). [%cal Gd7d6,Rd6e5] [%csl Re5] }
4. Nf3 { White retreats safely to f3. }
(4. Nxf7 { The Cochrane Gambit: White sacrifices a knight for two pawns and an exposed Black king. }
  4... Kxf7! { Accept the piece; Black's king will tuck safely back to f7 or e8 after consolidating. [%cal Ge8f7] [%csl Gf7] }
  5. Nc3
  5... c5 { Take control of d4 and create breathing room in the center. [%cal Gc7c5] }
  6. Bc4+
  6... Be6 { Immediately challenge White's dangerous c4 bishop. [%cal Gc8e6,Re6c4] }
  7. Bxe6+
  7... Kxe6 { Recapture calmly; the king is safe once the center is stabilized. [%cal Gf7e6] }
  8. d4
  8... Kf7 { Step back to safety off the open e-file. [%cal Ge6f7] }
  9. dxc5
  9... Nc6 { Develop with active control over the d4 and e5 squares. [%cal Gb8c6] }
  10. cxd6
  10... Bxd6 { Complete development with an extra piece for two pawns. [%cal Gf8d6] }
)
4... Nxe4 { Now restore material equality cleanly with a strong central knight. [%cal Gf6e4] [%csl Ge4] }
5. d4 { White claims the center and prepares Bd3 and O-O. }
(5. Nc3 { The Nimzowitsch Attack: White aims for O-O-O and sharp opposite-side castling. }
  5... Nxc3 { Trade immediately to keep the structure clean. [%cal Ge4c3] }
  6. dxc3
  6... Be7 { Develop smoothly and shield the e-file. [%cal Gf8e7] }
  7. Be3
  7... O-O { Castle early before White's kingside attack can begin. [%cal Ge8g8] }
  8. Qd2
  8... Nd7 { Reroute the knight to e5 or c5 to contest the center. [%cal Gb8d7,Gd7e5] }
  9. O-O-O
  9... Ne5 { Occupy the central outpost and challenge White's pieces. [%cal Gd7e5] }
  10. Be2
  10... Re8 { Activate the rook along the half-open e-file. [%cal Gf8e8] }
)
(5. Qe2 { The 5.Qe2 Endgame Line: White steers straight into a technical queenless middlegame. }
  5... Qe7 { Mirror White's queen to break the pin cleanly. [%cal Gd8e7] }
  6. d3
  6... Nf6 { Step back safely; the queen trade is inevitable. [%cal Ge4f6] }
  7. Bg5
  7... Qxe2+ { Trade queens and step into a rock-solid endgame. [%cal Ge7e2] }
  8. Bxe2
  8... Be7 { Break the pin and prepare kingside castling. [%cal Gf8e7] }
  9. Nc3
  9... c6 { Control d5 and b5 while preparing ...Na6-c7. [%cal Gc7c6] }
  10. O-O-O
  10... Na6 { Develop harmoniously with complete equality. [%cal Gb8a6] }
)
5... d5 { Cement the e4 knight in the center. [%cal Gd6d5,Gd5e4] }
6. Bd3
6... Nc6 { Develop actively and prepare ...Be7 or ...Bg4. [%cal Gb8c6] }
7. O-O
7... Be7 { Shield the e-file and prepare kingside castling. [%cal Gf8e7] }
8. c4
8... Nb4 { Harass White's strong d3 bishop and fight for active equality. [%cal Gc6b4,Rb4d3] }
9. Be2
9... O-O { Castle safely with full control of the center. [%cal Ge8g8] }
10. Nc3
10... Bf5 { Activate the light-squared bishop on a commanding diagonal. [%cal Gc8f5] }
11. a3
11... Nxc3 { Liquidate the central tension into a comfortable, balanced middlegame. [%cal Ge4c3] }
`,
    exercisesBySanPly: {
      'd6:6': {
        prompt: 'After 1.e4 e5 2.Nf3 Nf6 3.Nxe5, why MUST Black play 3...d6 before capturing on e4?',
        choices: [
          'Because 3...Nxe4? runs into 4.Qe2!, winning material or forcing a passive position',
          'Because 3...Nxe4 is illegal',
          'Because Black wants to play ...Bg4 on move 4',
        ],
        answerIndex: 0,
        explanation:
          '3...d6 drives the White knight off e5 first. If Black plays 3...Nxe4? immediately, 4.Qe2 pins the knight to the e-file (4...Qe7 5.Qxe4 d6 leaves White ahead).',
      },
      'Nxe4:8': {
        prompt: 'After 3...d6 4.Nf3, what is Black’s plan following 4...Nxe4?',
        choices: [
          'Retreat the knight to f6 immediately',
          'Anchor the e4 knight with ...d5 and develop smoothly with ...Nc6, ...Be7, and ...O-O',
          'Sacrifice the knight on f2',
        ],
        answerIndex: 1,
        explanation:
          'Supporting the e4 knight with ...d5 gives Black a rock-solid central foothold and rapid, harmonious development.',
      },
      'Kxf7:8': {
        prompt: 'When White tries the Cochrane Gambit (4.Nxf7), how should Black respond?',
        choices: [
          'Accept the knight with 4...Kxf7, trade White’s active c4 bishop with ...Be6, and consolidate the extra piece',
          'Decline the knight and play 4...Qe7',
          'Play 4...Nxe4 immediately',
        ],
        answerIndex: 0,
        explanation:
          'The Cochrane Gambit is unsound against accurate defense: taking on f7, challenging Bc4 with ...Be6, and tucking the king back leaves Black clearly better.',
      },
    },
  },
  {
    id: 'catalog-scandinavian-black',
    title: 'Scandinavian Defense',
    eco: 'B01',
    color: 'b',
    category: '1.e4',
    tags: ['Solid', 'Tactical', 'Semi-Open'],
    description:
      'Direct, practical 1...d5 defense that immediately challenges White’s e4 pawn, covering the Main Line 3.Nc3 Qa5, Early 5.Bc4, Modern 3.Nf3, Center Push 3.d4, 2.Nc3 Declined, 2.e5 Advance, and Blackmar-Diemer 2.d4.',
    variations: [
      'Main Line (3.Nc3 Qa5 4.d4)',
      'Early Bc4 Attack (5.Bc4)',
      'Modern Knight (3.Nf3)',
      'Center Push (3.d4)',
      '2.Nc3 Declined',
      'Advance Sideline (2.e5)',
      'Blackmar-Diemer Gambit (2.d4)',
    ],
    pgn: `
[Event "Scandinavian Defense"]
[Site "Chess Lab"]

1. e4
1... d5 { Immediately challenge e4 and steer the game into clear structural waters. [%cal Gd7d5,Rd5e4] [%csl Re4] }
2. exd5 { White accepts the challenge and opens the center. }
(2. Nc3 { White declines the trade and defends e4. }
  2... d4 { Gain space with tempo against the c3 knight. [%cal Gd5d4,Rd4c3] }
  3. Nce2
  3... e5 { Claim a strong central foothold. [%cal Ge7e5] }
  4. Ng3
  4... Nf6 { Develop naturally with an easy space advantage. [%cal Gg8f6] }
  5. Bc4
  5... Bd6 { Defend e5 and prepare kingside castling. [%cal Gf8d6] }
  6. d3
  6... O-O { Castle safely with a comfortable, active setup. [%cal Ge8g8] }
  7. Nf3
  7... Nc6 { Develop toward the center and prepare ...Na5. [%cal Gb8c6] }
  8. O-O
  8... Na5 { Target White's active c4 bishop. [%cal Gc6a5,Ra5c4] }
)
(2. e5 { The Advance Sideline: White closes the center like a French without ...e6. }
  2... c5! { Immediately grab queenside space before closing the bishop in. [%cal Gc7c5] }
  3. Nf3
  3... Nc6 { Develop with control of d4 and e5. [%cal Gb8c6] }
  4. Bb5
  4... Bg4 { Develop the light-squared bishop actively outside the pawn chain. [%cal Gc8g4,Rg4f3] }
  5. O-O
  5... e6 { Lock in a superior French structure with an active c8 bishop. [%cal Ge7e6] }
  6. h3
  6... Bh5 { Maintain the pin on the f3 knight. [%cal Gg4h5] }
  7. d3
  7... Ne7 { Route the knight cleanly to c6 or g6. [%cal Gg8e7] }
  8. Re1
  8... Qc7 { Pressure e5 and prepare ...a6 and ...O-O-O or ...Be7. [%cal Gd8c7] }
)
(2. d4 { The Blackmar-Diemer Gambit: White offers the e4 pawn for open lines. }
  2... dxe4 { Accept the central pawn cleanly. [%cal Gd5e4] }
  3. Nc3
  3... Nf6 { Develop and defend e4 immediately. [%cal Gg8f6,Gf6e4] }
  4. f3
  4... Bf5 { Develop the bishop outside the pawn chain before playing ...e6. [%cal Gc8f5] }
  5. fxe4
  5... Nxe4 { Keep the extra pawn and challenge White's c3 knight. [%cal Gf6e4] }
  6. Qf3
  6... Nd6 { Retreat safely while defending b7 and f5. [%cal Ge4d6] }
  7. Bf4
  7... e6 { Solidify the center and prepare ...Be7 and ...O-O. [%cal Ge7e6] }
  8. O-O-O
  8... Be7 { Complete kingside development with a healthy extra pawn. [%cal Gf8e7] }
)
2... Qxd5 { Recapture centrally; Black's queen will soon find a safe home while the c8 bishop develops freely. [%cal Gd8d5] }
3. Nc3 { The main test: White develops with tempo against the queen. }
(3. Nf3 { White develops first before deciding on c4 or Nc3. }
  3... Bg4 { Pin the f3 knight immediately and prepare queenside castling. [%cal Gc8g4,Rg4f3] }
  4. Be2
  4... Nc6 { Develop rapidly toward queenside castling. [%cal Gb8c6] }
  5. d4
  5... O-O-O { Castle into active play with immediate pressure down the d-file. [%cal Ge8c8,Gd8d4] }
  6. c4
  6... Qf5 { Sidestep with activity against d4 and c2. [%cal Gd5f5] }
  7. Be3
  7... Bxf3 { Remove the defender of d4 to win a central pawn tactically. [%cal Gg4f3] }
  8. Bxf3
  8... Nxd4! { Exploit the d-file pin to grab the d4 pawn. [%cal Gc6d4] [%csl Gd4] }
  9. Bxd4
  9... Qe6+ { Recover the bishop with check on the next move. [%cal Gf5e6] }
  10. Kf1
  10... Qxc4+ { Win material with a crushing initiative. [%cal Ge6c4] }
)
(3. d4 { White grabs the center without attacking the queen first. }
  3... e5! { Strike back in the center immediately while White's king is uncastled. [%cal Ge7e5,Re5d4] [%csl Rd4] }
  4. Nf3
  4... exd4 { Open the e-file and challenge White's lead in development. [%cal Ge5d4] }
  5. Qxd4
  5... Qxd4 { Trade queens into a comfortable, level middlegame/endgame. [%cal Gd5d4] }
  6. Nxd4
  6... a6 { Prevent Nb5 and prepare ...Nf6 and ...Bc5. [%cal Ga7a6] }
  7. Nc3
  7... Nf6 { Develop smoothly and contest the central squares. [%cal Gg8f6] }
  8. Bg5
  8... Be7 { Break the pin and ready kingside castling. [%cal Gf8e7] }
  9. O-O-O
  9... O-O { Equalize comfortably with active minor pieces. [%cal Ge8g8] }
)
3... Qa5! { The classical Scandinavian retreat: keep the queen active on the a5-e1 diagonal while clearing d5. [%cal Gd5a5,Ra5e1] [%csl Ga5] }
4. d4
4... Nf6 { Develop naturally and control e4 and d5. [%cal Gg8f6] }
5. Nf3 { White develops smoothly before choosing Bc4 or Bd2. }
(5. Bc4 { Early 5.Bc4 Attack: White develops the bishop first and prepares Bd2-Nd5 ideas. }
  5... Bf5 { Bring the light-squared bishop outside the pawn chain right away. [%cal Gc8f5] }
  6. Bd2
  6... e6 { Solidify the center and prepare ...Bb4 or ...c6. [%cal Ge7e6] }
  7. Nd5
  7... Qa4! { Counterattack the c4 bishop and c2 pawn to refute the discovered attack. [%cal Ga5a4,Ra4c4,Ra4c2] [%csl Rc4] }
  8. Nxf6+
  8... gxf6 { Open the g-file and keep the bishop pair intact. [%cal Gg7f6] }
  9. Bb3
  9... Qa6 { Cut off White's kingside castling while staying active. [%cal Ga4a6] }
  10. Ne2
  10... Nd7 { Prepare ...O-O-O with sharp, balanced play. [%cal Gb8d7] }
)
5... c6 { Create the c7 escape square for the queen and blunt White's d4-d5 pushes. [%cal Gc7c6,Ga5c7] [%csl Gc7] }
6. Bc4
6... Bf5! { Develop the light-squared bishop outside the pawn chain before playing ...e6. [%cal Gc8f5] [%csl Gf5] }
7. Bd2
7... e6 { Solidify the center and prepare ...Bb4 or ...Nbd7 with a rock-solid Caro-Kann-like structure. [%cal Ge7e6] }
8. Qe2
8... Bb4 { Pin the c3 knight and prepare kingside castling. [%cal Gf8b4,Rb4c3] }
9. O-O-O
9... Nbd7 { Complete minor-piece development cleanly. [%cal Gb8d7] }
10. a3
10... Bxc3 { Trade off the knight before retreating the queen. [%cal Gb4c3] }
11. Bxc3
11... Qc7 { Tuck the queen onto its ideal c7 perch with a rock-solid position. [%cal Ga5c7] }
`,
    exercisesBySanPly: {
      'Qa5:6': {
        prompt: 'Why is 3...Qa5 the main retreat square after 3.Nc3 in the Scandinavian?',
        choices: [
          'It pins the c3 knight to the king, stays active, and leaves d8 free for a rook while ...c6 provides a safe c7 retreat',
          'It threatens checkmate on a1',
          'It forces White to play 4.b4',
        ],
        answerIndex: 0,
        explanation:
          'On a5 the queen remains active without blocking Black’s minor pieces, and after ...c6 it can drop back to c7 whenever White threatens Bd2-Nd5.',
      },
      'e5:6': {
        prompt: 'When White omits 3.Nc3 and plays 3.d4 instead, why is 3...e5 so effective?',
        choices: [
          'It immediately challenges White’s center and opens lines while White failed to gain tempo on Black’s queen',
          'It sacrifices the e5 pawn for no compensation',
          'It traps White’s c1 bishop',
        ],
        answerIndex: 0,
        explanation:
          'Without Nc3 attacking the queen, Black has time to strike back in the center with 3...e5 and equalize effortlessly.',
      },
      'Bf5:12': {
        prompt: 'Why does Black play 6...Bf5 before 7...e6 in the 3...Qa5 Scandinavian?',
        choices: [
          'To sacrifice the bishop on c2',
          'To get the light-squared bishop outside the pawn chain so it is active rather than trapped behind e6',
          'To stop White from castling kingside',
        ],
        answerIndex: 1,
        explanation:
          'Just like in the Caro-Kann, bringing the c8 bishop out to f5 (or g4) before closing with ...e6 ensures every Black piece has an active role.',
      },
    },
  },
  {
    id: 'catalog-pirc-black',
    title: 'Pirc Defense',
    eco: 'B07-B09',
    color: 'b',
    category: '1.e4',
    tags: ['Hypermodern', 'Aggressive', 'Semi-Open'],
    description:
      'Hypermodern 1...d6 / ...Nf6 / ...g6 counterattacking system that invites White to build a big center before undermining it against the Austrian Attack, Classical, 150 Attack, Byrne, Kholmov 4.Bc4, 4.Be2, and Fianchetto.',
    variations: [
      'Austrian Attack (4.f4)',
      'Classical System (4.Nf3)',
      '150 Attack (4.Be3)',
      'Byrne Variation (4.Bg5)',
      'Kholmov Attack (4.Bc4)',
      '4.Be2 Sideline',
      'Fianchetto System (4.g3)',
    ],
    pgn: `
[Event "Pirc Defense"]
[Site "Chess Lab"]

1. e4
1... d6 { Keep the structure flexible and prepare a hypermodern fianchetto counterattack. [%cal Gd7d6] }
2. d4
2... Nf6 { Develop with tempo against e4. [%cal Gg8f6,Rf6e4] }
3. Nc3
3... g6 { Prepare ...Bg7 to fire at White's d4 and e5 squares from afar. [%cal Gg7g6,Gf8g7] [%csl Gg7] }
4. f4 { The Austrian Attack: White's most aggressive attempt to overrun the center. }
(4. Nf3 { The Classical System: White develops smoothly with Be2 and O-O. }
  4... Bg7 { Complete the fianchetto and eye the center. [%cal Gf8g7] }
  5. Be2
  5... O-O { Castle early before striking in the center. [%cal Ge8g8] }
  6. O-O
  6... c6 { Control d5 and b5 while preparing ...Nbd7 and ...e5 or ...b5. [%cal Gc7c6] }
  7. a4
  7... Nbd7 { Support the thematic ...e5 central break. [%cal Gb8d7,Ge7e5] }
  8. Re1
  8... e5! { Claim a share of the center once White's setup is committed. [%cal Ge7e5,Re5d4] }
  9. h3
  9... Re8 { Reinforce e5 and open f8 for the bishop if needed. [%cal Gf8e8] }
  10. Bf1
  10... exd4 { Open the e-file and prepare ...Nc5. [%cal Ge5d4] }
  11. Nxd4
  11... Nc5 { Attack e4 and gain active piece play. [%cal Gd7c5,Rc5e4] }
)
(4. Be3 { The 150 Attack: White plans Qd2, Bh6, and O-O-O to trade off the g7 bishop. }
  4... c6 { Prepare rapid queenside counterplay with ...b5 before White castles long. [%cal Gc7c6,Gb7b5] }
  5. Qd2
  5... b5! { Launch immediate queenside counterplay and threaten ...b4 kicking the c3 knight. [%cal Gb7b5,Rb5b4] [%csl Gb5] }
  6. f3
  6... Nbd7 { Develop flexibly and reinforce e5 and c5. [%cal Gb8d7] }
  7. Bh6
  7... Bxh6 { Accept the bishop trade while keeping the king flexible. [%cal Gg7h6] }
  8. Qxh6
  8... Bb7 { Fianchetto on the queenside and prepare ...Qa5 and ...O-O-O or ...e5. [%cal Gc8b7] }
  9. O-O-O
  9... Qa5 { Pressure a2 and prepare ...O-O-O with mutual attacks. [%cal Gd8a5,Ra5a2] }
  10. Kb1
  10... O-O-O { Tuck the king safely away and launch ...b4 next. [%cal Ge8c8] }
)
(4. Bg5 { The Byrne Variation: White prepares Qd2 and O-O-O with immediate pressure on f6. }
  4... Bg7 { Complete the fianchetto calmly. [%cal Gf8g7] }
  5. Qd2
  5... h6 { Put the question to White's bishop right away. [%cal Gh7h6,Rh6g5] }
  6. Bf4
  6... Nc6 { Develop with pressure on d4 and prepare ...g5 or ...e5. [%cal Gb8c6] }
  7. O-O-O
  7... g5 { Drive the bishop back and clear g4 for the knight. [%cal Gg6g5,Rg5f4] }
  8. Be3
  8... Ng4 { Target White's dark-squared bishop immediately. [%cal Gf6g4,Rg4e3] }
  9. Bb5
  9... Nxe3 { Claim the bishop pair cleanly. [%cal Gg4e3] }
  10. Qxe3
  10... O-O { Castle safely with the bishop pair and dynamic play. [%cal Ge8g8] }
)
(4. Bc4 { The Kholmov Attack: White develops actively and aims at f7. }
  4... Bg7 { Fianchetto the bishop and prepare castling. [%cal Gf8g7] }
  5. Qe2
  5... O-O { Castle early; 6.e5 is met smoothly by ...Nfd7. [%cal Ge8g8] }
  6. e5
  6... Nfd7 { Step back and prepare ...c5 to demolish White's center. [%cal Gf6d7,Gc7c5] }
  7. f4
  7... c5! { Strike the d4 pawn immediately. [%cal Gc7c5,Rc5d4] }
  8. exd6
  8... exd6 { Open the e-file toward White's uncastled king. [%cal Ge7d6] }
  9. dxc5
  9... Nxc5 { Activate the knight with great central control. [%cal Gd7c5] }
  10. Nf3
  10... Nc6 { Develop rapidly and prepare ...Re8 or ...Bg4. [%cal Gb8c6] }
)
(4. Be2 { The 4.Be2 Sideline: White prepares h4-h5 without committing the g1 knight yet. }
  4... Bg7 { Develop the Dragon bishop as usual. [%cal Gf8g7] }
  5. h4
  5... h5 { Halt White's h-pawn immediately before castling. [%cal Gh7h5] }
  6. Nf3
  6... O-O { Castle safely now that White's kingside pawn storm is blunted. [%cal Ge8g8] }
  7. Bg5
  7... c6 { Prepare ...b5 queenside expansion. [%cal Gc7c6,Gb7b5] }
  8. Qd2
  8... b5 { Claim queenside space and threaten ...b4. [%cal Gb7b5] }
  9. a3
  9... Nbd7 { Complete development and prepare ...Nb6 or ...a5. [%cal Gb8d7] }
  10. O-O
  10... Nb6 { Eye the c4 outpost with active queenside play. [%cal Gd7b6,Gb6c4] }
)
(4. g3 { The Fianchetto System: White plays solidly with Bg2 and Nge2. }
  4... Bg7 { Match White's fianchetto on the long diagonal. [%cal Gf8g7] }
  5. Bg2
  5... O-O { Castle early before striking the center. [%cal Ge8g8] }
  6. Nge2
  6... e5 { Claim equal central space immediately. [%cal Ge7e5] }
  7. O-O
  7... c6 { Support d5 and prepare ...Nbd7 and ...Re8. [%cal Gc7c6] }
  8. a4
  8... Nbd7 { Develop flexibly and reinforce e5. [%cal Gb8d7] }
  9. h3
  9... Re8 { Activate the rook along the e-file. [%cal Gf8e8] }
  10. Be3
  10... exd4 { Open lines for the g7 bishop and knights. [%cal Ge5d4] }
  11. Bxd4
  11... Nc5 { Pressure e4 and enjoy harmonious piece activity. [%cal Gd7c5,Rc5e4] }
)
4... Bg7 { Unleash the dark-squared bishop on the long diagonal. [%cal Gf8g7,Gg7d4] [%csl Gd4] }
5. Nf3
5... O-O { Castle quickly to prepare the ...c5 counterstrike. [%cal Ge8g8] }
6. Bd3
6... Na6 { Prepare ...c5 without blocking the c-pawn or the g7 bishop. [%cal Gb8a6,Gc7c5] }
7. O-O
7... c5! { Strike the Austrian Attack's broad pawn center immediately. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
8. d5
8... Rb8 { Step off the long diagonal and prepare ...Nc7 and ...b5 queenside counterplay. [%cal Ga8b8,Gb7b5] }
9. Qe1
9... Nc7 { Support ...b5 and eye the d5 pawn. [%cal Ga6c7,Gb7b5] }
10. a4
10... a6 { Insist on the thematic ...b5 break. [%cal Ga7a6,Gb7b5] }
11. Qh4
11... b5! { Open the queenside with dynamic counterplay to match White's kingside attack. [%cal Gb7b5] [%csl Gb5] }
`,
    exercisesBySanPly: {
      'Bg7:8': {
        prompt: 'In the Pirc Defense, what is the main role of the bishop on g7?',
        choices: [
          'To sit passively behind the kingside pawns all game',
          'To defend the king while firing down the h8-a1 diagonal at White’s central d4 pawn and queenside',
          'To trade immediately for White’s knight on c3',
        ],
        answerIndex: 1,
        explanation:
          'The g7 bishop is both Black’s primary kingside defender and a long-range weapon targeting White’s center once Black breaks with ...c5 or ...e5.',
      },
      'b5:10': {
        prompt: 'Against the 150 Attack (4.Be3 c6 5.Qd2), why does Black delay ...Bg7 and play 5...b5?',
        choices: [
          'To launch fast queenside counterplay before White castles long and avoid losing time if White plays Bh6',
          'To immediately win White’s a1 rook',
          'Because 5...Bg7 is illegal',
        ],
        answerIndex: 0,
        explanation:
          '5...b5 takes space on the queenside immediately and keeps Black’s king flexible so White’s Bh6 + O-O-O attack hits empty air.',
      },
      'c5:14': {
        prompt: 'Why does Black play 7...c5 against the Austrian Attack (4.f4)?',
        choices: [
          'To undermine White’s expanded center before White can launch an e4-e5 kingside attack',
          'To win the a2 pawn on the next move',
          'To force a queen trade on d1',
        ],
        answerIndex: 0,
        explanation:
          'Against an ambitious three-pawn center (d4-e4-f4), timely pawn breaks like ...c5 challenge White’s stability and open lines for Black’s pieces.',
      },
    },
  },
  {
    id: 'starter-alekhine-black',
    title: "Alekhine's Defense",
    eco: 'B02-B05',
    color: 'b',
    category: '1.e4',
    tags: ['Hypermodern', 'Tactical', 'Semi-Open'],
    description:
      'Hypermodern 1...Nf6 counterattack for Black provoking White’s center forward, covering the Modern Variation, Four Pawns Attack, Exchange Variation, Voronezh 5.c5, Immediate 3.c4, 2.Nc3, and 2.d3.',
    variations: [
      'Modern Variation (4.Nf3)',
      'Four Pawns Attack (4.c4 Nb6 5.f4)',
      'Exchange Variation (4.c4 Nb6 5.exd6)',
      'Voronezh Push (4.c4 Nb6 5.c5)',
      'Immediate Chase (3.c4)',
      'Scandinavian-Style (2.Nc3)',
      'Maróczy Sideline (2.d3)',
    ],
    pgn: `
[Event "Alekhine's Defense"]
[Site "Chess Lab"]

1. e4
1... Nf6! { Provoke White's pawns forward! You invite e5 so you can undermine an overextended center later. [%cal Gg8f6,Rf6e4] [%csl Re4] }
2. e5 { The main test: White chases the knight with tempo. }
(2. Nc3 { White declines the chase and defends e4 quietly. }
  2... d5! { Strike the center immediately — you get a comfortable Scandinavian-style game with a tempo up. [%cal Gd7d5,Rd5e4] [%csl Gd5] }
  3. exd5
  3... Nxd5 { Centralize the knight cleanly with easy development. [%cal Gf6d5] }
  4. Bc4
  4... Nb6 { Step aside with tempo against the c4 bishop. [%cal Gd5b6,Rb6c4] }
  5. Bb3
  5... Nc6 { Develop rapidly and control d4 and e5. [%cal Gb8c6] }
  6. Nf3
  6... Bf5 { Bring the light-squared bishop outside the pawn chain. [%cal Gc8f5] }
  7. d3
  7... e6 { Solidify the center and prepare ...Be7 and ...O-O. [%cal Ge7e6] }
  8. O-O
  8... Be7 { Complete minor-piece development smoothly. [%cal Gf8e7] }
  9. Re1
  9... O-O { Castle into a completely equal, active position. [%cal Ge8g8] }
)
(2. d3 { The Maróczy Sideline: White defends e4 passively to avoid Alekhine theory. }
  2... e5 { Seize a full share of the center immediately. [%cal Ge7e5] }
  3. Nf3
  3... Nc6 { Develop naturally and defend e5. [%cal Gb8c6] }
  4. g3
  4... d5 { Claim central space and open both bishops. [%cal Gd7d5] }
  5. Nbd2
  5... Bc5 { Place the bishop on its most active diagonal. [%cal Gf8c5] }
  6. Bg2
  6... O-O { Castle early with a comfortable lead in space. [%cal Ge8g8] }
  7. O-O
  7... Re8 { Reinforce e5 and prepare ...a5 or ...h6. [%cal Gf8e8] }
  8. c3
  8... a5 { Prevent b4 expansion and maintain a pleasant grip on the center. [%cal Ga7a5] }
)
2... Nd5 { Centralize the knight; if White pushes c4, it simply steps to b6 and eyes d4 and c4. [%cal Gf6d5] [%csl Gd5] }
3. d4 { White builds a broad center. }
(3. c4 { Immediate Chase: White attacks the knight before playing d4. }
  3... Nb6 { Retreat safely while eyeing the c4 pawn. [%cal Gd5b6,Rb6c4] }
  4. c5
  4... Nd5 { Jump right back into the dominant d5 outpost. [%cal Gb6d5] [%csl Gd5] }
  5. Bc4
  5... e6 { Anchor the d5 knight solidly. [%cal Ge7e6,Ge6d5] }
  6. Nc3
  6... Nxc3 { Trade knights to leave White with exposed pawns. [%cal Gd5c3] }
  7. bxc3
  7... d6! { Undermine White's overextended c5-e5 pawns right away. [%cal Gd7d6,Rd6c5,Rd6e5] }
  8. cxd6
  8... cxd6 { Open the c-file and keep pressure on e5. [%cal Gc7d6] }
  9. Nf3
  9... Nc6 { Develop and attack e5 immediately. [%cal Gb8c6,Rc6e5] }
  10. O-O
  10... Be7 { Prepare ...O-O with an active, healthy position. [%cal Gf8e7] }
)
3... d6 { Immediately challenge White's advanced e5 pawn. [%cal Gd7d6,Rd6e5] [%csl Re5] }
4. Nf3 { The Modern Variation: White develops naturally instead of overextending. }
(4. c4 { White chases the knight with c4, leading to the Four Pawns, Exchange, or 5.c5 lines. }
  4... Nb6 { Step aside and keep pressure on c4 and d4. [%cal Gd5b6,Rb6c4] }
  5. f4 { The Four Pawns Attack: ambitious, but leaves White's center vulnerable. }
  (5. exd6 { The Exchange Variation: White clarifies the center and plays for a space edge. }
    5... cxd6! { Recapture toward the center to open the c-file and keep an unbalanced, fighting pawn structure. [%cal Gc7d6] [%csl Gd6] }
    6. Nc3
    6... g6 { Prepare ...Bg7 to target White's d4 pawn. [%cal Gg7g6,Gf8g7] }
    7. Be3
    7... Bg7 { Unleash the dark-squared bishop along the long diagonal. [%cal Gf8g7,Gg7d4] }
    8. Rc1
    8... O-O { Castle early before striking the center. [%cal Ge8g8] }
    9. b3
    9... Nc6 { Develop with pressure on d4 and prepare ...d5 or ...e5. [%cal Gb8c6,Rc6d4] }
    10. d5
    10... Ne5 { Jump into a strong central square with active counterplay. [%cal Gc6e5] }
  )
  (5. c5 { The Voronezh-style 5.c5 push: White tries to cramp Black's queenside. }
    5... Nd5 { Return to the central outpost immediately. [%cal Gb6d5] }
    6. Bc4
    6... e6 { Solidify d5 and prepare ...dxc5. [%cal Ge7e6] }
    7. Nf3
    7... dxc5 { Break up White's pawn chain before White finishes development. [%cal Gd6c5] }
    8. dxc5
    8... Bxc5 { Win the overextended c5 pawn with tempo. [%cal Gf8c5] }
    9. O-O
    9... O-O { Castle safely with a clean extra pawn. [%cal Ge8g8] }
    10. Nbd2
    10... Nc6 { Develop actively and pressure e5. [%cal Gb8c6,Rc6e5] }
  )
  5... dxe5 { Open lines before White can consolidate. [%cal Gd6e5] }
  6. fxe5
  6... Nc6! { Develop with pressure against d4. [%cal Gb8c6,Rc6d4] [%csl Rd4] }
  7. Be3
  7... Bf5 { Claim the active b1-h7 diagonal before closing the chain with ...e6. [%cal Gc8f5] }
  8. Nc3
  8... e6 { Solidify the center and prepare ...Be7 and ...O-O. [%cal Ge7e6] }
  9. Nf3
  9... Be7 { Develop harmoniously and prepare ...O-O and ...f6. [%cal Gf8e7] }
  10. Be2
  10... O-O { Castle safely before blowing up White's center. [%cal Ge8g8] }
  11. O-O
  11... f6! { Strike at White's e5 pawn to dismantle the Four Pawns center. [%cal Gf7f6,Rf6e5] [%csl Re5] }
)
4... Bg4! { Pin the f3 knight to intensify pressure on the d4 and e5 squares. [%cal Gc8g4,Rg4f3] [%csl Rf3] }
5. Be2
5... e6 { Solidify d5 and open the diagonal for your dark-squared bishop. [%cal Ge7e6,Gf8e7] }
6. O-O
6... Be7 { Prepare kingside castling; next ideas are ...O-O, ...Nc6, and ...Nb6 to attack White's center. [%cal Gf8e7,Ge8g8] }
7. c4
7... Nb6 { Step back cleanly and pressure c4. [%cal Gd5b6,Rb6c4] }
8. exd6
8... cxd6 { Keep a rich asymmetrical structure and open the c-file. [%cal Gc7d6] }
9. Nc3
9... O-O { Castle into safety before challenging d4. [%cal Ge8g8] }
10. Be3
10... d5! { Strike the center and fight for control of c4. [%cal Gd6d5,Rd5c4] }
11. c5
11... Bxf3 { Remove a defender before rerouting the b6 knight to c4 or d7. [%cal Gg4f3] }
`,
    exercisesBySanPly: {
      'Nf6:2': {
        prompt: "What is the core hypermodern idea behind 1...Nf6 in Alekhine's Defense?",
        choices: [
          'To lock the center closed and play for a draw',
          'To lure White’s central pawns forward so they become targets to undermine with ...d6 and ...c5',
          'To trap White’s queen on d1',
        ],
        answerIndex: 1,
        explanation:
          "Alekhine's Defense tempts White into building a big pawn center (e5, d4, c4/f4) that Black immediately attacks with ...d6, ...Nc6, and ...Bg4.",
      },
      'Bg4:8': {
        prompt: 'In the Modern Variation (4.Nf3), why does Black play 4...Bg4?',
        choices: [
          'To pin the f3 knight, increasing pressure on d4 and e5 while getting the c8 bishop outside the pawn chain',
          'To immediately win White’s queen on d1',
          'To prepare ...g5 on move 5',
        ],
        answerIndex: 0,
        explanation:
          '4...Bg4 activates the light-squared bishop before playing ...e6 and undermines White’s central support on d4 and e5.',
      },
      'cxd6:10': {
        prompt: 'In the Exchange Variation (4.c4 Nb6 5.exd6), why is 5...cxd6 often preferred over 5...exd6?',
        choices: [
          'It creates an asymmetrical pawn structure with active play on the c-file and central counterchances',
          '5...exd6 is illegal because of a pin',
          'It immediately wins a pawn',
        ],
        answerIndex: 0,
        explanation:
          '5...cxd6 keeps the position rich and asymmetrical, opens the c-file for Black’s rook, and supports a future ...d5 or ...e5 break.',
      },
    },
  },
  {
    id: 'catalog-sicilian-sveshnikov-black',
    title: 'Sicilian Defense: Sveshnikov',
    eco: 'B33',
    color: 'b',
    category: '1.e4',
    tags: ['Aggressive', 'Tactical', 'Semi-Open'],
    description:
      'Dynamic, modern grandmaster Sicilian where Black accepts a backward d6 pawn and d5 hole in exchange for fierce piece activity and ...f5 counterplay against 9.Nd5, 9.Bxf6, 7.Nd5, 6.Nb3, 6.Nf3, 6.Nxc6, and 6.Nf5.',
    variations: [
      'Main Line (9.Nd5 Be7)',
      'Main Line (9.Bxf6 gxf6)',
      'Novosibirsk / 7.Nd5',
      'Positional 6.Nb3',
      'Classical Retreat 6.Nf3',
      'Exchange 6.Nxc6',
      '6.Nf5 Sideline',
    ],
    pgn: `
[Event "Sicilian Defense: Sveshnikov"]
[Site "Chess Lab"]

1. e4
1... c5 { Claim asymmetrical control of d4 right away. [%cal Gc7c5,Gc5d4] }
2. Nf3
2... Nc6 { Develop naturally and fight for the d4 square. [%cal Gb8c6,Gc6d4] }
3. d4
3... cxd4 { Trade a flank pawn for White's central d-pawn. [%cal Gc5d4] }
4. Nxd4
4... Nf6 { Attack e4 with tempo to force 5.Nc3. [%cal Gg8f6,Rf6e4] }
5. Nc3
5... e5! { The Sveshnikov signature: seize central space and drive the d4 knight away immediately. [%cal Ge7e5,Re5d4] [%csl Gd4] }
6. Ndb5 { The critical test: White targets the weakened d6 square. }
(6. Nb3 { Positional 6.Nb3: White avoids the sharpest Sveshnikov theory. }
  6... Bb4 { Pin the c3 knight and pressure e4 immediately. [%cal Gf8b4,Rb4c3] }
  7. Bd3
  7... d5! { Seize the initiative by striking in the center right away. [%cal Gd7d5,Rd5e4] [%csl Gd5] }
  8. exd5
  8... Nxd5 { Activate the knight with pressure on c3. [%cal Gf6d5,Rd5c3] }
  9. O-O
  9... Nxc3 { Damage White's queenside pawn structure. [%cal Gd5c3] }
  10. bxc3
  10... Be7 { Retreat calmly with a healthy extra central pawn majority. [%cal Gb4e7] }
  11. Qh5
  11... Be6 { Complete development and prepare ...Qc7 and ...O-O-O or ...g6. [%cal Gc8e6] }
)
(6. Nf3 { Classical Retreat 6.Nf3: White keeps the knight near the kingside. }
  6... Bb4 { Immediately pin c3 and threaten ...Nxe4. [%cal Gf8b4,Rb4c3] }
  7. Bc4
  7... O-O { Castle early before taking on e4 or playing ...d6. [%cal Ge8g8] }
  8. O-O
  8... Bxc3 { Saddle White with doubled c-pawns to win e4. [%cal Gb4c3] }
  9. bxc3
  9... Nxe4 { Capture the central pawn cleanly. [%cal Gf6e4] }
  10. Qd3
  10... Nc5 { Retreat with tempo against White's queen. [%cal Ge4c5,Rc5d3] }
  11. Qd5
  11... d6 { Solidify e5 and prepare ...Be6 kicking the queen. [%cal Gd7d6,Gc8e6] }
)
(6. Nxc6 { Exchange 6.Nxc6: White avoids complications by trading knights. }
  6... bxc6 { Recapture toward the center to support ...d5 and open the b-file. [%cal Gb7c6,Gd7d5] }
  7. Bc4
  7... Bb4 { Pin c3 and prepare ...O-O and ...d5. [%cal Gf8b4] }
  8. O-O
  8... O-O { Castle into safety before challenging the center. [%cal Ge8g8] }
  9. Bg5
  9... h6 { Put the question to White's bishop right away. [%cal Gh7h6,Rh6g5] }
  10. Bh4
  10... Bxc3 { Create structural targets before pushing ...g5 or ...d6. [%cal Gb4c3] }
  11. bxc3
  11... g5 { Break the pin energetically and prepare ...d5. [%cal Gg7g5] }
)
(6. Nf5 { 6.Nf5 Sideline: White heads straight for d6 and g7. }
  6... d5! { The tactical refutation: strike the center before Nd6+ can land. [%cal Gd7d5,Rd5e4] [%csl Gd5] }
  7. exd5
  7... Bxf5 { Capture the intrusive f5 knight cleanly. [%cal Gc8f5] }
  8. dxc6
  8... Qxd1+ { Trade queens into a favorable endgame. [%cal Gd8d1] }
  9. Nxd1
  9... bxc6 { Restore material equality with strong piece activity. [%cal Gb7c6] }
  10. Ne3
  10... Be6 { Keep the bishop active and prepare ...Nd5 or ...Bc5. [%cal Gf5e6] }
  11. Bc4
  11... Nd5 { Occupy the central outpost with a pleasant position. [%cal Gf6d5] }
)
6... d6 { Stop Nd6+ and prepare ...a6 and ...b5 to drive White's knight to the rim. [%cal Gd7d6] }
7. Bg5 { White fights for total control over the d5 outpost. }
(7. Nd5 { Immediate 7.Nd5: White tries to jump in before playing Bg5. }
  7... Nxd5 { Eliminate the intruder immediately. [%cal Gf6d5] }
  8. exd5
  8... Nb8! { Step back flexibly to reroute via d7 to f6 or c5. [%cal Gc6b8,Gb8d7] }
  9. c4
  9... Be7 { Develop calmly and prepare kingside castling. [%cal Gf8e7] }
  10. Bd3
  10... O-O { Tuck the king away before launching ...f5. [%cal Ge8g8] }
  11. O-O
  11... f5! { Launch the thematic kingside counterattack with a mobile pawn majority. [%cal Gf7f5,Gf5e4] [%csl Gf5] }
  12. f4
  12... Nd7 { Activate the knight and maintain dynamic tension. [%cal Gb8d7] }
)
7... a6 { Kick the b5 knight to the passive a3 square. [%cal Ga7a6,Ra6b5] }
8. Na3
8... b5! { Gain queenside space, threaten ...b4, and shut the a3 knight out of the game. [%cal Gb7b5,Rb5b4] [%csl Gb5] }
9. Nd5 { White plants a monster knight on d5 while keeping the g5 pin. }
(9. Bxf6 { The 9.Bxf6 Main Line: White immediately damages Black's kingside structure. }
  9... gxf6! { Recapture toward the center to reinforce e5 and prepare the explosive ...f5 break! [%cal Gg7f6,Gf6f5] [%csl Gf5] }
  10. Nd5
  10... f5! { Immediately challenge White's center and activate both bishops. [%cal Gf6f5,Rf5e4] [%csl Gf5] }
  11. Bd3
  11... Be6 { Develop and challenge the dominant d5 knight. [%cal Gc8e6,Re6d5] }
  12. O-O
  12... Bxd5 { Trade off White's strongest minor piece. [%cal Ge6d5] }
  13. exd5
  13... Ne7 { Reroute the knight to g6 with rich counterplay and the bishop pair. [%cal Gc6e7] }
)
9... Be7 { Break the pin and prepare to contest the d5 square. [%cal Gf8e7] }
10. Bxf6
10... Bxf6 { Keep the dark-squared bishop active; it will soon shine on g5. [%cal Ge7f6] }
11. c3
11... O-O { Castle safely before activating the f6 bishop and launching ...f5. [%cal Ge8g8] }
12. Nc2
12... Bg5! { Activate the bishop on the h6-c1 diagonal and clear the f-pawn for ...f5. [%cal Gf6g5,Gf7f5] [%csl Gg5] }
`,
    exercisesBySanPly: {
      'e5:10': {
        prompt: 'Why does Black play 5...e5 in the Sveshnikov even though it leaves d5 weak and d6 backward?',
        choices: [
          'It gains central space with tempo against d4 and creates dynamic piece activity and ...f5 counterplay',
          'It immediately wins White’s c3 knight',
          'It forces a draw by repetition',
        ],
        answerIndex: 0,
        explanation:
          'The Sveshnikov trades static weaknesses on d5 and d6 for rapid piece activity, queenside expansion with ...a6-...b5, and a powerful ...f5 kingside break.',
      },
      'b5:16': {
        prompt: 'After 6.Ndb5 d6 7.Bg5 a6 8.Na3, what is the purpose of 8...b5?',
        choices: [
          'To threaten ...b4, grab queenside space, and keep White’s a3 knight sidelined',
          'To prepare ...Ra7',
          'To immediately trade dark-squared bishops',
        ],
        answerIndex: 0,
        explanation:
          '8...b5 clamps down on White’s queenside, threatens ...b4 winning a piece if White is careless, and restricts the a3 knight.',
      },
      'gxf6:18': {
        prompt: 'After 9.Bxf6, why does Black recapture with 9...gxf6 instead of 9...Qxf6?',
        choices: [
          'It controls e5, prevents Nd5-f6 tricks, and prepares the thematic ...f5 pawn break and ...Rg8 counterplay',
          'Because 9...Qxf6 is illegal',
          'To castle queenside on move 10',
        ],
        answerIndex: 0,
        explanation:
          '9...gxf6 looks bold, but it fuels Black’s signature ...f5 strike, opens the g-file, and leaves Black with the bishop pair and fierce counterplay.',
      },
    },
  },
  {
    id: 'catalog-sicilian-taimanov-black',
    title: 'Sicilian Defense: Taimanov',
    eco: 'B46-B49',
    color: 'b',
    category: '1.e4',
    tags: ['Positional', 'Tactical', 'Semi-Open'],
    description:
      'Flexible, tricky Sicilian with 2...e6 and 4...Nc6 that keeps the d-pawn back and adapts smoothly against the English Attack (6.Be3), Classical (6.Be2), Fianchetto (6.g3), 6.Ndb5, 5.Nb5, Maróczy Bind (5.c4), and 5.Nxc6.',
    variations: [
      'English Attack (6.Be3)',
      'Classical Variation (6.Be2)',
      'Fianchetto Variation (6.g3)',
      '6.Ndb5 Sideline',
      '5.Nb5 Knight Jump',
      'Maróczy Bind (5.c4)',
      'Exchange Variation (5.Nxc6)',
    ],
    pgn: `
[Event "Sicilian Defense: Taimanov"]
[Site "Chess Lab"]

1. e4
1... c5 { Fight for d4 asymmetrically from move one. [%cal Gc7c5,Gc5d4] }
2. Nf3
2... e6 { Keep the position flexible and open the f8 bishop's diagonal immediately. [%cal Ge7e6,Gf8b4] }
3. d4
3... cxd4 { Open the c-file and gain a central pawn majority. [%cal Gc5d4] }
4. Nxd4
4... Nc6 { The Taimanov move: develop the knight actively to pressure d4 and control e5. [%cal Gb8c6,Rc6d4] [%csl Gd4] }
5. Nc3 { White develops naturally and prepares Be3, Be2, or g3. }
(5. Nb5 { The 5.Nb5 Jump: White tries to exploit the d6 square early. }
  5... d6 { Take away d6 and prepare ...Nf6 and ...a6. [%cal Gd7d6] }
  6. c4
  6... Nf6 { Develop with pressure on e4. [%cal Gg8f6,Rf6e4] }
  7. N1c3
  7... a6 { Drive the b5 knight back to the edge of the board. [%cal Ga7a6,Ra6b5] }
  8. Na3
  8... Be7 { Develop smoothly into a Hedgehog-style setup. [%cal Gf8e7] }
  9. Be2
  9... O-O { Castle early before launching ...b6 and ...Bb7. [%cal Ge8g8] }
  10. O-O
  10... b6 { Prepare ...Bb7 and classic Hedgehog counterplay with ...d5 or ...b5. [%cal Gb7b6,Gc8b7] }
  11. Be3
  11... Bb7 { Aim the bishop straight at White's e4 pawn. [%cal Gc8b7,Rb7e4] }
)
(5. c4 { The Maróczy Bind: White clamps down on d5 before playing Nc3. }
  5... Nf6 { Immediately attack e4 so White must defend it. [%cal Gg8f6,Rf6e4] }
  6. Nc3
  6... Bb4! { Pin c3 and threaten ...Nxe4 to disrupt White's bind. [%cal Gf8b4,Rb4c3] [%csl Rc3] }
  7. Nxc6
  7... bxc6 { Reinforce the center and prepare ...d5 or ...e5. [%cal Gb7c6] }
  8. Bd3
  8... e5 { Claim central space and block White's d3 bishop. [%cal Ge6e5] }
  9. O-O
  9... O-O { Castle safely before activating the queenside. [%cal Ge8g8] }
  10. Bg5
  10... h6 { Put the question to White's bishop. [%cal Gh7h6] }
  11. Bh4
  11... d6 { Solidify e5 and prepare ...Bc5 or ...Rb8. [%cal Gd7d6] }
)
(5. Nxc6 { Exchange Variation: White avoids Taimanov piece play. }
  5... bxc6 { Recapture toward the center to build a strong ...d5 push. [%cal Gb7c6,Gd7d5] }
  6. Bd3
  6... d5! { Strike the center immediately and claim equal space. [%cal Gd7d5] }
  7. O-O
  7... Nf6 { Develop naturally and control e4. [%cal Gg8f6] }
  8. Nd2
  8... Be7 { Prepare castling with harmonious minor pieces. [%cal Gf8e7] }
  9. b3
  9... O-O { Castle safely before launching ...a5 or ...c5. [%cal Ge8g8] }
  10. Bb2
  10... a5 { Generate active queenside counterplay along the a- and b-files. [%cal Ga7a5] }
)
5... Qc7! { The signature Taimanov queen move: control e5, eye the c-file, and prevent Ndb5-d6 tricks. [%cal Gd8c7,Gc7e5] [%csl Ge5] }
6. Be3 { The English Attack: White aims for Qd2, O-O-O, and a kingside attack. }
(6. Be2 { The Classical Variation: White develops calmly and castles kingside. }
  6... a6 { Stop Nb5 and prepare ...Nf6 and ...b5. [%cal Ga7a6,Gb7b5] }
  7. O-O
  7... Nf6 { Develop and contest e4 and d5. [%cal Gg8f6] }
  8. Be3
  8... Bb4! { Pin c3 and put immediate pressure on White's e4 pawn. [%cal Gf8b4,Rb4c3,Rb4e4] }
  9. Na4
  9... Be7 { Step back cleanly; White's a4 knight is offside. [%cal Gb4e7] }
  10. Nxc6
  10... bxc6 { Reinforce d5 and open the b-file for the rook. [%cal Gb7c6] }
  11. Nb6
  11... Rb8 { Seize the b-file and challenge the b6 knight. [%cal Ga8b8] }
)
(6. g3 { The Fianchetto Variation: White prepares Bg2 and O-O. }
  6... a6 { Prevent Nb5 and prepare ...Nf6. [%cal Ga7a6] }
  7. Bg2
  7... Nf6 { Develop harmoniously toward the center. [%cal Gg8f6] }
  8. O-O
  8... Nxd4 { Trade knights to clear the c5 square for the dark-squared bishop. [%cal Gc6d4] }
  9. Qxd4
  9... Bc5! { Develop with tempo against White's queen. [%cal Gf8c5,Rc5d4] }
  10. Bf4
  10... d6 { Protect c5 and open the c8 bishop's diagonal. [%cal Gd7d6] }
  11. Qd2
  11... h6 { Control g5 and prepare ...e5 or ...O-O with an active game. [%cal Gh7h6] }
)
(6. Ndb5 { The 6.Ndb5 Sideline: White attacks the queen immediately to gain tempo. }
  6... Qb8! { Step back to the safe b8 square; Black will kick the knight with ...a6 next. [%cal Gc7b8,Ga7a6] [%csl Gb8] }
  7. Be3
  7... a6 { Drive the b5 knight back immediately. [%cal Ga7a6,Ra6b5] }
  8. Nd4
  8... Nf6 { Develop with harmonious control of the center. [%cal Gg8f6] }
  9. Bd3
  9... Be7 { Prepare kingside castling and ...d6. [%cal Gf8e7] }
  10. O-O
  10... O-O { Tuck the king away safely. [%cal Ge8g8] }
  11. f4
  11... d6 { Reach a rock-solid Scheveningen structure with zero weaknesses. [%cal Gd7d6] }
)
6... a6 { Take away b5 and prepare ...Nf6 and ...b5. [%cal Ga7a6] [%csl Gb5] }
7. Qd2
7... Nf6 { Develop naturally and prepare ...Bb4. [%cal Gg8f6] }
8. O-O-O
8... Bb4! { Pin the c3 knight to generate immediate counterplay against White's king. [%cal Gf8b4,Rb4c3] [%csl Rc3] }
9. f3
9... Ne5 { Reroute the knight toward the prized c4 outpost. [%cal Gc6e5,Ge5c4] [%csl Gc4] }
10. Nb3
10... b5 { Expand on the queenside and prepare ...Nc4 or ...Bb7. [%cal Gb7b5] }
11. Kb1
11... Be7 { Retreat calmly before ...O-O, ...Bb7, and ...Nc4. [%cal Gb4e7] }
`,
    exercisesBySanPly: {
      'Qc7:10': {
        prompt: 'What is the main purpose of 5...Qc7 in the Taimanov Sicilian?',
        choices: [
          'It controls e5, supports the c-file, and keeps Black’s pawn structure flexible without committing to ...d6 yet',
          'It threatens checkmate on h2 immediately',
          'It prepares castling queenside on move 6',
        ],
        answerIndex: 0,
        explanation:
          '5...Qc7 is the hallmark of the Taimanov: it watches e5 and c4 while leaving the f8 bishop free to jump actively to b4 or c5.',
      },
      'Qb8:12': {
        prompt: 'When White tries 6.Ndb5 against 5...Qc7, why is 6...Qb8 the best retreat?',
        choices: [
          'It avoids blocking the d-pawn or allowing Nd6+ forks, and Black immediately kicks the knight back with 7...a6',
          'It traps White’s b5 knight immediately',
          'It prepares ...Rb7 on the next move',
        ],
        answerIndex: 0,
        explanation:
          'On b8 the queen is completely safe, stays off the d-file, and allows 7...a6 to force White’s knight back while Black develops smoothly.',
      },
      'Bb4:16': {
        prompt: 'In the English Attack (8.O-O-O), why is 8...Bb4 such a strong counterattacking move?',
        choices: [
          'It pins the c3 knight to White’s king, pressures e4, and sets up ...Ne5-c4 queenside counterplay',
          'It immediately wins the a2 pawn',
          'It forces White to play 9.a3',
        ],
        answerIndex: 0,
        explanation:
          'Because Black kept the d-pawn on d7, the f8 bishop leaps straight to b4 to disrupt White’s queenside castling and fuel a fast attack.',
      },
    },
  },
  {
    id: 'catalog-sicilian-classical-black',
    title: 'Sicilian Defense: Classical',
    eco: 'B56-B69',
    color: 'b',
    category: '1.e4',
    tags: ['Aggressive', 'Tactical', 'Semi-Open'],
    description:
      'Principled, fast-developing Open Sicilian with 5...Nc6 that contests the center immediately against the Richter-Rauzer Attack (6.Bg5), Sozin Attack (6.Bc4), Boleslavsky (6.Be2), 6.Be3, 6.f3, 6.g3, and 6.f4.',
    variations: [
      'Richter-Rauzer Attack (6.Bg5)',
      'Sozin Attack (6.Bc4)',
      'Boleslavsky / Classical (6.Be2)',
      '6.Be3 Sideline',
      'English-Style (6.f3)',
      'Fianchetto Variation (6.g3)',
      'Venice / 6.f4 Attack',
    ],
    pgn: `
[Event "Sicilian Defense: Classical"]
[Site "Chess Lab"]

1. e4
1... c5 { Create an asymmetrical fight for the center from move one. [%cal Gc7c5,Gc5d4] }
2. Nf3
2... d6 { Control e5 and open the c8 bishop's diagonal. [%cal Gd7d6] }
3. d4
3... cxd4 { Trade a flank pawn for White's central d-pawn. [%cal Gc5d4] }
4. Nxd4
4... Nf6 { Develop with tempo against e4. [%cal Gg8f6,Rf6e4] }
5. Nc3
5... Nc6 { The Classical Sicilian: develop the knight rapidly to pressure d4 and e5. [%cal Gb8c6,Rc6d4] [%csl Gd4] }
6. Bg5 { The Richter-Rauzer Attack: White threatens to double Black's f-pawns and castle queenside. }
(6. Bc4 { The Sozin Attack: White aims the bishop at f7 and e6. }
  6... Qb6! { Attack the d4 knight and b2 pawn immediately to disrupt White's setup. [%cal Gd8b6,Rb6d4,Rb6b2] [%csl Rd4] }
  7. Nb3
  7... e6 { Blunt the c4 bishop's diagonal cleanly. [%cal Ge7e6] }
  8. Be3
  8... Qc7 { Step to the classic Sicilian queen square while eyeing e5 and c4. [%cal Gb6c7] }
  9. Be2
  9... a6 { Prevent Nb5 and prepare ...b5 queenside expansion. [%cal Ga7a6,Gb7b5] }
  10. O-O
  10... Be7 { Complete development smoothly and prepare ...O-O. [%cal Gf8e7] }
  11. f4
  11... O-O { Castle into safety with a rock-solid Scheveningen setup. [%cal Ge8g8] }
)
(6. Be2 { The Boleslavsky / Classical Variation: White develops calmly for kingside castling. }
  6... e5! { Seize central space and drive the d4 knight back immediately. [%cal Ge7e5,Re5d4] [%csl Gd4] }
  7. Nb3
  7... Be7 { Develop harmoniously and prepare castling. [%cal Gf8e7] }
  8. O-O
  8... O-O { Castle early before fighting for the d5 square. [%cal Ge8g8] }
  9. Be3
  9... Be6 { Control d5 and prepare the freeing ...d5 break. [%cal Gc8e6,Ge6d5] [%csl Gd5] }
  10. f4
  10... exf4 { Release central tension so the c6 knight can eye e5. [%cal Ge5f4] }
  11. Bxf4
  11... d5! { Liquidate the backward d-pawn and equalize completely. [%cal Gd6d5] [%csl Gd5] }
)
(6. Be3 { The 6.Be3 Sideline: White prepares f3 and Qd2 without preventing ...Ng4. }
  6... Ng4! { Immediately harass White's dark-squared bishop to win the bishop pair or disrupt coordination. [%cal Gf6g4,Rg4e3] [%csl Re3] }
  7. Bg5
  7... h6 { Force the bishop to commit right away. [%cal Gh7h6,Rh6g5] }
  8. Bh4
  8... g5 { Chase the bishop off the main diagonal and claim dark squares. [%cal Gg7g5,Rg5h4] }
  9. Bg3
  9... Bg7 { Fianchetto the bishop with fierce pressure down the h8-a1 diagonal. [%cal Gf8g7,Gg7d4] }
  10. Nb3
  10... Be6 { Control d5 and prepare ...Nge5 and ...Rc8. [%cal Gc8e6] }
  11. Be2
  11... Nge5 { Centralize the knight on a commanding dark-square outpost. [%cal Gg4e5] }
)
(6. f3 { English-Style 6.f3: White prevents ...Ng4 before playing Be3 and Qd2. }
  6... e5 { Claim central space with tempo against the d4 knight. [%cal Ge7e5,Re5d4] }
  7. Nb3
  7... Be6 { Contest the d5 square immediately. [%cal Gc8e6,Ge6d5] }
  8. Be3
  8... Be7 { Prepare kingside castling smoothly. [%cal Gf8e7] }
  9. Qd2
  9... O-O { Castle safely before launching queenside counterplay. [%cal Ge8g8] }
  10. O-O-O
  10... a5! { Push the a-pawn to undermine White's queenside and b3 knight. [%cal Ga7a5,Ga5a4] }
  11. Bb5
  11... Na7 { Kick the bishop and prepare ...b5 or ...d5. [%cal Gc6a7,Ra7b5] }
)
(6. g3 { The Fianchetto Variation: White prepares Bg2 and a positional struggle. }
  6... Bg4 { Develop with tempo against f3 or f2/d1. [%cal Gc8g4] }
  7. f3
  7... Bd7 { Drop back cleanly now that White's g2 diagonal is slightly blunted by f3. [%cal Gg4d7] }
  8. Be3
  8... e6 { Build a resilient central structure. [%cal Ge7e6] }
  9. Qd2
  9... a6 { Prevent Nb5 and prepare ...b5. [%cal Ga7a6] }
  10. O-O-O
  10... Be7 { Prepare castling and queenside counterplay. [%cal Gf8e7] }
  11. g4
  11... O-O { Castle safely before striking with ...Nxd4 and ...b5. [%cal Ge8g8] }
)
(6. f4 { The Venice / 6.f4 Attack: White plays aggressively for kingside space. }
  6... e5 { Strike the center immediately and challenge d4. [%cal Ge7e5,Re5d4] }
  7. Nf3
  7... Be7 { Develop calmly and prepare kingside castling. [%cal Gf8e7] }
  8. Bd3
  8... O-O { Castle early before releasing central tension. [%cal Ge8g8] }
  9. O-O
  9... exf4 { Open the e5 square for Black's pieces. [%cal Ge5f4] }
  10. Bxf4
  10... Qb6+ { Seize the initiative with a disruptive check hitting b2. [%cal Gd8b6,Rb6b2] }
  11. Kh1
  11... Be6 { Complete development with strong central control. [%cal Gc8e6] }
)
6... e6! { The main Richter-Rauzer reply: blunt the g5 bishop and reinforce d5. [%cal Ge7e6] [%csl Gd5] }
7. Qd2
7... a6 { Prevent Ndb5 and prepare queenside counterplay with ...b5. [%cal Ga7a6,Gb7b5] }
8. O-O-O
8... Bd7 { Protect the c6 knight and connect the rooks for queenside action. [%cal Gc8d7] }
9. f4
9... Be7 { Break the pin cleanly and prepare ...b5 or ...h6. [%cal Gf8e7] }
10. Nf3
10... b5! { Launch immediate queenside counterplay against White's king. [%cal Gb7b5,Rb5b4] [%csl Gb5] }
11. Bxf6
11... gxf6 { Recapture toward the center to keep the bishop pair and open the g-file. [%cal Gg7f6] }
12. Kb1
12... Qb6 { Step off the d-file and prepare ...O-O-O with sharp, rich play. [%cal Gd8b6] }
`,
    exercisesBySanPly: {
      'e6:12': {
        prompt: 'In the Richter-Rauzer Attack (6.Bg5), why is 6...e6 Black’s main response?',
        choices: [
          'It blunts the g5 bishop, reinforces d5, and prepares ...a6, ...Bd7, and ...Be7 with solid counterplay',
          'It immediately wins the g5 bishop',
          'It forces a queen trade on d1',
        ],
        answerIndex: 0,
        explanation:
          '6...e6 keeps Black’s central structure resilient and sets up a counterattacking setup with ...a6, ...Bd7, and ...b5.',
      },
      'Qb6:12': {
        prompt: 'Against the Sozin Attack (6.Bc4), what is the point of 6...Qb6?',
        choices: [
          'It attacks the d4 knight and eyes b2, forcing the knight away from the center before Black plays ...e6',
          'It threatens checkmate on f2',
          'It prepares castling queenside on move 7',
        ],
        answerIndex: 0,
        explanation:
          '6...Qb6 uses a tactical tempo against d4 so White’s knight retreats to b3 before Black shuts down the c4 bishop with ...e6.',
      },
      'Ng4:12': {
        prompt: 'When White plays 6.Be3 without f3 in the Classical Sicilian, why is 6...Ng4 so effective?',
        choices: [
          'It immediately attacks White’s dark-squared bishop, forcing concessions or winning the bishop pair',
          'It threatens ...Nxh2 winning the rook',
          'It forces White to castle kingside',
        ],
        answerIndex: 0,
        explanation:
          'With no f3 pawn covering g4, 6...Ng4 hits the e3 bishop right away and gives Black active dark-square play with ...Bg7.',
      },
    },
  },
  {
    id: 'catalog-modern-defense-black',
    title: 'Modern Defense',
    eco: 'B06',
    color: 'b',
    category: '1.e4',
    tags: ['Hypermodern', 'Positional', 'Semi-Open'],
    description:
      'Ultra-flexible hypermodern defense (1...g6 2...Bg7) that delays ...Nf6 to keep ...e5, ...c5, and ...b5 counterstrikes open against the Standard 3.Nc3, Classical 3.Nf3, Averbakh 3.c4, Austrian 3.f4, 3.Bc4, 4.f4, and 4.Nf3.',
    variations: [
      'Standard Line (3.Nc3 d6 4.Be3)',
      '4.f4 Hippo-Austrian',
      '4.Nf3 Flexible Setup',
      'Classical 3.Nf3',
      'Averbakh System (3.c4)',
      'Austrian-Style (3.f4)',
      'Bishop Attack (3.Bc4)',
    ],
    pgn: `
[Event "Modern Defense"]
[Site "Chess Lab"]

1. e4
1... g6 { Hypermodern provocation: invite White to build a broad center while preparing the g7 sniper bishop. [%cal Gg7g6,Gf8g7] [%csl Gg7] }
2. d4
2... Bg7 { Fianchetto immediately to aim down the h8-a1 diagonal without committing the g8 knight yet. [%cal Gf8g7,Gg7d4] [%csl Gd4] }
3. Nc3 { The Standard Line: White reinforces e4 and prepares Be3, Nf3, or f4. }
(3. Nf3 { The Classical 3.Nf3: White develops smoothly before choosing Be2 or Bc4. }
  3... d6 { Control e5 and prepare flexible development. [%cal Gd7d6] }
  4. Be2
  4... Nf6 { Now attack e4 with tempo to transpose into a favorable Pirc-style structure. [%cal Gg8f6,Rf6e4] }
  5. Nc3
  5... O-O { Castle early and stay ready for ...c6 and ...e5. [%cal Ge8g8] }
  6. O-O
  6... c6 { Control d5 and b5 while preparing queenside activity. [%cal Gc7c6] }
  7. a4
  7... a5 { Fix the queenside and open the b4 square for the knight. [%cal Ga7a5] }
  8. h3
  8... Na6 { Reroute smoothly to b4 or c7. [%cal Gb8a6,Ga6b4] }
  9. Re1
  9... Nb4 { Plant the knight on a strong queenside outpost. [%cal Ga6b4] }
)
(3. c4 { The Averbakh System: White claims maximum space with c4, d4, and e4. }
  3... d6 { Prepare ...Nc6 and ...e5 to challenge the massive pawn center. [%cal Gd7d6] }
  4. Nc3
  4... Nc6 { Immediately pressure d4 while keeping the g7 bishop unblocked! [%cal Gb8c6,Rc6d4] }
  5. Be3
  5... e5! { Strike the center directly and fight for dark squares. [%cal Ge7e5,Re5d4] [%csl Gd4] }
  6. d5
  6... Nce7 { Reroute smoothly to prepare the thematic ...f5 kingside counterattack. [%cal Gc6e7,Gf7f5] }
  7. g4
  7... f5! { Blow open the kingside immediately before White can consolidate. [%cal Gf7f5,Rf5g4] [%csl Gf5] }
  8. gxf5
  8... gxf5 { Open the g-file and maintain a strong central presence. [%cal Gg6f5] }
  9. Qh5+
  9... Ng6 { Block the check cleanly and defend f5. [%cal Ge7g6] }
  10. exf5
  10... Qh4! { Force the queens off or seize active dark-square counterplay. [%cal Gd8h4,Rh4h5] }
)
(3. f4 { The Austrian-Style 3.f4: White builds a three-pawn center immediately. }
  3... d5! { Strike the center at once before White plays Nf3 and Nc3. [%cal Gd7d5,Rd5e4] [%csl Gd5] }
  4. e5
  4... h5 { Fix the kingside and clear h6 for the knight to reach f5. [%cal Gh7h5,Gg8h6] }
  5. Nf3
  5... Nh6 { Route the knight toward the prized f5 square. [%cal Gg8h6,Gh6f5] }
  6. Be2
  6... O-O { Castle early before launching ...c5. [%cal Ge8g8] }
  7. O-O
  7... c5! { Undermine White's d4 pawn immediately. [%cal Gc7c5,Rc5d4] }
  8. c3
  8... cxd4 { Open the c-file and activate the queenside. [%cal Gc5d4] }
  9. cxd4
  9... Nc6 { Pile pressure on d4 and prepare ...Nf5 or ...Bg4. [%cal Gb8c6,Rc6d4] }
)
(3. Bc4 { The Bishop Attack: White develops actively toward f7. }
  3... d6 { Keep e5 covered and prepare ...c6 and ...d5. [%cal Gd7d6] }
  4. Nf3
  4... c6 { Prepare the freeing ...d5 central strike. [%cal Gc7c6,Gd6d5] }
  5. O-O
  5... d5! { Gain central space with tempo against the c4 bishop. [%cal Gd6d5,Rd5c4] }
  6. exd5
  6... cxd5 { Establish a solid central pawn while activating the queenside. [%cal Gc6d5] }
  7. Bb5+
  7... Bd7 { Offer a favorable trade of light-squared bishops. [%cal Gc8d7] }
  8. Bxd7+
  8... Qxd7 { Recapture cleanly and prepare ...Nc6 and ...Nf6. [%cal Gd8d7] }
  9. c3
  9... Nc6 { Develop with complete equality and active pieces. [%cal Gb8c6] }
)
3... d6 { Solidify e5 while keeping ...a6-...b5 and ...c6 open. [%cal Gd7d6] }
4. Be3 { White aims for a 150-Attack setup with Qd2 and O-O-O. }
(4. f4 { The 4.f4 Hippo-Austrian: White pushes f4 to seize central space. }
  4... a6 { Prepare fast ...b5 queenside expansion while keeping the g7 diagonal open. [%cal Ga7a6,Gb7b5] }
  5. Nf3
  5... b5 { Claim queenside space and prepare ...Bb7 to pressure e4. [%cal Gb7b5,Gc8b7] }
  6. Bd3
  6... Bb7 { Target White's e4 pawn from the long light-squared diagonal. [%cal Gc8b7,Rb7e4] }
  7. O-O
  7... Nd7 { Prepare ...c5 without blocking the b7 bishop. [%cal Gb8d7,Gc7c5] }
  8. e5
  8... Nh6 { Develop flexibly without getting hit by e5. [%cal Gg8h6] }
  9. Qe2
  9... O-O { Castle safely before striking the center with ...c5. [%cal Ge8g8] }
  10. Ne4
  10... c5! { Undermine White's broad center with active counterplay. [%cal Gc7c5,Rc5d4] }
)
(4. Nf3 { The 4.Nf3 Flexible Setup: White develops naturally before committing the bishops. }
  4... a6 { Prepare queenside counterplay with ...b5 or a Hippo setup. [%cal Ga7a6] }
  5. a4
  5... b6 { Prepare ...Bb7 to contest the central light squares. [%cal Gb7b6,Gc8b7] }
  6. Bc4
  6... e6 { Blunt the c4 bishop and prepare ...Ne7. [%cal Ge7e6,Gg8e7] }
  7. O-O
  7... Ne7 { Develop smoothly without blocking the g7 bishop. [%cal Gg8e7] }
  8. Re1
  8... h6 { Control g5 and prepare ...Bb7 and ...Nd7. [%cal Gh7h6] }
  9. Bf4
  9... Bb7 { Aim at e4 and complete the double-fianchetto structure. [%cal Gc8b7] }
  10. Qd2
  10... Nd7 { Connect the pieces with a resilient, counterattacking fortress. [%cal Gb8d7] }
)
4... a6! { The signature Modern queenside plan: prepare ...b5 before committing the king. [%cal Ga7a6,Gb7b5] [%csl Gb5] }
5. Qd2
5... b5 { Seize queenside space and ready ...Bb7 and ...Nd7. [%cal Gb7b5,Gc8b7] }
6. f3
6... Nd7 { Develop flexibly and prepare ...Bb7 and ...c5. [%cal Gb8d7] }
7. h4
7... h5 { Stop h5-h6 and freeze White's kingside pawn storm. [%cal Gh7h5] }
8. Nh3
8... Bb7 { Activate the light-squared bishop on the long diagonal. [%cal Gc8b7,Gb7e4] }
9. Ng5
9... Rc8 { Prepare the thematic ...c5 break along the c-file. [%cal Ga8c8,Gc7c5] }
10. a4
10... b4 { Push past with tempo against the c3 knight. [%cal Gb5b4,Rb4c3] }
11. Ne2
11... c5! { Strike the center at the ideal moment with dynamic counterplay. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
`,
    exercisesBySanPly: {
      'Bg7:4': {
        prompt: 'How does the Modern Defense (1...g6 2...Bg7) differ from the Pirc Defense?',
        choices: [
          'Black delays ...Nf6, keeping the g7 bishop unblocked and staying flexible for ...a6-...b5, ...c5, or ...e5 counterstrikes',
          'Black never develops the g8 knight',
          'Black immediately sacrifices the f7 pawn',
        ],
        answerIndex: 0,
        explanation:
          'Delaying ...Nf6 avoids e4-e5 tempo gains and lets Black tailor the setup with ...a6-...b5, ...Nc6-...e5, or ...Ne7 depending on White’s choice.',
      },
      'a6:8': {
        prompt: 'After 3.Nc3 d6 4.Be3, what is the purpose of 4...a6?',
        choices: [
          'To launch fast queenside expansion with ...b5 and ...Bb7 before committing Black’s king',
          'To trap White’s e3 bishop',
          'To prepare ...Ra7 immediately',
        ],
        answerIndex: 0,
        explanation:
          '4...a6 followed by ...b5 and ...Bb7 generates immediate queenside counterplay and makes White’s O-O-O plan much riskier.',
      },
      'e5:10': {
        prompt: 'In the Averbakh System (3.c4 d6 4.Nc3 Nc6 5.Be3), why does Black play 5...e5?',
        choices: [
          'To fight directly for central dark squares and prepare ...Nce7 and ...f5 if White pushes d5',
          'To win White’s c4 pawn on the next move',
          'To force a queen trade on d1',
        ],
        answerIndex: 0,
        explanation:
          '5...e5 challenges White’s big center immediately; after 6.d5 Nce7, Black launches a fierce ...f5 kingside counterattack.',
      },
    },
  },
  {
    id: 'catalog-philidor-black',
    title: 'Philidor Defense',
    eco: 'C41',
    color: 'b',
    category: '1.e4',
    tags: ['Solid', 'Positional', 'Open'],
    description:
      'Rock-solid classical 1...e5 defense (2...d6) that avoids sharp Ruy Lopez and Italian theory, covering the Antoshin Main Line (4.Nxd4), 4.Qxd4, 4.Bc4, 3.Bc4 Italian-Style, 3.Nc3, 3.Bb5+ Check, and 3.c3.',
    variations: [
      'Antoshin Main Line (3.d4 exd4 4.Nxd4)',
      'Queen Recapture (4.Qxd4)',
      '4.Bc4 Gambit-Style',
      'Italian-Style (3.Bc4)',
      'Solid 3.Nc3 Setup',
      '3.Bb5+ Check Sideline',
      'Quiet 3.c3 Setup',
    ],
    pgn: `
[Event "Philidor Defense"]
[Site "Chess Lab"]

1. e4
1... e5 { Claim an equal share of the center immediately. [%cal Ge7e5] }
2. Nf3
2... d6 { The Philidor Defense: solidify e5 and keep the position structured and resilient. [%cal Gd7d6,Gd6e5] [%csl Ge5] }
3. d4 { The critical test: White immediately challenges Black's center. }
(3. Bc4 { Italian-Style 3.Bc4: White develops toward f7 before pushing d4. }
  3... Be7 { Develop calmly and avoid Ng5 tactics on f7. [%cal Gf8e7] }
  4. d4
  4... exd4 { Release tension cleanly now that the bishop is safely on e7. [%cal Ge5d4] }
  5. Nxd4
  5... Nf6 { Attack e4 with tempo. [%cal Gg8f6,Rf6e4] }
  6. Nc3
  6... O-O { Castle early and prepare ...Re8 and ...Bf8. [%cal Ge8g8] }
  7. O-O
  7... Re8 { Put pressure down the e-file immediately. [%cal Gf8e8,Re8e4] }
  8. Re1
  8... Bf8 { Tuck the bishop onto its classic defensive/active perch. [%cal Ge7f8] }
  9. Bg5
  9... h6 { Put the question to White's bishop right away. [%cal Gh7h6] }
  10. Bh4
  10... Nc6 { Challenge White's central d4 knight and equalize smoothly. [%cal Gb8c6,Rc6d4] }
)
(3. Nc3 { Solid 3.Nc3: White develops naturally before choosing d4. }
  3... Nf6 { Develop and pressure e4 immediately. [%cal Gg8f6,Rf6e4] }
  4. d4
  4... Nbd7 { The Hanham structure: maintain the strong e5 outpost. [%cal Gb8d7,Gd7e5] }
  5. Bc4
  5... Be7 { Develop calmly and shield f7. [%cal Gf8e7] }
  6. O-O
  6... O-O { Castle safely before expanding with ...c6 and ...b5. [%cal Ge8g8] }
  7. a4
  7... c6 { Control d5 and b5 while preparing ...Qc7 or ...b6. [%cal Gc7c6] }
  8. Re1
  8... h6 { Prevent Bg5 pins and keep a fortress-like setup. [%cal Gh7h6] }
  9. h3
  9... Re8 { Overprotect e5 and prepare ...Bf8 with a rock-solid position. [%cal Gf8e8] }
)
(3. Bb5+ { The 3.Bb5+ Check: White hopes to disrupt Black's development. }
  3... c6 { Gain space with tempo against the bishop. [%cal Gc7c6,Rc6b5] }
  4. Be2
  4... Nf6 { Attack e4 and develop naturally. [%cal Gg8f6,Rf6e4] }
  5. Nc3
  5... Be7 { Prepare kingside castling cleanly. [%cal Gf8e7] }
  6. O-O
  6... O-O { Tuck the king away safely. [%cal Ge8g8] }
  7. d4
  7... Nbd7 { Keep the Hanham e5 stronghold intact. [%cal Gb8d7] }
  8. a4
  8... Re8 { Reinforce e5 and prepare ...Bf8. [%cal Gf8e8] }
  9. Re1
  9... Bf8 { Complete the classic Philidor regrouping with full equality. [%cal Ge7f8] }
)
(3. c3 { Quiet 3.c3: White plans d4 slowly like a Ponziani. }
  3... Nf6 { Attack e4 right away. [%cal Gg8f6,Rf6e4] }
  4. Be2
  4... Be7 { Develop smoothly and ready castling. [%cal Gf8e7] }
  5. O-O
  5... O-O { Castle safely before contesting the center. [%cal Ge8g8] }
  6. Qc2
  6... Nc6 { Develop actively and control d4. [%cal Gb8c6] }
  7. d4
  7... Re8 { Pressure the e-file and prepare ...Bf8. [%cal Gf8e8] }
  8. Re1
  8... Bf8 { Clear the e-file for the rook. [%cal Ge7f8] }
  9. Nbd2
  9... exd4 { Open the center at the right moment. [%cal Ge5d4] }
  10. cxd4
  10... d5! { Strike back in the center and equalize immediately. [%cal Gd6d5,Rd5e4] }
)
3... exd4! { The Antoshin Variation: liquidate the center early to avoid being cramped and get active piece play. [%cal Ge5d4] }
4. Nxd4 { White recaptures centrally with the knight. }
(4. Qxd4 { Queen Recapture: White develops the queen early to pressure g7 and d6. }
  4... Nc6 { Develop with tempo against the queen. [%cal Gb8c6,Rc6d4] }
  5. Bb5
  5... Bd7 { Break the pin immediately and threaten ...Nxd4. [%cal Gc8d7] }
  6. Bxc6
  6... Bxc6 { Claim the bishop pair and eye the e4 pawn. [%cal Gd7c6,Rc6e4] }
  7. Nc3
  7... Nf6 { Develop harmoniously and prepare ...Be7 and ...O-O. [%cal Gg8f6] }
  8. Bg5
  8... Be7 { Break the pin cleanly. [%cal Gf8e7] }
  9. O-O-O
  9... O-O { Castle safely with the bishop pair and counterplay along the e-file. [%cal Ge8g8] }
  10. Rhe1
  10... Re8 { Contest the open e-file with a balanced, active game. [%cal Gf8e8] }
)
(4. Bc4 { The 4.Bc4 Sideline: White develops quickly before recapturing on d4. }
  4... Nf6 { Attack e4 and develop with tempo. [%cal Gg8f6,Rf6e4] }
  5. O-O
  5... Be7 { Prepare kingside castling cleanly. [%cal Gf8e7] }
  6. Re1
  6... O-O { Castle early and keep the king safe. [%cal Ge8g8] }
  7. Nxd4
  7... Nc6 { Challenge White's central knight immediately. [%cal Gb8c6,Rc6d4] }
  8. Nc3
  8... Re8 { Activate the rook along the half-open e-file. [%cal Gf8e8] }
  9. h3
  9... Bf8 { Tuck the bishop on f8 so the rook has full scope on the e-file. [%cal Ge7f8] }
)
4... Nf6 { Develop with tempo by attacking e4. [%cal Gg8f6,Rf6e4] }
5. Nc3
5... Be7 { Prepare kingside castling and clear the e-file for the rook. [%cal Gf8e7] }
6. Be2
6... O-O { Castle early to activate the f8 rook. [%cal Ge8g8] }
7. O-O
7... Re8 { Seize the half-open e-file and prepare ...Bf8. [%cal Gf8e8,Re8e4] }
8. f4
8... Bf8! { The classic Philidor maneuver: clear the e-file for the rook and pressure e4. [%cal Ge7f8,Ge8e4] [%csl Gf8] }
9. Bf3
9... c5! { Kick the d4 knight and grab queenside space. [%cal Gc7c5,Rc5d4] [%csl Rd4] }
10. Nb3
10... Nc6 { Develop actively and control d4 and e5. [%cal Gb8c6] }
11. Be3
11... Be6 { Complete development with active, harmonious counterplay. [%cal Gc8e6] }
`,
    exercisesBySanPly: {
      'exd4:6': {
        prompt: 'Why is 3...exd4 (the Antoshin Variation) a practical choice against 3.d4 in the Philidor?',
        choices: [
          'It immediately relieves central tension, opens the e-file for ...Re8, and avoids cramped passive positions',
          'It wins the d4 pawn permanently',
          'It forces White to play 4.Bc4',
        ],
        answerIndex: 0,
        explanation:
          'Capturing on d4 gives Black clear, active piece play with ...Nf6, ...Be7, ...O-O, and ...Re8 targeting White’s e4 pawn.',
      },
      'Be7:10': {
        prompt: 'After 3.d4 exd4 4.Nxd4 Nf6 5.Nc3, what is Black’s plan with 5...Be7?',
        choices: [
          'Castle quickly, bring the rook to e8, and reroute the bishop to f8 to pressure White’s e4 pawn',
          'Trade bishops on g5 immediately',
          'Play ...g5 and attack White’s kingside on move 6',
        ],
        answerIndex: 0,
        explanation:
          '5...Be7 leads to the classic Philidor setup: ...O-O, ...Re8, and ...Bf8, giving Black a rock-solid kingside and strong pressure on e4.',
      },
      'Bf8:16': {
        prompt: 'Why does Black retreat 8...Bf8 after 7...Re8 8.f4 in the Antoshin Philidor?',
        choices: [
          'It opens the e-file for the rook to pressure e4 while defending g7 and preparing ...c5 counterplay',
          'Because the e7 bishop is trapped',
          'To prepare ...Nh5 on move 9',
        ],
        answerIndex: 0,
        explanation:
          '8...Bf8 is a signature Philidor maneuver: the bishop defends the kingside solidly while uncovering the e8 rook against White’s e4 pawn.',
      },
    },
  },
];

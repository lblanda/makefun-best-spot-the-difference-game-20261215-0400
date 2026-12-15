// shots.js — screenshot staging: ?shot=<name> drives the real game into a
// representative state (found markers, a live hint, a completion) so the
// entry screenshots are honest renders of play, never mock-ups.

export function applyShot(game, name) {
  const find = (indices) => {
    for (const i of indices) {
      game.found.add(i);
      game.foundLabels.push(game.scene.diffs[i].label);
    }
  };
  if (name === 'cover') {
    game.startScene(0);
    find([0, 3, 4, 7]);
    game.sceneScore = 445;
    game.streak = 3;
    game.bestStreak = 3;
    game.timeLeft = 134;
    game.cursor = { x: 238, y: 176 };
    game.hover = { x: 238, y: 176 };
    game.say('Found it — the dock cat wandered off. 4 to go!');
  } else if (name === 'market') {
    game.progress[0] = { done: true, stars: 3, best: 980 };
    game.startScene(1);
    find([1, 2, 4, 5, 8]);
    game.sceneScore = 610;
    game.streak = 4;
    game.bestStreak = 4;
    game.timeLeft = 74;
    game.hintsLeft = 2;
    game.hintsUsed = 1;
    game.hint = { index: 3, until: game.now + 999 };
    game.hover = { x: 196, y: 352 };
    game.say('The gold ring marks the neighbourhood — the exact spot is yours to find.');
  } else if (name === 'workshop') {
    game.progress[0] = { done: true, stars: 3, best: 980 };
    game.progress[1] = { done: true, stars: 2, best: 870 };
    game.progress[2] = { done: true, stars: 2, best: 905 };
    game.startScene(3);
    find([0, 1, 3, 4, 8, 10]);
    game.sceneScore = 655;
    game.streak = 2;
    game.misses = 2;
    game.timeLeft = 41;
    game.hintsLeft = 1;
    game.hover = { x: 388, y: 244 };
    game.say('Found it — the hammer vanished. 6 to go!');
  } else if (name === 'complete') {
    game.progress[0] = { done: true, stars: 3, best: 980 };
    game.progress[1] = { done: true, stars: 2, best: 870 };
    game.startScene(2);
    find(game.scene.diffs.map((d, i) => i));
    game.sceneScore = 1125;
    game.misses = 1;
    game.hintsUsed = 1;
    game.bestStreak = 6;
    game.timeLeft = 47;
    game.completeScene();
  } else if (name === 'garden' || name === 'observatory') {
    game.startScene(name === 'garden' ? 2 : 4);
    find([0, 2, 5]);
    game.sceneScore = 330;
    game.streak = 2;
    game.timeLeft = 96;
    game.hover = { x: 290, y: 200 };
  } else if (name === 'menu') {
    game.progress[0] = { done: true, stars: 3, best: 980 };
    game.progress[1] = { done: true, stars: 2, best: 870 };
    game.totalScore = 1850;
    game.mode = 'menu';
  }
  return ['cover', 'market', 'workshop', 'complete', 'menu', 'garden', 'observatory'].includes(name);
}

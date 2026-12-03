const MAX_ENEMIES = 6;

let enemies = [];
let spawnTimer = 0;
let nextSpawn = 2;

function createEnemy(x, vx) {
  return {
    x: x,
    y: floor.y - 32,
    w: 32,
    h: 32,
    vx: vx,
    alive: true
  };
}

function resetEnemies() {
  enemies = [];
  enemies.push(createEnemy(200, 80));
  enemies.push(createEnemy(380, -120));
  enemies.push(createEnemy(540, 60));
  spawnTimer = 0;
  nextSpawn = (score < 5) ? (2 + Math.random() * 2) : (1 + Math.random() * 2);
}

function spawnEnemies(dt) {
  spawnTimer = spawnTimer + dt;
  if (spawnTimer >= nextSpawn) {
    if (enemies.length < MAX_ENEMIES) {
      if (Math.random() < 0.5) {
        enemies.push(createEnemy(0, 100));
      } else {
        enemies.push(createEnemy(canvas.width - 32, -100));
      }
    }
    spawnTimer = 0;
    nextSpawn = (score < 5) ? (2 + Math.random() * 2) : (1 + Math.random() * 2);
  }
}

function updateEnemies(dt) {
  for (const enemy of enemies) {
    enemy.x = enemy.x + enemy.vx * dt;

    if (enemy.x < 0) {
      enemy.x = 0;
      enemy.vx = -enemy.vx;
    }
    if (enemy.x + enemy.w > canvas.width) {
      enemy.x = canvas.width - enemy.w;
      enemy.vx = -enemy.vx;
    }
  }
}

function collideWithEnemies(prevBottom) {
  for (const enemy of enemies) {
    if (aabb(player, enemy) && prevBottom <= enemy.y && player.vy > 0) {
      enemy.alive = false;
      player.vy = -JUMP_SPEED / 2;
      score = score + 1;
    } else if (aabb(player, enemy) && player.hitTimer <= 0) {
      player.hp = player.hp - 1;
      player.hitTimer = HIT_TIME;
    }
  }
  enemies = enemies.filter((enemy) => enemy.alive);
}

function drawEnemies() {
  ctx.fillStyle = "#4ecdc4";
  for (const enemy of enemies) {
    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
  }
}
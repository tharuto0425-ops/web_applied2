const MAX_JUMPS = 2;
const FALL_GRAVITY_RATE = 2;
const MAX_HP = 3;
const HIT_TIME = 1;
const MOVE_SPEED = 300;
const JUMP_SPEED = 700;

const player = {
  x: 80,
  y: 20,
  w: 32,
  h: 32,
  vx: 0,
  vy: 0,
  isGrounded: false,
  jumpsLeft: MAX_JUMPS,
  hp: MAX_HP,
  hitTimer: 0
};

const keys = {};

document.addEventListener("keydown", (e) => {
  keys[e.code] = true;
  if (e.code === "Space" && player.jumpsLeft > 0) {
    player.vy = -JUMP_SPEED;
    player.jumpsLeft = player.jumpsLeft - 1;
    player.isGrounded = false;
  }
});

document.addEventListener("keyup", (e) => {
  keys[e.code] = false;
});

function resetPlayer() {
  player.x = 80;
  player.y = 20;
  player.vx = 0;
  player.vy = 0;
  player.jumpsLeft = MAX_JUMPS;
  player.hp = MAX_HP;
  player.hitTimer = 0;
}

function updatePlayer(dt) {
  player.vx = 0;
  if (keys["ArrowLeft"] || keys["KeyA"]) {
    player.vx = -MOVE_SPEED;
  }
  if (keys["ArrowRight"] || keys["KeyD"]) {
    player.vx = MOVE_SPEED;
  }

  let gravity = 980;
  if (player.vy > 0) {
    gravity = gravity * FALL_GRAVITY_RATE;
  }

  player.vy = player.vy + gravity * dt;
  player.x = player.x + player.vx * dt;
  player.y = player.y + player.vy * dt;

  if (player.hitTimer > 0) {
    player.hitTimer = player.hitTimer - dt;
  }
}

function drawPlayer() {
  if (player.hitTimer > 0) {
    ctx.globalAlpha = 0.4;
  }

  ctx.fillStyle = "#ff6b6b";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  ctx.globalAlpha = 1;
}
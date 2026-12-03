const MAX_JUMPS = 2;
const FALL_GRAVITY_RATE = 2;
const MAX_HP = 3;
const HIT_TIME = 1;
const MOVE_SPEED = 300;
const JUMP_SPEED = 700;

// 鳥画像の読み込み
const playerImg = new Image();
playerImg.src = "7-3_bird.png";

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
  hitTimer: 0,
  frameTimer: 0,
  frameIndex: 0,
  state: "idle" // プレイヤーの状態（"idle", "run", "jump" など）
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
  player.isGrounded = false;
  player.jumpsLeft = MAX_JUMPS;
  player.hp = MAX_HP;
  player.hitTimer = 0;
  player.frameTimer = 0;
  player.frameIndex = 0;
  player.state = "idle";
}

function updatePlayer(dt) {
  // 左右移動
  player.vx = 0;
  if (keys["ArrowLeft"] || keys["KeyA"]) {
    player.vx = -MOVE_SPEED;
  }
  if (keys["ArrowRight"] || keys["KeyD"]) {
    player.vx = MOVE_SPEED;
  }

  // 重力
  let gravity = 980;
  if (player.vy > 0) {
    gravity = gravity * FALL_GRAVITY_RATE;
  }

  player.vy = player.vy + gravity * dt;
  player.x = player.x + player.vx * dt;
  player.y = player.y + player.vy * dt;

  // プレイヤーの状態を決定（場面切り替え用）
  if (!player.isGrounded) {
    player.state = "jump";
  } else if (player.vx !== 0) {
    player.state = "run";
  } else {
    player.state = "idle";
  }

  // コマ送りタイマー
  player.frameTimer += dt;
  if (player.frameTimer >= 0.15) {
    player.frameTimer = 0;
    player.frameIndex = (player.frameIndex + 1) % 2; // 2コマでループ
  }

  // 当たらない時間のカウントダウン
  if (player.hitTimer > 0) {
    player.hitTimer = player.hitTimer - dt;
  }
}

function drawPlayer() {
  // 当たらない時間（無敵時間）は半透明にする
  if (player.hitTimer > 0) {
    ctx.globalAlpha = 0.4;
  }

  if (playerImg.complete && playerImg.naturalWidth !== 0) {
    // 状態（state）に合わせて画像の切り出し段（sy）を決める
    let row = 0; // 0段目：idle
    if (player.state === "run") {
      row = 1;  // 1段目：走る
    } else if (player.state === "jump") {
      row = 2;  // 2段目：ジャンプ
    }

    const sx = player.frameIndex * 32; // 横の切り出し位置 (0, 32, 64...)
    const sy = row * 32;               // 縦の切り出し位置 (0, 32, 64...)

    // 9つの引数で画像を切り出して描画
    ctx.drawImage(
      playerImg,
      sx, sy, 32, 32,       // 切り出す位置と大きさ（32x32）
      player.x, player.y, player.w, player.h // 画面に描く位置と大きさ
    );
  } else {
    ctx.fillStyle = "#ff6b6b";
    ctx.fillRect(player.x, player.y, player.w, player.h);
  }

  // 不透明度を戻す
  ctx.globalAlpha = 1;
}
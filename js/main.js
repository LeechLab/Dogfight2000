"use strict";
const app = new PIXI.Application();
let gameOverScoreLabel;
let sceneWidth, sceneHeight;
let audio_preventer = false;
let warningAudioCooldown = 0;
let warningQueue = [];
let isPlayingWarningSound = false;
let stage;
let speed = 0;
let isAlive = true;
let assets;
let camX = 0;
let camY = 0;
let camPushX = 0;
let camPushY = 0;
let thrustX = 0;
let triangulateTimer = 1;
let triangulate;
let closestEnemy = -1;
let thrustY = 0;
let playerX = 0;
let playerY = 20000;
let animationframeCounter = 0;
let animationframeCounter2 = 0;
let playerCostume = 0;
let timer = 0;
let goverlay2Timer = 0;
let playerAngle = 0;
let hitSound;
let playerAngleAcceleration = 0;
let view = 0.5;
let viewchanger = 0.25;
let startScene;
let distanceToCamera = 0;
let fireProp;
let missileLockOn = 0;
let enemySpawnTimer = 5;
let fuel = 100;
let jetProp,
  jetProp2,
  damageLeftPlayed = 0,
  damageRightPlayed = 0;
let jetHealth = 100,
  jetHealth2 = 100,
  hullHealth = 100,
  jetOnFire = 0,
  jetOnFire2 = 0;
let volume = 0;
let jet_sounder = 0;
let master_volume = 0.25;
let bulletTexture, missileTexture;
let backgroundLayer, gameLayer, foregroundLayer;
let HUD = [];
let indicators = [];
let messages = [];
let indicatorsTextures = {};
let enemies = [];
let titleUI;
let mmbg = -1;
let mm_bg_elements = [];
let playermissiletargetsX = [];
let playermissiletargetsY = [];
let enemymissiletargetsX = [];
let enemymissiletargetsY = [];
let gameEnding = false;
let backgroundInfo;
let UI_COLOR = "#ff0000";
let UI_PADDING = 10;
let UI_SIZE = 20;
let screenLength = 0;
let textures_done = false;
let gameScene,
  spaceTexture,
  spaceSprite,
  player,
  information,
  scoreLabel,
  lifeLabel,
  stallSound,
  altitudeSound,
  pullupSound,
  terrainSound,
  overgSound,
  overspeedClicks,
  overSpeed,
  jet_start,
  jet_continue,
  pulse,
  brake,
  brake_continue,
  contrailer,
  brake_sounder = 0,
  blackOutTimer = 0,
  engine,
  engine2,
  minigun_start,
  minigun_continue,
  wind,
  sonicboom,
  clear_audio,
  miniguner = 0,
  error,
  flareSound,
  fireSound,
  damageLeft,
  damageRight,
  onFireSound,
  waterSound,
  fuelLowSound,
  bingoSound,
  fuelLowSounder = true,
  bingoSounder = true,
  flightControls,
  flightControler = true,
  radarLock,
  fireMissile,
  missileLaunch,
  missileflying,
  missileClose,
  missileFar,
  explosion1Sound,
  explosion2Sound,
  explosion3Sound,
  explosion4Sound,
  explosion5Sound,
  tookHit,
  killSound;
let projectiles = [];
let explosion = [];
let missiles = [];
const SPEED_OF_SOUND = 2775;
let environment = [];
let gameOverScene;
let canMove = false;
let contrails = [];
let flares = [];
let fires = [];
let smokes = [];
let bullets = [];
let explosions = [];
let explosionTextures;
let score = 0;
let highscore = 0;
let killCount = 0;
let life = 100;
let levelNum = 1;
let sonic = false;
let paused = false;
let goverlay;
let goverlay2;
const keys = {};
const pressedKeys = {};

window.addEventListener("keydown", (e) => {
  if (e.repeat) return;
  if (!pressedKeys[e.code] || pressedKeys[e.code] === 0) {
    pressedKeys[e.code] = 2;
  }
});
window.addEventListener("keyup", (e) => {
  pressedKeys[e.code] = 0;
});
window.addEventListener("keydown", (e) => {
  keys[e.code] = true;
});
window.addEventListener("keyup", (e) => {
  keys[e.code] = false;
});
loadImages();
async function loadImages() {
  PIXI.Assets.addBundle("sprites", {
    player0: "images/Player/player-0.png",
    player1: "images/Player/player-1.png",
    player2: "images/Player/player-2.png",
    player3: "images/Player/player-3.png",
    player4: "images/Player/player-4.png",
    player5: "images/Player/player-5.png",
    player6: "images/Player/player-6.png",
    player7: "images/Player/player-7.png",
    player8: "images/Player/player-8.png",
    player9: "images/Player/player-9.png",
    player10: "images/Player/player-10.png",
    player11: "images/Player/player-11.png",
    player12: "images/Player/player-12.png",
    player13: "images/Player/player-13.png",
    player14: "images/Player/player-14.png",
    player15: "images/Player/player-15.png",
    enemy0: "images/Enemy/enemy-0.png",
    enemy1: "images/Enemy/enemy-1.png",
    enemy2: "images/Enemy/enemy-2.png",
    enemy3: "images/Enemy/enemy-3.png",
    enemy4: "images/Enemy/enemy-4.png",
    enemy5: "images/Enemy/enemy-5.png",
    enemy6: "images/Enemy/enemy-6.png",
    enemy7: "images/Enemy/enemy-7.png",
    enemy8: "images/Enemy/enemy-8.png",
    enemy9: "images/Enemy/enemy-9.png",
    enemy10: "images/Enemy/enemy-10.png",
    enemy11: "images/Enemy/enemy-11.png",
    enemy12: "images/Enemy/enemy-12.png",
    enemy13: "images/Enemy/enemy-13.png",
    enemy14: "images/Enemy/enemy-14.png",
    enemy15: "images/Enemy/enemy-15.png",
    jetProp: "images/Particles/propulsion.png",
    contrail: "images/Particles/contrail.png",
    sonic: "images/Particles/vapor cone.png",
    flare: "images/Particles/flare.png",
    fire: "images/Particles/fire.png",
    arrow: "images/UI/arrow.png",
    triangulate: "images/UI/triangulate.png",
    pdebris0: "images/Particles/player-debris/debris-0.png",
    pdebris1: "images/Particles/player-debris/debris-1.png",
    pdebris2: "images/Particles/player-debris/debris-2.png",
    pdebris3: "images/Particles/player-debris/debris-3.png",
    pdebris4: "images/Particles/player-debris/debris-4.png",
    pdebris5: "images/Particles/player-debris/debris-5.png",
    pdebris6: "images/Particles/player-debris/debris-6.png",
    pdebris7: "images/Particles/player-debris/debris-7.png",
    pdebris8: "images/Particles/player-debris/debris-8.png",
    edebris0: "images/Particles/enemy-debris/debris-0.png",
    edebris1: "images/Particles/enemy-debris/debris-1.png",
    edebris2: "images/Particles/enemy-debris/debris-2.png",
    edebris3: "images/Particles/enemy-debris/debris-3.png",
    edebris4: "images/Particles/enemy-debris/debris-4.png",
    edebris5: "images/Particles/enemy-debris/debris-5.png",
    edebris6: "images/Particles/enemy-debris/debris-6.png",
    edebris7: "images/Particles/enemy-debris/debris-7.png",
    edebris8: "images/Particles/enemy-debris/debris-8.png",
    edebris9: "images/Particles/enemy-debris/debris-9.png",
    explosion0: "images/Particles/explosion/explosion-0.png",
    explosion1: "images/Particles/explosion/explosion-0.png",
    explosion2: "images/Particles/explosion/explosion-0.png",
  });
  assets = await PIXI.Assets.loadBundle("sprites");
  const GEO = new FontFace(
    "Geo",
    "url(fonts/Geo-Regular.ttf?v=" + Date.now() + ")",
  );
  await GEO.load();
  document.fonts.add(GEO);
  await document.fonts.ready;
  setup();
}
async function setup() {
  await app.init({
    resizeTo: window,
    canvas: document.querySelector("canvas"),
    background: "#7aaed1",
  });
  Howler.volume(0);
  stage = app.stage;
  sceneWidth = app.renderer.width;
  sceneHeight = app.renderer.height;
  startScene = new PIXI.Container();
  stage.addChild(startScene);
  gameScene = new PIXI.Container();
  startScene.visible = true;
  gameScene.visible = false;
  stage.addChild(gameScene);
  gameOverScene = new PIXI.Container();
  gameOverScene.visible = false;
  stage.addChild(gameOverScene);
  if (localStorage.getItem("highscore") !== null)
    highscore = JSON.parse(localStorage.getItem("highscore"));
  await setTitlePage();
  await changeMainMenuBackground(0);
  indicatorsTextures = {
    fire: await PIXI.Assets.load("images/UI/indicators/indicator-fire.png"),
    sonic_melt: await PIXI.Assets.load(
      "images/UI/indicators/indicator-sonic-melt.png",
    ),
    space: await PIXI.Assets.load("images/UI/indicators/indicator-space.png"),
  };
  backgroundLayer = new PIXI.Container();
  gameLayer = new PIXI.Container();
  foregroundLayer = new PIXI.Container();
  gameScene.addChild(backgroundLayer);
  gameScene.addChild(gameLayer);
  gameScene.addChild(foregroundLayer);
  fireProp = new Particle(assets.fire);
  jetProp = new Particle(assets.jetProp);
  jetProp2 = new Particle(assets.jetProp);
  gameLayer.addChild(jetProp);
  gameLayer.addChild(jetProp2);
  gameLayer.addChild(fireProp);
  fireProp.visible = false;
  player = new Player(assets.player0);
  player.rotation = -Math.PI / 2;
  gameLayer.addChild(player);
  bulletTexture = await PIXI.Assets.load("images/Projectiles/Bullet.png");
  missileTexture = await PIXI.Assets.load("images/Projectiles/Missile.png");
  spaceTexture = await PIXI.Assets.load("images/Environment/space.png");
  spaceSprite = new PIXI.Sprite(spaceTexture);
  spaceSprite.alpha = 0;
  backgroundLayer.addChildAt(spaceSprite, 0);
  ((triangulate = new Arrow(assets.triangulate)),
    foregroundLayer.addChild(triangulate));
  triangulate.tint = UI_COLOR;
  triangulate.zIndex = 100;
  Howler.stop();
  await loadBackgroundTextures();
  await createHUD();
  renderGBlack();
  await loadAudio();
  camX = app.screen.width;
  camY = -app.screen.height;
  hitSound.volume(0);
  engine2.volume(0);
  explosion1Sound.volume(0);
  explosion2Sound.volume(0);
  explosion3Sound.volume(0);
  explosion4Sound.volume(0);
  explosion5Sound.volume(0);
  app.ticker.add(gameLoop);
  paused = false;
  textures_done = true;
}
async function setTitlePage() {
  titleUI = new PIXI.Sprite(await PIXI.Assets.load("images/UI/Title.png"));
  titleUI.anchor.set(0.5);
  titleUI.x = app.screen.width / 2;
  titleUI.tint = UI_COLOR;
  titleUI.y = -10000;
  startScene.addChild(titleUI);
  let objects = [];
  objects[0] = new PIXI.BitmapText({
    text: "Developed By NandoWando & RickyDaRick",
    style: {
      fill: UI_COLOR,
      fontSize: 48,
      fontFamily: "Geo",
    },
  });
  objects[0].y = 75;
  objects[0].anchor.set(0.5);
  titleUI.addChild(objects[0]);

  objects[1] = new PIXI.BitmapText({
    text: "========================================================",
    style: {
      fill: UI_COLOR,
      fontSize: 48,
      fontFamily: "Geo",
    },
  });
  objects[1].anchor.set(0.5);
  objects[1].y = 125;
  titleUI.addChild(objects[1]);
  objects[2] = new PIXI.BitmapText({
    text:
      "You, alone with with depleted supplies, are in the mighty F-22 Raptor. Survive the onslaught of\nenemy fighters. Each kill grants you more missiles and fuel. Fly High, the sky belongs to no one\nbut you." +
      "\n\n[W] or [UP ARROW] to increase throttle                              [SPACE] to fire main gun" +
      "\n[S] or [DOWN ARROW] to decrease throttle                        [X] to deploy countermeasures" +
      "\n[A] or [LEFT ARROW] to turn counter-clockwise              [Q] to fire a missile" +
      "\n[D] or [RIGHT ARROW] to turn clockwise                              [E] to extinguish fires",
    style: {
      fill: UI_COLOR,
      fontSize: 32,
      fontFamily: "Geo",
    },
  });
  objects[2].y = 200;
  objects[2].x = -645;
  titleUI.addChild(objects[2]);
  objects[3] = new PIXI.BitmapText({
    text:
      "========================================================\n HIGHSCORE: " +
      highscore,
    style: {
      fill: UI_COLOR,
      fontSize: 48,
      fontFamily: "Geo",
    },
  });
  objects[3].y = 800;
  objects[3].x = -645;
  titleUI.addChild(objects[3]);
  objects[4] = new PIXI.BitmapText({
    text: "[          PRESS ENTER TO START BATTLE         ]",
    style: {
      fill: UI_COLOR,
      fontSize: 48,
      fontFamily: "Geo",
    },
  });
  objects[4].y = 750;
  objects[4].anchor.set(0.5);
  objects[4].name = "start_button";
  titleUI.addChild(objects[4]);
}
async function changeMainMenuBackground(bg) {
  if (bg == mmbg) return;
  mmbg = bg;
  backgroundInfo = {
    0: {
      gradient: "rgba(255, 173, 119, 0)",
      "bg-color": "rgb(34, 102, 165)",
    },
  };
  for (const elements of mm_bg_elements) {
    elements.destroy();
  }
  mm_bg_elements = [];

  mm_bg_elements.push(
    new PIXI.Sprite(
      await PIXI.Assets.load(
        "images/Backgrounds/bg" + bg + "/Foreground-1.png",
      ),
    ),
  );
  mm_bg_elements.push(
    new PIXI.Sprite(
      await PIXI.Assets.load(
        "images/Backgrounds/bg" + bg + "/Foreground-2.png",
      ),
    ),
  );
  mm_bg_elements.push(
    new PIXI.Sprite(
      await PIXI.Assets.load("images/Backgrounds/bg" + bg + "/Subject.png"),
    ),
  );
  mm_bg_elements.push(
    new PIXI.Sprite(
      await PIXI.Assets.load(
        "images/Backgrounds/bg" + bg + "/Background-1.png",
      ),
    ),
  );
  mm_bg_elements.push(
    new PIXI.Sprite(
      await PIXI.Assets.load(
        "images/Backgrounds/bg" + bg + "/Background-2.png",
      ),
    ),
  );
  mm_bg_elements.push(
    new PIXI.Sprite(
      await PIXI.Assets.load(
        "images/Backgrounds/bg" + bg + "/Background-3.png",
      ),
    ),
  );
  app.renderer.background.color = backgroundInfo[bg]["bg-color"];
  mm_bg_elements[0].alpha = 0.85;
  mm_bg_elements[1].alpha = 0.65;
  mm_bg_elements[3].alpha = 0.65;
  mm_bg_elements[4].alpha = 0.45;
  mm_bg_elements[5].alpha = 0.25;

  for (const elements of mm_bg_elements) {
    elements.anchor.set(0.5);
    elements.x = app.screen.width / 2;
    elements.y = 10000;
    startScene.addChildAt(elements, 0);
  }
  mm_bg_elements[6] = new PIXI.Graphics();
  mm_bg_elements[6]
    .clear()
    .rect(0, 0, app.screen.width, app.screen.height)
    .fill(
      new PIXI.FillGradient({
        type: "linear",
        start: { x: 0, y: 1 },
        end: { x: 1, y: 0 },
        colorStops: [
          { offset: 0, color: backgroundInfo[bg]["gradient"] },
          { offset: 1, color: "rgba(255, 140, 0, 0)" },
        ],
        textureSpace: "local",
      }),
    );
  startScene.addChildAt(mm_bg_elements[6], 6);
}
async function loadBackgroundTextures() {
  const treeTextures = await Promise.all([
    PIXI.Assets.load("images/Environment/trees-0.png"),
    PIXI.Assets.load("images/Environment/trees-1.png"),
    PIXI.Assets.load("images/Environment/trees-2.png"),
  ]);
  const cloudTextures = await Promise.all([
    PIXI.Assets.load("images/Environment/cloud-0.png"),
    PIXI.Assets.load("images/Environment/cloud-1.png"),
    PIXI.Assets.load("images/Environment/cloud-2.png"),
    PIXI.Assets.load("images/Environment/cloud-3.png"),
    PIXI.Assets.load("images/Environment/cloud-4.png"),
    PIXI.Assets.load("images/Environment/cloud-5.png"),
    PIXI.Assets.load("images/Environment/cloud-6.png"),
    PIXI.Assets.load("images/Environment/cloud-7.png"),
  ]);
  const distanceCloudTextures = await Promise.all([
    PIXI.Assets.load("images/Environment/distant-cloud-0.png"),
    PIXI.Assets.load("images/Environment/distant-cloud-1.png"),
    PIXI.Assets.load("images/Environment/distant-cloud-2.png"),
    PIXI.Assets.load("images/Environment/distant-cloud-3.png"),
    PIXI.Assets.load("images/Environment/distant-cloud-4.png"),
    PIXI.Assets.load("images/Environment/distant-cloud-5.png"),
  ]);
  const mountainTextures = await Promise.all([
    PIXI.Assets.load("images/Environment/mountain-0.png"),
    PIXI.Assets.load("images/Environment/mountain-1.png"),
    PIXI.Assets.load("images/Environment/mountain-2.png"),
  ]);
  const distantMountainTextures = await Promise.all([
    PIXI.Assets.load("images/Environment/distant-mountain-0.png"),
    PIXI.Assets.load("images/Environment/distant-mountain-1.png"),
    PIXI.Assets.load("images/Environment/distant-mountain-2.png"),
  ]);
  const frontTreeTextures = await Promise.all([
    PIXI.Assets.load("images/Environment/close-tree-0.png"),
    PIXI.Assets.load("images/Environment/close-tree-1.png"),
  ]);
  const layerConfigs = [
    { front: true, textures: treeTextures, scale: 0.6, parallax: 1.1 },
    { front: true, textures: treeTextures, scale: 0.75, parallax: 1.4 },
    { front: true, textures: treeTextures, scale: 0.9, parallax: 1.7 },
    { front: true, textures: treeTextures, scale: 1.05, parallax: 2.0 },
    { front: true, textures: treeTextures, scale: 1.2, parallax: 2.3 },
    { front: true, textures: treeTextures, scale: 1.35, parallax: 2.6 },
    {
      textures: frontTreeTextures,
      scale: 0.5,
      parallax: 5,
      worldY: 0,
      front: true,
    },
    {
      textures: frontTreeTextures,
      scale: 1,
      parallax: 10,
      worldY: 400,
      front: true,
      buffer: 2000,
    },

    { textures: treeTextures, scale: 0.5, parallax: 1.0 },
    { textures: treeTextures, scale: 0.45, parallax: 0.9 },
    { textures: treeTextures, scale: 0.4, parallax: 0.8 },
    { textures: treeTextures, scale: 0.35, parallax: 0.7 },
    { textures: treeTextures, scale: 0.3, parallax: 0.6 },
    { textures: treeTextures, scale: 0.25, parallax: 0.5 },
    { textures: treeTextures, scale: 0.225, parallax: 0.45 },
    { textures: treeTextures, scale: 0.2, parallax: 0.425 },
    { textures: treeTextures, scale: 0.15, parallax: 0.4 },
    { textures: treeTextures, scale: 0.125, parallax: 0.375 },
    {
      worldY: -530,
      textures: await Promise.all([
        PIXI.Assets.load("images/Environment/ground.png"),
      ]),
      scale: 1,
      parallax: 0.375,
    },
    { worldY: -100, textures: mountainTextures, scale: 3, parallax: 0.2 },
    { worldY: -250, textures: mountainTextures, scale: 2, parallax: 0.15 },
    {
      worldY: -425,
      textures: distantMountainTextures,
      scale: 1.5,
      parallax: 0.1,
    },
    {
      worldY: -500,
      textures: distantMountainTextures,
      scale: 1,
      parallax: 0.05,
    },
    {
      worldY: -1350,
      textures: await Promise.all([
        PIXI.Assets.load("images/Environment/ground_mountain.png"),
      ]),
      scale: 1,
      parallax: 0.05,
    },
    {
      front: true,
      worldY: 30000,
      alpha: 0.85,
      textures: cloudTextures,
      scale: 3,
      parallax: 1,
    },
    {
      front: true,
      worldY: 60000,
      textures: cloudTextures,
      scale: 5,
      parallax: 2,
      buffer: 4000,
      alpha: 0.85,
    },

    {
      worldY: 18000,
      alpha: 0.85,
      textures: cloudTextures,
      scale: 2,
      parallax: 0.6,
    },
    {
      worldY: 9000,
      alpha: 0.85,
      textures: cloudTextures,
      scale: 1.8,
      parallax: 0.3,
    },
    {
      worldY: 4500,
      alpha: 0.65,
      textures: cloudTextures,
      scale: 1,
      parallax: 0.15,
    },
    {
      front: true,
      worldY: 5000,
      alpha: 0.85,
      textures: cloudTextures,
      scale: 3,
      parallax: 1,
      spar: 5000,
    },
    {
      front: true,
      worldY: 10000,
      textures: cloudTextures,
      scale: 5,
      parallax: 2,
      buffer: 4000,
      alpha: 0.85,
      spar: 5000,
    },

    {
      worldY: 2500,
      alpha: 0.85,
      textures: cloudTextures,
      scale: 2,
      parallax: 0.6,
      spar: 5000,
    },
    {
      worldY: 1500,
      alpha: 0.85,
      textures: cloudTextures,
      scale: 1.8,
      parallax: 0.3,
      spar: 5000,
    },
    {
      front: true,
      worldY: 55000,
      alpha: 0.85,
      textures: cloudTextures,
      scale: 3,
      parallax: 1,
      spar: 7600,
    },
    {
      front: true,
      worldY: 110000,
      textures: cloudTextures,
      scale: 5,
      parallax: 2,
      buffer: 4000,
      alpha: 0.85,
      spar: 7600,
    },

    {
      worldY: 33000,
      alpha: 0.85,
      textures: cloudTextures,
      scale: 2,
      parallax: 0.6,
      spar: 7600,
    },
    {
      worldY: 16500,
      alpha: 0.85,
      textures: cloudTextures,
      scale: 1.8,
      parallax: 0.3,
      spar: 7600,
    },
    {
      alpha: 0.65,
      textures: distanceCloudTextures,
      scale: 0.75,
      parallax: 0.065,
      spar: 500,
    },
    {
      alpha: 0.35,
      textures: distanceCloudTextures,
      scale: 0.5,
      parallax: 0.025,
      spar: 1000,
    },
    {
      alpha: 0.25,
      textures: distanceCloudTextures,
      scale: 0.25,
      parallax: 0.015,
      spar: 3500,
      worldY: 500,
    },
    {
      alpha: 0.15,
      textures: distanceCloudTextures,
      scale: 0.25,
      parallax: 0.01,
      spar: 1500,
    },
  ];
  for (const cfg of layerConfigs) {
    const layer = new PIXI.Container();

    if (cfg.front) {
      foregroundLayer.addChild(layer);
    } else {
      backgroundLayer.addChildAt(layer, 0);
    }

    const env = new EnviormentDuplicater(
      layer,
      cfg.textures,
      cfg.worldY ?? 0,
      cfg.scale,
      cfg.parallax,
      cfg.buffer ?? 1000,
      cfg.alpha ?? 1,
      cfg.spar ?? 0,
    );
    environment.push(env);
  }
}
function addEnemy(px, py, rotation) {
  let enemy = new Enemy(
    assets.enemy0,
    px,
    py,
    new Particle(assets.jetProp),
    new Particle(assets.jetProp),
    new Particle(assets.fire),
    new Arrow(assets.arrow),
  );
  enemy.rotation = rotation;
  enemy.enemyAngle = rotation;
  enemies.push(enemy);
  gameLayer.addChild(enemy.jetProp);
  gameLayer.addChild(enemy.jetProp2);
  gameLayer.addChild(enemy.fireProp);
  foregroundLayer.addChild(enemy.arrow);
  enemy.arrow.zIndex = 100;
  enemy.arrow.tint = UI_COLOR;
  gameLayer.addChild(enemy);
}
window.addEventListener("pointerdown", handleFirstInteraction, { once: true });
window.addEventListener("keydown", handleFirstInteraction, { once: true });
function handleFirstInteraction() {
  if (!textures_done || audio_preventer) {
    return;
  }
  if (textures_done && !audio_preventer) {
    Howler.stop();
    master_volume = 0.25;
    gameScene.visible = false;
    gameOverScene.visible = false;
    startScene.visible = true;
    audio_preventer = true;
    clear_audio.play();
  }
}
function loadAudio() {
  altitudeSound = new Howl({
    src: ["sounds/Warnings/Low Air Intake.wav"],
  });
  stallSound = new Howl({
    src: ["sounds/Warnings/stall.wav"],
  });
  pullupSound = new Howl({
    src: ["sounds/Warnings/Pull Up.wav"],
  });
  terrainSound = new Howl({
    src: ["sounds/Warnings/Terrain.wav"],
  });
  overgSound = new Howl({
    src: ["sounds/Warnings/overg.wav"],
  });
  overspeedClicks = new Howl({
    src: ["sounds/Warnings/overspeed click.wav"],
  });
  overSpeed = new Howl({
    src: ["sounds/Warnings/overspeed.wav"],
  });
  pulse = new Howl({
    src: ["sounds/Warnings/pulse.wav"],
  });
  jet_start = new Howl({
    src: ["sounds/Effects/jet_start.wav"],
  });
  jet_continue = new Howl({
    src: ["sounds/Effects/jet_continue.wav"],
  });
  brake = new Howl({
    src: ["sounds/Effects/brake.wav"],
  });
  brake_continue = new Howl({
    src: ["sounds/Effects/brake_continue.wav"],
  });
  wind = new Howl({
    src: ["sounds/Effects/wind.wav"],
  });
  engine = new Howl({
    src: ["sounds/Effects/engine.wav"],
  });
  engine2 = new Howl({
    src: ["sounds/Effects/engine2.wav"],
  });
  contrailer = new Howl({
    src: ["sounds/Effects/contrailer.wav"],
  });
  minigun_start = new Howl({
    src: ["sounds/Effects/minigun_start.wav"],
  });
  minigun_continue = new Howl({
    src: ["sounds/Effects/minigun_continue.wav"],
  });
  sonicboom = new Howl({
    src: ["sounds/Effects/sonic.wav"],
  });
  clear_audio = new Howl({
    src: ["sounds/Effects/clear_audio.wav"],
  });
  flareSound = new Howl({
    src: ["sounds/Effects/flare.wav"],
  });
  error = new Howl({
    src: ["sounds/Warnings/glitch.wav"],
  });
  fireSound = new Howl({
    src: ["sounds/Warnings/fire warning.wav"],
  });
  killSound = new Howl({
    src: ["sounds/Effects/kill.wav"],
  });
  damageLeft = new Howl({
    src: ["sounds/Warnings/Damage-1.wav"],
  });
  damageRight = new Howl({
    src: ["sounds/Warnings/Damage-2.wav"],
  });
  onFireSound = new Howl({
    src: ["sounds/Effects/fire.wav"],
  });
  waterSound = new Howl({
    src: ["sounds/Effects/water.wav"],
  });
  flightControls = new Howl({
    src: ["sounds/Warnings/flight controls.wav"],
  });
  bingoSound = new Howl({
    src: ["sounds/Warnings/Fuel Empty.wav"],
  });
  fuelLowSound = new Howl({
    src: ["sounds/Warnings/Fuel Low.wav"],
  });
  radarLock = new Howl({
    src: ["sounds/Warnings/radar_lock.wav"],
  });
  fireMissile = new Howl({
    src: ["sounds/Warnings/Fire_Missile.wav"],
  });
  missileLaunch = new Howl({
    src: ["sounds/Effects/missile_launch.wav"],
  });
  hitSound = new Howl({
    src: ["sounds/Effects/hit.wav"],
  });
  missileflying = new Howl({
    src: ["sounds/Effects/missile_flying.wav"],
  });
  missileClose = new Howl({
    src: ["sounds/Warnings/Missile_Lock_Close.wav"],
  });
  missileFar = new Howl({
    src: ["sounds/Warnings/Missile_Lock_Far.wav"],
  });
  explosion1Sound = new Howl({
    src: ["sounds/Effects/explosion1.wav"],
  });
  explosion2Sound = new Howl({
    src: ["sounds/Effects/explosion2.wav"],
  });
  explosion3Sound = new Howl({
    src: ["sounds/Effects/explosion3.wav"],
  });
  explosion4Sound = new Howl({
    src: ["sounds/Effects/explosion4.wav"],
  });
  explosion5Sound = new Howl({
    src: ["sounds/Effects/explosion5.wav"],
  });
  tookHit = new Howl({
    src: ["sounds/Warnings/Took_Hit.wav"],
  });
  Howler.stop();
}
function renderGBlack() {
  goverlay = new PIXI.Graphics();
  goverlay.rect(0, 0, app.screen.width, app.screen.height);
  goverlay.fill({ color: 0x000000, alpha: 0.015 });
  gameScene.addChild(goverlay);
  goverlay2 = new PIXI.Graphics();
  goverlay2.rect(0, 0, app.screen.width, app.screen.height);
  goverlay2.fill({ color: app.renderer.background.color, alpha: 1 });
  gameScene.addChild(goverlay2);
}
async function createHUD() {
  let textStyle = {
    fill: UI_COLOR,
    fontSize: UI_SIZE,
    fontFamily: "Geo",
  };
  information = new PIXI.BitmapText({
    text: "Initializing...",
    style: textStyle,
  });
  information.alpha = 0;
  information.x = UI_PADDING;
  information.y = UI_PADDING;
  gameScene.addChild(information);
  let loadIcon = await PIXI.Assets.load("images/UI/Loading.png");
  let loadIconImage1 = new PIXI.Sprite(loadIcon);
  loadIconImage1.alpha = 0;
  HUD[7] = loadIconImage1;
  loadIconImage1.scale.set(UI_SIZE / 1000);
  loadIconImage1.x = UI_PADDING + 190;
  loadIconImage1.anchor.set(0.5, 0.5);
  loadIconImage1.tint = UI_COLOR;
  gameScene.addChild(loadIconImage1);
  let jetIcon = await PIXI.Assets.load("images/UI/Average-Health.png");
  let jetIconImage = new PIXI.Sprite(jetIcon);
  jetIconImage.alpha = 0;
  HUD[8] = jetIconImage;
  jetIconImage.scale.set(UI_SIZE / 150);
  jetIconImage.tint = UI_COLOR;
  gameScene.addChild(jetIconImage);
  let hullIcon = await PIXI.Assets.load("images/UI/Hull-Health.png");
  let hullIconImage = new PIXI.Sprite(hullIcon);
  hullIconImage.alpha = 0;
  HUD[11] = hullIconImage;
  hullIconImage.scale.set(UI_SIZE / 150);
  hullIconImage.tint = UI_COLOR;
  gameScene.addChild(hullIconImage);
  let engineIcon = await PIXI.Assets.load("images/UI/Engine-Health.png");
  let engineIcon1 = new PIXI.Sprite(engineIcon);
  engineIcon1.alpha = 0;
  HUD[9] = engineIcon1;
  engineIcon1.scale.set(UI_SIZE / 150);
  engineIcon1.tint = UI_COLOR;
  gameScene.addChild(engineIcon1);
  let engineIcon2 = new PIXI.Sprite(engineIcon);
  engineIcon2.alpha = 0;
  HUD[10] = engineIcon2;
  engineIcon2.scale.set(UI_SIZE / 150);
  engineIcon2.tint = UI_COLOR;
  gameScene.addChild(engineIcon2);
  let healthInfo = new PIXI.BitmapText({
    text: "Averge: 100%\nHull: 100%\nLeft Engine: 100%\nRight Engine: 100%",
    style: textStyle,
  });
  HUD[12] = healthInfo;
  gameScene.addChild(healthInfo);
  let gamePaused = new PIXI.BitmapText({
    text: "GAME PAUSED",
    style: {
      fill: UI_COLOR,
      fontSize: UI_SIZE * 3,
      fontFamily: "Geo",
    },
  });
  gamePaused.anchor.set(0.5);
  gamePaused.visible = false;
  let gamePausedDesc = new PIXI.BitmapText({
    text: "Press [P] to Resume",
    style: {
      fill: UI_COLOR,
      fontSize: UI_SIZE * 1.5,
      fontFamily: "Geo",
    },
  });
  gamePausedDesc.anchor.set(0.5, 0);
  gamePausedDesc.y += 40;
  HUD[13] = gamePaused;
  gameScene.addChild(gamePaused);
  gamePaused.addChild(gamePausedDesc);
  let counterIcon = await PIXI.Assets.load(
    "images/UI/Countermeasures-Icon.png",
  );
  let counterIconImage = new PIXI.Sprite(counterIcon);
  counterIconImage.alpha = 0;
  HUD[1] = counterIconImage;
  counterIconImage.scale.set(UI_SIZE / 1000);
  counterIconImage.x = UI_PADDING;
  counterIconImage.tint = UI_COLOR;
  gameScene.addChild(counterIconImage);
  let counterInfo = new PIXI.BitmapText({
    text: "COUNTERMEASURES: READY",
    style: textStyle,
  });
  HUD[2] = counterInfo;
  counterInfo.x = counterIconImage.x + 30;
  counterInfo.y = counterIconImage.y;
  gameScene.addChild(counterInfo);
  let bulletIcon = await PIXI.Assets.load("images/UI/Bullet-Icon.png");
  let bulletIconImage = new PIXI.Sprite(bulletIcon);
  bulletIconImage.alpha = 0;
  HUD[3] = bulletIconImage;
  bulletIconImage.scale.set(UI_SIZE / 800);
  bulletIconImage.x = UI_PADDING;
  bulletIconImage.tint = UI_COLOR;
  gameScene.addChild(bulletIconImage);
  let bulletInfo = new PIXI.BitmapText({
    text: "MAIN GUN: LOADING",
    style: textStyle,
  });
  bulletInfo.alpha = 0;
  HUD[4] = bulletInfo;
  bulletInfo.x = bulletIconImage.x + 30;
  bulletInfo.y = bulletIconImage.y;
  gameScene.addChild(bulletInfo);
  let extinguisherIcon = await PIXI.Assets.load(
    "images/UI/Extinguisher-Icon.png",
  );
  let extinguisherIconImage = new PIXI.Sprite(extinguisherIcon);
  let extinguisherIconImage2 = new PIXI.Sprite(extinguisherIcon);
  extinguisherIconImage.alpha = 0;
  HUD[15] = extinguisherIconImage;
  extinguisherIconImage.scale.set(UI_SIZE / 300);
  extinguisherIconImage.tint = UI_COLOR;
  gameScene.addChild(extinguisherIconImage);
  extinguisherIconImage2.alpha = 0;
  HUD[16] = extinguisherIconImage2;
  extinguisherIconImage2.scale.set(UI_SIZE / 300);
  extinguisherIconImage2.tint = UI_COLOR;
  gameScene.addChild(extinguisherIconImage2);
  let missileIcon = await PIXI.Assets.load("images/UI/Missile-Icon.png");
  let missileIconImage = new PIXI.Sprite(missileIcon);
  missileIconImage.alpha = 0;
  HUD[5] = missileIconImage;
  missileIconImage.scale.set(UI_SIZE / 700);
  missileIconImage.x = UI_PADDING;
  missileIconImage.tint = UI_COLOR;
  gameScene.addChild(missileIconImage);
  let missileInfo = new PIXI.BitmapText({
    text: "MISSILES: READY x15",
    style: textStyle,
  });
  missileInfo.alpha = 0;
  HUD[6] = missileInfo;
  missileInfo.x = missileIconImage.x + 30;
  missileInfo.y = missileIconImage.y;
  gameScene.addChild(missileInfo);
  let radarImage = await PIXI.Assets.load("images/UI/Radar.png");
  let radar = new PIXI.Sprite(radarImage);
  radar.alpha = 0;
  HUD[14] = radar;
  radar.y = UI_PADDING;
  radar.enemyHolder = [];
  radar.enemyMissileHolder = [];
  radar.enemyTexture = await PIXI.Assets.load("images/UI/Radar-Enemy.png");
  radar.enemyMissileTexture = await PIXI.Assets.load(
    "images/UI/Radar-Missile.png",
  );
  radar.tint = UI_COLOR;
  radar.scale.set(0.35);
  gameScene.addChild(radar);
  let radarUImage = await PIXI.Assets.load("images/UI/Radar-You.png");
  let radarU = new PIXI.Sprite(radarUImage);
  radarU.tint = UI_COLOR;
  radarU.scale.set(0.035);
  radarU.anchor.set(0.5);
  radarU.x = radar.width / radar.scale.x / 2;
  radarU.y = radar.height / radar.scale.y / 2;
  radar.addChild(radarU);
  addMessage("SCORE: " + score, Infinity);
  addMessage(
    "You will see confirmed kills here. Each kill grants you\nmore supplies. Good luck ace!",
    10,
  );
}
async function updateHUD(delta) {
  messages[0].text = "SCORE: " + score;
  if (HUD[1].alpha < 1) HUD[1].alpha += delta;
  if (HUD[2].alpha < 1) HUD[2].alpha += delta;
  HUD[1].y =
    app.screen.height - HUD[1]._texture.height * HUD[1]._scale.x - UI_PADDING;
  HUD[2].y = HUD[1].y;
  if (player.flaresCount != 0) {
    HUD[2].text = "COUNTERMEASURES: READY x" + player.flaresCount.toString();
    if (player.flaresCount > 9) HUD[2].text = HUD[2].text.padEnd(46) + "[X]";
    else HUD[2].text = HUD[2].text.padEnd(47) + "[X]";
  } else {
    HUD[2].text = "COUNTERMEASURES: EMPTY";
  }
  if (HUD[3].alpha < 1) HUD[3].alpha += delta;
  if (HUD[4].alpha < 1) HUD[4].alpha += delta;
  if (HUD[7].alpha < 1) HUD[7].alpha += delta;
  HUD[3].y =
    app.screen.height -
    HUD[3]._texture.height * HUD[3]._scale.x -
    30 -
    UI_PADDING;
  HUD[4].y = HUD[3].y;
  HUD[7].y = HUD[3].y + 10.5;
  if (HUD[7].visible) {
    HUD[7].rotation += 0.01;
  }
  if (HUD[5].alpha < 1) HUD[5].alpha += delta;
  if (HUD[6].alpha < 1) HUD[6].alpha += delta;
  HUD[5].y =
    app.screen.height -
    HUD[5]._texture.height * HUD[5]._scale.x -
    60 -
    UI_PADDING;
  HUD[6].y = HUD[5].y;
  if (HUD[8].alpha < 1) HUD[8].alpha += delta;
  if (HUD[9].alpha < 1) HUD[9].alpha += delta;
  if (HUD[10].alpha < 1) HUD[10].alpha += delta;
  if (HUD[11].alpha < 1) HUD[11].alpha += delta;
  if (HUD[12].alpha < 1) HUD[12].alpha += delta;
  HUD[8].y =
    app.screen.height - HUD[8]._texture.height * HUD[8]._scale.x - UI_PADDING;
  HUD[8].x =
    app.screen.width - HUD[8]._texture.width * HUD[8]._scale.x - UI_PADDING;
  HUD[9].x = HUD[8].x + 26.5;
  HUD[9].y = HUD[8].y + 55;
  HUD[10].x = HUD[8].x + 36;
  HUD[10].y = HUD[8].y + 55;
  HUD[11].x = HUD[8].x + 28.5;
  HUD[11].y = HUD[8].y + 20;
  HUD[12].x = HUD[8].x - 180;
  HUD[12].y = HUD[8].y - 5;
  let average = (hullHealth + jetHealth + jetHealth2) / 3;
  let averageText = Math.round(average) + "%";
  if (average > 0 && average < 1) averageText = "<1%";
  let hullText = Math.round(hullHealth) + "%";
  if (hullHealth > 0 && hullHealth < 1) hullText = "<1%";
  let jetText = Math.round(jetHealth) + "%";
  if (jetHealth > 0 && jetHealth < 1) jetText = "<1%";
  let jet2Text = Math.round(jetHealth2) + "%";
  if (jetHealth2 > 0 && jetHealth2 < 1) jet2Text = "<1%";
  let fuelText = Math.round(fuel) + "%";
  if (fuel > 0 && fuel < 1) fuelText = "<1%";
  HUD[12].text =
    "Average: " +
    averageText +
    "\n" +
    "Hull: " +
    hullText +
    "\n" +
    "Left Engine: " +
    jetText +
    "\n" +
    "Right Engine: " +
    jet2Text +
    "\n" +
    "Fuel: " +
    fuelText;
  HUD[11].tint = darken(UI_COLOR, average / 100);
  HUD[9].tint = darken(UI_COLOR, jetHealth / 100);
  HUD[10].tint = darken(UI_COLOR, jetHealth2 / 100);
  HUD[8].tint = darken(UI_COLOR, hullHealth / 100);
  HUD[13].visible = paused || !isAlive;
  if (HUD[13].visible) {
    HUD[13].x = app.screen.width / 2;
    HUD[13].y = app.screen.height / 2 - 40;
    if (!isAlive && HUD[13].text != "GAME OVER") {
      HUD[13].text = "GAME OVER";
      if (score >= highscore) {
        HUD[13].getChildAt(0).text =
          "You killed " +
          killCount +
          " enemy fighters.\nNEW HIGHSCORE: " +
          score +
          "\n\nPress [ENTER] to Continue";
      } else {
        HUD[13].getChildAt(0).text =
          "You killed " +
          killCount +
          " enemy fighters.\nScore: " +
          score +
          "\n\nPress [ENTER] to Continue";
      }
    } else if (paused && HUD[13].text != "GAME PAUSED") {
      HUD[13].text = "GAME PAUSED";
      HUD[13].getChildAt(0).text = "Press [P] to Resume";
    }
    if (!isAlive && keys["Enter"] && !gameEnding) {
      gameEnding = true;
      goverlay2Timer = 1;
    }
  }
  if (gameEnding) {
    goverlay2Timer -= delta;
    goverlay2.clear();
    goverlay2.rect(0, 0, app.screen.width, app.screen.height).fill({
      color: app.renderer.background.color,
      alpha: clamp(1 - goverlay2Timer, 0, 1),
    });
    if (goverlay2Timer <= 0) {
      gameScene.visible = false;
      await changeMainMenuBackground(0);
      await setTitlePage();
      startScene.visible = true;
      gameEnding = false;
    }
  } else {
    if (goverlay2Timer < 1) {
      goverlay2Timer += delta;
      goverlay2.clear();
      goverlay2.rect(0, 0, app.screen.width, app.screen.height).fill({
        color: app.renderer.background.color,
        alpha: clamp(1 - goverlay2Timer, 0, 1),
      });
    }
  }
  if (HUD[14].alpha < 1) HUD[14].alpha += delta;
  HUD[14].x =
    app.screen.width - HUD[14]._texture.width * HUD[14]._scale.x - UI_PADDING;
  let radarUH = HUD[14].height / 2 / HUD[14].scale.y;
  radarUH -= (Math.min(Math.max(playerY, 0), 80000) - 40000) / 111;
  HUD[14].getChildAt(0).y = radarUH;
  HUD[14].getChildAt(0).rotation = player.rotation;
  HUD[14].getChildAt(0).rotation += Math.PI / 2;
  if (enemies.length > HUD[14].enemyHolder.length)
    for (let i = 0; i < enemies.length - HUD[14].enemyHolder.length; i++) {
      let newEnemyRadar = new PIXI.Sprite(HUD[14].enemyTexture);
      newEnemyRadar.scale.set(0.05);
      newEnemyRadar.anchor.set(0.5);
      HUD[14].addChild(newEnemyRadar);
      HUD[14].enemyHolder.push(newEnemyRadar);
    }
  else if (enemies.length < HUD[14].enemyHolder.length)
    for (let i = 0; i < HUD[14].enemyHolder.length - enemies.length; i++) {
      HUD[14].enemyHolder[0].destroy();
      HUD[14].enemyHolder.splice(0, 1);
    }
  for (let j = 0; j < enemies.length; j++) {
    if (HUD[14].enemyHolder[j]) {
      HUD[14].enemyHolder[j].y = HUD[14].height / 2 / HUD[14].scale.y;
      HUD[14].enemyHolder[j].y -=
        (Math.min(Math.max(enemies[j].py, 0), 80000) - 40000) / 111;
      HUD[14].enemyHolder[j].x = HUD[14].width / 2 / HUD[14].scale.x;
      HUD[14].enemyHolder[j].x +=
        Math.min(Math.max(enemies[j].px - playerX, -68000), 68000) / 111;
    }
  }
  let enemyMissiles = missiles.filter((missile) => missile.targetID == -2);
  if (enemyMissiles.length > HUD[14].enemyMissileHolder.length)
    for (
      let i = 0;
      i < enemyMissiles.length - HUD[14].enemyMissileHolder.length;
      i++
    ) {
      let newMissileRadar = new PIXI.Sprite(HUD[14].enemyMissileTexture);
      newMissileRadar.scale.set(0.1);
      newMissileRadar.anchor.set(0.5);
      HUD[14].addChild(newMissileRadar);
      HUD[14].enemyMissileHolder.push(newMissileRadar);
    }
  else if (enemyMissiles.length < HUD[14].enemyMissileHolder.length)
    for (
      let i = 0;
      i < HUD[14].enemyMissileHolder.length - enemyMissiles.length;
      i++
    ) {
      HUD[14].enemyMissileHolder[0].destroy();
      HUD[14].enemyMissileHolder.splice(0, 1);
    }
  for (let j = 0; j < enemyMissiles.length; j++) {
    if (HUD[14].enemyMissileHolder[j]) {
      HUD[14].enemyMissileHolder[j].y = HUD[14].height / 2 / HUD[14].scale.y;
      HUD[14].enemyMissileHolder[j].y -=
        (Math.min(Math.max(enemyMissiles[j].positionY, 0), 80000) - 40000) /
        111;
      HUD[14].enemyMissileHolder[j].x = HUD[14].width / 2 / HUD[14].scale.x;
      HUD[14].enemyMissileHolder[j].x +=
        Math.min(
          Math.max(enemyMissiles[j].positionX - playerX, -68000),
          68000,
        ) / 111;
    }
  }
  if (HUD[15].alpha < 1) HUD[15].alpha += delta;
  if (HUD[16].alpha < 1) HUD[16].alpha += delta;
  HUD[15].x =
    app.screen.width - HUD[15]._texture.width * HUD[15]._scale.x - 290;
  HUD[15].y =
    app.screen.height - HUD[15]._texture.height * HUD[15]._scale.x - 18;
  HUD[16].x = HUD[15].x - 25;
  HUD[16].y = HUD[15].y;
  if (player.extinguishCount < 2) HUD[16].tint = darken(UI_COLOR, 0.15);
  else HUD[16].tint = UI_COLOR;
  if (player.extinguishCount < 1) HUD[15].tint = darken(UI_COLOR, 0.15);
  else HUD[15].tint = UI_COLOR;
  updateIndicators();
  updateMessages(delta);
}
function addIndicator(texture) {
  if (!indicators.includes(texture)) {
    const sprite = PIXI.Sprite.from(indicatorsTextures[texture]);
    sprite.scale.set(UI_SIZE / 250);
    sprite.name = texture;
    sprite.tint = UI_COLOR;
    sprite.anchor.set(0.5, 0.5);
    indicators.push(texture);
    gameScene.addChildAt(sprite, 15);
  }
}
function removeIndicator(texture) {
  if (indicators.includes(texture)) {
    gameScene.getChildByName(texture).destroy();
    indicators.splice(indicators.indexOf(texture), 1);
  }
}
function addMessage(message, timer = 5) {
  let msg = new PIXI.BitmapText({
    text: message,
    style: {
      fill: UI_COLOR,
      fontSize: UI_SIZE,
      fontFamily: "Geo",
    },
  });
  msg.alpha = 0;
  msg.timer = timer;
  msg.x = HUD[14].x;
  msg.y = HUD[14].y + HUD[14].height + 10;
  msg.name = "message" + getRandom(100000, 999999).toString();
  gameScene.addChildAt(msg, 15);
  messages.push(msg);
}
function updateMessages(delta) {
  let height = 0;
  for (let j = 0; j < messages.length; j++) {
    gameScene.getChildByName(messages[j].name).x = HUD[14].x;
    gameScene.getChildByName(messages[j].name).y = lerp(
      gameScene.getChildByName(messages[j].name).y,
      HUD[14].y + HUD[14].height + 10 + height,
      5 * delta,
    );
    height += gameScene.getChildByName(messages[j].name).height + 10;
    gameScene.getChildByName(messages[j].name).timer -= delta;
    if (gameScene.getChildByName(messages[j].name).timer < 0) {
      gameScene.getChildByName(messages[j].name).alpha -= delta;
      if (gameScene.getChildByName(messages[j].name).alpha < 0) {
        gameScene.getChildByName(messages[j].name).destroy();
        messages.splice(j, 1);
        j--;
      }
    } else if (gameScene.getChildByName(messages[j].name).alpha < 1) {
      gameScene.getChildByName(messages[j].name).alpha += delta;
    }
  }
}
function updateIndicators() {
  for (let j = 0; j < indicators.length; j++) {
    gameScene.getChildByName(indicators[j]).x = HUD[8].x;
    gameScene.getChildByName(indicators[j]).y = HUD[8].y - 40 * j;
  }
}
function changeAnimationFrame(delta) {
  animationframeCounter += delta;
  if (animationframeCounter > 0.06) {
    animationframeCounter = 0;
  }
  animationframeCounter2 += delta;
  if (animationframeCounter2 > 0.12) {
    animationframeCounter2 = 0;
  }
  if (animationframeCounter == 0) {
    if (player.currentMach > 0.35 && blackOutTimer < 0 && hullHealth > 0) {
      if (Math.cos(playerAngle) < 0) {
        if (Math.abs(Math.sin(playerAngle)) > 0.87) {
          if (playerCostume != 4) {
            if (playerCostume > 4) {
              playerCostume -= 1;
            } else {
              playerCostume += 1;
            }
          }
        } else {
          if (playerCostume != 8) {
            if (playerCostume > 8) {
              playerCostume -= 1;
            } else {
              playerCostume += 1;
            }
          }
        }
      } else if (Math.abs(Math.sin(playerAngle)) > 0.87) {
        if (playerCostume != 12) {
          if (playerCostume > 12) {
            playerCostume -= 1;
          } else {
            playerCostume += 1;
          }
        }
      } else if (playerCostume != 0) {
        if (playerCostume > 8) {
          playerCostume += 1;
        } else {
          playerCostume -= 1;
        }
      }
    } else if (playerCostume != -3) {
      if (animationframeCounter2 == 0) {
        if (Math.cos(playerAngle) < 0) {
          playerCostume++;
        } else {
          playerCostume--;
        }
      }
    }
    if (playerCostume == 16) {
      playerCostume = 0;
    }
    if (playerCostume == -1) {
      playerCostume = 15;
    }
    player.texture = assets[`player${playerCostume}`];
  }
}
function detectKeys(delta) {
  if (keys["KeyJ"]) {
    jetHealth -= delta * 5;
  }
  if (keys["KeyK"]) {
    jetHealth2 -= delta * 5;
  }
  if (keys["KeyL"]) {
    hullHealth -= delta * 5;
  }
  if (pressedKeys["KeyE"] == 2 && blackOutTimer <= 0 && hullHealth > 0) {
    if ((jetOnFire != 1 && jetOnFire2 != 1) || player.extinguishCount <= 0) {
      if (!error.playing()) {
        error.play();
      }
    } else {
      waterSound.play();
      removeIndicator("fire");
      player.extinguishCount -= 1;
      if (jetOnFire == 1) {
        jetOnFire = 2;
      }
      if (jetOnFire2 == 1) {
        jetOnFire2 = 2;
      }
    }
  }
  if (
    (keys["KeyA"] || keys["ArrowLeft"]) &&
    (keys["KeyD"] || keys["ArrowRight"]) &&
    blackOutTimer <= 0
  ) {
    playerAngleAcceleration = lerp(playerAngleAcceleration, 0, delta * 3);
  } else if (
    (keys["KeyA"] || keys["ArrowLeft"]) &&
    blackOutTimer <= 0 &&
    hullHealth > 0
  ) {
    playerAngleAcceleration = lerp(
      playerAngleAcceleration,
      clamp((-5 * 0.75) / player.currentMach, -8, -0.25),
      delta * 3,
    );
  } else if (
    (keys["KeyD"] || keys["ArrowRight"]) &&
    blackOutTimer <= 0 &&
    hullHealth > 0
  ) {
    playerAngleAcceleration = lerp(
      playerAngleAcceleration,
      clamp((5 * 0.75) / player.currentMach, 0.25, 8),
      delta * 3,
    );
  } else {
    playerAngleAcceleration = lerp(playerAngleAcceleration, 0, delta * 3);
  }
  if (
    (keys["KeyW"] || keys["ArrowUp"] || blackOutTimer > 0) &&
    hullHealth > 0 &&
    fuel > 0
  ) {
    brake_sounder = 0;
    jetProp.alpha = lerp(jetProp.alpha, 0.45, 30 * delta);
    jetProp.pop = jetProp.alpha * 83 * clamp(speed, 0, 1);
    jetProp2.alpha = lerp(jetProp2.alpha, 0.45, 30 * delta);
    jetProp2.pop = jetProp2.alpha * 83 * clamp(speed, 0, 1);
    if (
      !jet_start.playing() &&
      !jet_continue.playing() &&
      jet_sounder == 0 &&
      audio_preventer
    ) {
      jet_start.play();
    }
    if (
      !jet_start.playing() &&
      !jet_continue.playing() &&
      jet_sounder != 0 &&
      audio_preventer
    ) {
      jet_continue.play();
    }
    if (brake.playing()) {
      brake.stop();
    }
    if (brake_continue.playing()) {
      brake.stop();
    }
    if (player.currentMach < player.maxMach)
      player.currentMach += (0.1 * delta * (jetHealth + jetHealth2)) / 180;
    fuel -= (0.2 * delta * (jetHealth + jetHealth2)) / 180;
    jet_sounder++;
  } else if (
    (keys["KeyS"] || keys["ArrowDown"]) &&
    blackOutTimer <= 0 &&
    hullHealth > 0
  ) {
    if (
      !brake.playing() &&
      !brake_continue.playing() &&
      brake_sounder == 0 &&
      audio_preventer
    ) {
      brake.play();
    }
    if (
      !brake.playing() &&
      !brake_continue.playing() &&
      brake_sounder != 0 &&
      audio_preventer
    ) {
      brake_continue.play();
    }
    brake_sounder++;
    jet_sounder = 0;
    if (player.currentMach > 0) player.currentMach -= 0.1 * delta;
    jetProp.alpha = lerp(jetProp.alpha, 0, 30 * delta);
    jetProp2.alpha = lerp(jetProp.alpha, 0, 30 * delta);
    if (jetProp.alpha < 0.1) {
      if (jet_start.playing()) {
        jet_start.stop();
      }
      if (jet_continue.playing()) {
        jet_continue.stop();
      }
    }
  } else {
    brake_sounder = 0;
    jetProp.alpha = lerp(jetProp.alpha, 0, 30 * delta);
    jetProp2.alpha = lerp(jetProp.alpha, 0, 30 * delta);
    jet_sounder = 0;
    if (jetProp.alpha < 0.1) {
      if (jet_start.playing()) {
        jet_start.stop();
      }
      if (jet_continue.playing()) {
        jet_continue.stop();
      }
    }
    if (brake.playing()) {
      brake.stop();
    }
    if (brake_continue.playing()) {
      brake_continue.stop();
    }
  }
  if (jet_start.playing()) {
    jet_start.volume(
      volume * jetProp.alpha * clamp((jetHealth + jetHealth) / 200, 0, 1),
    );
  }
  if (brake.playing()) {
    brake.volume(volume * clamp(player.currentMach, 0, 1));
  }
  if (brake_continue.playing()) {
    brake_continue.volume(volume * clamp(player.currentMach, 0, 1));
  }
  if (jet_continue.playing()) {
    jet_continue.volume(
      volume * jetProp.alpha * clamp((jetHealth + jetHealth) / 200, 0, 1),
    );
  }
  if (
    keys["KeyR"] &&
    blackOutTimer <= 0 &&
    player.gunReloadTimer == 5 &&
    hullHealth > 0
  ) {
    player.gunCount = 0;
  }
  if (
    player.fireRateTimer <= 0 &&
    player.gunCount > 0 &&
    blackOutTimer <= 0 &&
    hullHealth > 0
  ) {
    if (keys["Space"]) {
      let bullet = new Bullet(
        bulletTexture,
        playerX,
        playerY,
        player.rotation + getRandom(0, 0.007) + 0.03,
        false,
      );
      gameLayer.addChildAt(bullet, 0);
      projectiles.push(bullet);
      player.fireRateTimer = 1 / player.fireRate;
      player.gunCount -= 1;
      player.gunReloadTimer = 5;
      HUD[4].text = "MAIN GUN: FIRING x" + player.gunCount.toString();
      if (
        !minigun_start.playing() &&
        !minigun_continue.playing() &&
        miniguner == 0
      ) {
        minigun_start.play();
      }
      if (
        !minigun_start.playing() &&
        !minigun_continue.playing() &&
        miniguner != 0
      ) {
        minigun_continue.play();
      }
      miniguner++;
    } else {
      miniguner = 0;
      minigun_continue.stop();
      minigun_start.stop();
      HUD[4].text = "MAIN GUN: READY x" + player.gunCount.toString();
      if (player.gunCount > 9 && player.gunCount < 100)
        HUD[4].text = HUD[4].text.padEnd(48) + "[SPACE]";
      else if (player.gunCount > 99)
        HUD[4].text = HUD[4].text.padEnd(47) + "[SPACE]";
      else HUD[4].text = HUD[4].text.padEnd(50) + "[SPACE]";
    }
  }
  if (player.gunCount <= 0) {
    minigun_continue.stop();
    minigun_start.stop();
    HUD[4].text = "MAIN GUN: LOADING";
    HUD[7].visible = true;
    player.gunReloadTimer -= delta;
    if (player.gunReloadTimer <= 0) {
      player.gunCount = 100;
    }
  } else {
    HUD[7].visible = false;
  }
  if (
    pressedKeys["KeyX"] == 2 &&
    blackOutTimer <= 0 &&
    player.flaresCount > 0 &&
    hullHealth > 0
  ) {
    player.flaresCount -= 2;
    flareSound.play();
    let c = new Particle(
      assets.flare,
      playerX -
        Math.cos(player.rotation) * 20 -
        Math.cos(player.rotation + Math.PI / 2) * 20,
      playerY +
        Math.sin(player.rotation) * 20 +
        Math.sin(player.rotation + Math.PI / 2) * 20,
      getRandom(-360, 360),
      thrustX -
        Math.cos(
          player.rotation +
            (Math.PI + getRandom(-Math.PI / 8, Math.PI / 8)) / 2,
        ) *
          getRandom(1000, 2000),
      thrustY +
        Math.sin(
          player.rotation +
            (Math.PI + getRandom(-Math.PI / 8, Math.PI / 8)) / 2,
        ) *
          getRandom(1000, 2000),
      1,
      0.1,
      0xffffff,
      false,
    );
    flares.push(c);
    gameLayer.addChildAt(c, 0);
    let p = new Particle(
      assets.flare,
      playerX -
        Math.cos(player.rotation) * 20 -
        Math.cos(player.rotation - Math.PI / 2) * 20,
      playerY +
        Math.sin(player.rotation) * 20 +
        Math.sin(player.rotation - Math.PI / 2) * 20,
      getRandom(-360, 360),
      thrustX -
        Math.cos(
          player.rotation -
            (Math.PI + getRandom(-Math.PI / 8, Math.PI / 8)) / 2,
        ) *
          getRandom(1000, 2000),
      thrustY +
        Math.sin(
          player.rotation -
            (Math.PI + getRandom(-Math.PI / 8, Math.PI / 8)) / 2,
        ) *
          getRandom(1000, 2000),
      1,
      0.1,
      0xffffff,
      false,
    );
    flares.push(p);
    gameLayer.addChildAt(p, 0);
  }
  triangulate.alpha = 0;
  if (
    keys["KeyQ"] &&
    player.missileCount > 0 &&
    player.missileFireTimer <= 0 &&
    blackOutTimer <= 0 &&
    hullHealth > 0
  ) {
    if (
      closestEnemy == -1 ||
      (closestEnemy != -1 &&
        enemies[closestEnemy] &&
        (enemies[closestEnemy].distanceToPlayer > 15000 ||
          getAngleDifference(
            playerAngle,
            Math.atan2(
              enemies[closestEnemy].py - playerY,
              playerX - enemies[closestEnemy].px,
            ) - Math.PI,
          ) >
            Math.PI / 7))
    ) {
      if (!error.playing()) {
        error.play();
        radarLock.stop();
      }
      triangulateTimer = 1.5;
    } else {
      if (!radarLock.playing()) {
        radarLock.play();
      }
      if (enemies[closestEnemy]) {
        triangulateTimer -= delta;
        triangulate.alpha = 1 - triangulateTimer;
        triangulate.scale.set(triangulateTimer + 0.2);
        triangulate.x =
          enemies[closestEnemy].x + enemies[closestEnemy].thrustX * delta;
        triangulate.y =
          enemies[closestEnemy].y + enemies[closestEnemy].thrustY * delta;
        if (
          triangulate.x > app.screen.width ||
          triangulate.x < 0 ||
          triangulate.y > app.screen.height ||
          triangulate.y < 0
        ) {
          triangulate.x = enemies[closestEnemy].arrow.x;
          triangulate.y = enemies[closestEnemy].arrow.y;
        }
        if (triangulateTimer < 0) {
          fireMissile.play();
          missileLaunch.play();
          triangulateTimer = 1.5;
          let missile = new Missile(
            missileTexture,
            playerX,
            playerY,
            player.rotation,
            thrustX,
            thrustY,
            player.currentMach,
            missileflying.play(),
          );
          missileflying.volume(0, missile.sound);
          missile.targetID = closestEnemy;
          gameLayer.addChildAt(missile, 0);
          missiles.push(missile);
          player.missileFireTimer = 0.8;
          player.missileCount -= 1;
        }
      }
    }
  } else {
    triangulateTimer = 1.5;
    radarLock.stop();
  }
  if (player.missileFireTimer > 0) {
    HUD[6].text = "MISSILES: FIRING x" + (player.missileCount + 1).toString();
  } else if (player.missileCount <= 0) {
    HUD[6].text = "MISSILES: EMPTY";
  } else {
    HUD[6].text = "MISSILES: READY x" + player.missileCount.toString();
    HUD[6].text = HUD[6].text.padEnd(59) + "[Q]";
  }

  let offset = 0;
  switch (playerCostume) {
    case 0:
      offset = 0.75;
      break;
    case 1:
      offset = 1;
      break;
    case 2:
      offset = 0.75;
      break;
    case 3:
      offset = 0;
      break;
    case 4:
      offset = -1;
      break;
    case 5:
      offset = 0;
      break;
    case 6:
      offset = -0.75;
      break;
    case 7:
      offset = -1;
      break;
    case 8:
      offset = -0.75;
      break;
    case 9:
      offset = -2;
      break;
    case 10:
      offset = -3;
      break;
    case 11:
      offset = -4;
      break;
    case 12:
      offset = -5;
      break;
    case 13:
      offset = -3;
      break;
    case 14:
      offset = -2;
      break;
    case 15:
      offset = 0;
      break;
  }
  let offset2 = 0;
  switch (playerCostume) {
    case 0:
      offset2 = 0.75;
      break;
    case 1:
      offset2 = 0;
      break;
    case 2:
      offset2 = -2;
      break;
    case 3:
      offset2 = -4;
      break;
    case 4:
      offset2 = -5;
      break;
    case 5:
      offset2 = -4;
      break;
    case 6:
      offset2 = -3;
      break;
    case 7:
      offset2 = -2;
      break;
    case 8:
      offset2 = -0.75;
      break;
    case 9:
      offset2 = 0;
      break;
    case 10:
      offset2 = 0;
      break;
    case 11:
      offset2 = 0;
      break;
    case 12:
      offset2 = 0;
      break;
    case 13:
      offset2 = 1;
      break;
    case 14:
      offset2 = 0.75;
      break;
    case 15:
      offset2 = 0.75;
      break;
  }
  jetProp.scale.set(0.1 / view);
  jetProp2.scale.set(0.1 / view);
  jetProp.x =
    player.x -
    Math.cos(player.rotation) * jetProp.pop -
    Math.cos(player.rotation - Math.PI / 2) * offset;
  jetProp.y =
    player.y -
    Math.sin(player.rotation) * jetProp.pop -
    Math.sin(player.rotation - Math.PI / 2) * offset;
  jetProp.rotation = player.rotation;
  jetProp2.x =
    player.x -
    Math.cos(player.rotation) * jetProp2.pop -
    Math.cos(player.rotation - Math.PI / 2) * offset2;
  jetProp2.y =
    player.y -
    Math.sin(player.rotation) * jetProp2.pop -
    Math.sin(player.rotation - Math.PI / 2) * offset2;
  jetProp2.rotation = player.rotation;
}
function queueWarningSound(soundObj, isPriority) {
  if (!isAlive || !audio_preventer) return;
  if (isPriority) {
    warningQueue = warningQueue.filter((s) => s !== soundObj);
    warningQueue.unshift(soundObj);
  } else {
    if (!warningQueue.includes(soundObj) && !soundObj.playing()) {
      warningQueue.push(soundObj);
    }
  }
}
function processAudioQueue() {
  if (isPlayingWarningSound || warningQueue.length === 0) return;
  let nextSound = warningQueue.shift();
  isPlayingWarningSound = true;
  if (nextSound == overgSound) {
    let gr =
      (Math.abs(
        thrustY -
          -Math.sin(player.rotation) * player.currentMach * SPEED_OF_SOUND,
      ) +
        Math.abs(
          thrustX -
            Math.cos(player.rotation) * player.currentMach * SPEED_OF_SOUND,
        ) +
        Math.abs(playerAngleAcceleration * 200)) /
      500;
    if (!(gr > 6.5 || blackOutTimer > 0)) {
      isPlayingWarningSound = false;
      return;
    }
  } else if (nextSound == pullupSound) {
    if (
      !(
        playerY < 1500 + 3 * player.currentMach * SPEED_OF_SOUND &&
        Math.sin(playerAngle) > 0.25
      )
    ) {
      isPlayingWarningSound = false;
      return;
    }
  } else if (nextSound == terrainSound) {
    if (playerY >= 1500) {
      isPlayingWarningSound = false;
      return;
    }
  } else if (nextSound == stallSound) {
    if (player.currentMach >= 0.35) {
      isPlayingWarningSound = false;
      return;
    }
  } else if (nextSound == altitudeSound) {
    if (playerY <= 65000) {
      isPlayingWarningSound = false;
      return;
    }
  } else if (nextSound == overSpeed) {
    if (player.currentMach <= 1.7) {
      isPlayingWarningSound = false;
      return;
    }
  } else if (nextSound == damageLeft) {
    if (jetOnFire != 1) {
      isPlayingWarningSound = false;
      return;
    }
  } else if (nextSound == damageRight) {
    if (jetOnFire2 != 1) {
      isPlayingWarningSound = false;
      return;
    }
  }
  let soundId = nextSound.play();
  nextSound.once(
    "end",
    () => {
      isPlayingWarningSound = false;
    },
    soundId,
  );
}
function setBackgroundColor(delta) {
  goverlay.clear();
  let gr =
    (Math.abs(
      thrustY -
        -Math.sin(player.rotation) * player.currentMach * SPEED_OF_SOUND,
    ) +
      Math.abs(
        thrustX -
          Math.cos(player.rotation) * player.currentMach * SPEED_OF_SOUND,
      ) +
      Math.abs(playerAngleAcceleration * 200)) /
    500;
  if (hullHealth > 0 && isAlive) {
    processAudioQueue();
    let activeWarnings = [];
    information.text =
      "FPS: " +
      Math.round(app.ticker.FPS) +
      "\nx: " +
      Math.round(playerX) +
      "\nAltitude: " +
      (Math.round(playerY) - 50);
    speed = Math.sqrt(thrustX * thrustX + thrustY * thrustY) / SPEED_OF_SOUND;
    if (Math.round(speed * 100) / 100 >= 1) {
      information.text += "\nSpeed: Mach " + Math.round(speed * 100) / 100;
    } else {
      information.text +=
        "\nSpeed: " + Math.round(767.269 * speed * 100) / 100 + " mph";
    }
    information.text += "\nG-Force: " + Math.round(gr * 10) / 10;
    if (canMove) {
      if (gr > 8.25) {
        blackOutTimer = 5.5;
      }
      if (gr > 6.5 || blackOutTimer > 0) {
        for (
          let i = 0;
          i < 3 - String(Math.round(gr * 10) / 10).length, i++;
        ) {
          information.text += " ";
        }
        information.text += "  ** WARNING **";
        queueWarningSound(overgSound, false);
      }
    }
    information.text += "\n\n";
    if (
      playerY < 1500 + 3 * player.currentMach * SPEED_OF_SOUND &&
      Math.sin(playerAngle) > 0.25
    ) {
      activeWarnings.push("WARNING: PULL UP");
      queueWarningSound(pullupSound, true);
    }

    if (playerY < 1500) {
      activeWarnings.push("WARNING: TERRAIN");
      queueWarningSound(terrainSound, false);
    }

    if (player.currentMach < 0.35) {
      activeWarnings.push("WARNING: STALLING");
      queueWarningSound(stallSound, false);
    }

    if (playerY > 65000) {
      activeWarnings.push("WARNING: LOW AIR INTAKE");
      queueWarningSound(altitudeSound, false);
    }
    if (canMove && player.currentMach > 1.7) {
      if (animationframeCounter2 > 0.06) {
        activeWarnings.push("WARNING: OVERSPEED");
      } else {
        activeWarnings.push("\n");
      }
      queueWarningSound(overSpeed, false);
    }
    if (canMove && jetOnFire == 1 && animationframeCounter2 > 0.06) {
      if (animationframeCounter2 > 0.06) {
        activeWarnings.push("WARNING: ENGINE FIRE LEFT");
      } else {
        activeWarnings.push("\n");
      }
      queueWarningSound(damageLeft, false);
    }
    if (canMove && jetOnFire2 == 1 && animationframeCounter2 > 0.06) {
      if (animationframeCounter2 > 0.06) {
        activeWarnings.push("WARNING: ENGINE FIRE RIGHT");
      } else {
        activeWarnings.push("\n");
      }
      queueWarningSound(damageRight, false);
    }
    if (canMove && fuel < 40 && fuelLowSounder) {
      queueWarningSound(fuelLowSound, true);
      fuelLowSounder = false;
    }
    if (canMove && fuel < 20 && bingoSounder) {
      queueWarningSound(bingoSound, true);
      bingoSounder = false;
    }
    if (canMove && fuel <= 0) {
      if (flightControler) {
        queueWarningSound(flightControls, true);
        flightControler = false;
      }
      activeWarnings.push("WARNING: FUEL EMPTY");
    }
    for (let i = 0; i < activeWarnings.length; i++) {
      information.text += activeWarnings[i] + "\n";
    }
  }
  goverlay.rect(0, 0, app.screen.width, app.screen.height);
  if (blackOutTimer > 1) {
    goverlay.fill({ color: 0x000000, alpha: 1 });
  } else if (blackOutTimer > 0) {
    goverlay.fill({ color: 0x000000, alpha: blackOutTimer });
  } else if (gr > 6.5) {
    goverlay.fill({ color: 0x800000, alpha: (gr - 6.5) / 3 });
  }
  let minDepth = 0;
  let maxDepth = 85000;
  let depthProgress = (playerY - minDepth) / (maxDepth - minDepth);
  depthProgress = Math.max(0, Math.min(1, depthProgress));
  spaceSprite.scale.set(app.screen.width / spaceTexture.width);
  spaceSprite.x = 0;
  spaceSprite.y = 0;
  const fadeStart = 65000;
  let fadeProgress = (playerY - fadeStart) / (120000 - fadeStart);
  fadeProgress = Math.max(0, Math.min(1, fadeProgress));
  spaceSprite.alpha = fadeProgress * fadeProgress * (3 - 2 * fadeProgress);
  const stops = [
    [0.0, [122, 174, 209]],
    [0.25, [41, 98, 200]],
    [0.5, [14, 28, 100]],
    [0.75, [24, 2, 63]],
    [1.0, [0, 0, 0]],
  ];
  let i = 0;
  while (i < stops.length - 2 && depthProgress > stops[i + 1][0]) i++;
  let [t0, c0] = stops[i];
  let [t1, c1] = stops[i + 1];
  let local = Math.min(1, Math.max(0, (depthProgress - t0) / (t1 - t0)));

  let target = [
    lerp(c0[0], c1[0], local),
    lerp(c0[1], c1[1], local),
    lerp(c0[2], c1[2], local),
  ];
  let current = [
    (app.renderer.background.color.toNumber() >> 16) & 255,
    (app.renderer.background.color.toNumber() >> 8) & 255,
    app.renderer.background.color.toNumber() & 255,
  ];
  let next = [];
  for (let i = 0; i < current.length; i++) {
    let distance = target[i] - current[i];
    let step = distance * delta;
    if (Math.abs(step) < 1) {
      step = Math.sign(distance) * Math.min(1, Math.abs(distance));
    }

    next.push(Math.round(current[i] + step));
  }

  let currentBgColor = (next[0] << 16) + (next[1] << 8) + next[2];
  app.renderer.background.color = currentBgColor;
}
function healthCalculations(delta) {
  if (player.currentMach > 2.25) {
    hullHealth -= delta * (player.currentMach / 2.45);
    addIndicator("sonic_melt");
  } else {
    removeIndicator("sonic_melt");
  }
  if (hullHealth < 0) {
    hullHealth = 0;
  }
  if (jetHealth < 0) {
    jetHealth = 0;
  }
  if (jetHealth2 < 0) {
    jetHealth2 = 0;
  }
  fireProp.visible = false;
  let offset = 0;
  switch (playerCostume) {
    case 0:
      offset = -1.5;
      break;
    case 1:
      offset = -0.5;
      break;
    case 2:
      offset = 0.25;
      break;
    case 3:
      offset = 3;
      break;
    case 4:
      offset = 2;
      break;
    case 5:
      offset = 1;
      break;
    case 6:
      offset = -1;
      break;
    case 7:
      offset = 0;
      break;
    case 8:
      offset = 0.15;
      break;
    case 9:
      offset = -1.5;
      break;
    case 10:
      offset = -3;
      break;
    case 11:
      offset = -3.5;
      break;
    case 12:
      offset = -4;
      break;
    case 13:
      offset = -4.5;
      break;
    case 14:
      offset = -4;
      break;
    case 15:
      offset = -3;
      break;
  }
  let offset2 = 0;
  switch (playerCostume) {
    case 0:
      offset2 = -2;
      break;
    case 1:
      offset2 = -3;
      break;
    case 2:
      offset2 = -3.5;
      break;
    case 3:
      offset2 = -3.25;
      break;
    case 4:
      offset2 = -3.5;
      break;
    case 5:
      offset2 = -3.5;
      break;
    case 6:
      offset2 = -1;
      break;
    case 7:
      offset2 = -2;
      break;
    case 8:
      offset2 = -0.75;
      break;
    case 9:
      offset2 = 0;
      break;
    case 10:
      offset2 = 0;
      break;
    case 11:
      offset2 = 0;
      break;
    case 12:
      offset2 = 1.5;
      break;
    case 13:
      offset2 = 0.75;
      break;
    case 14:
      offset2 = 0;
      break;
    case 15:
      offset2 = -1.5;
      break;
  }
  fireProp.scale.set(0.003 / view);
  fireProp.x = player.x - Math.cos(player.rotation) * 30;
  fireProp.y = player.y - Math.sin(player.rotation) * 30;
  fireProp.rotation = player.rotation - Math.PI / 2;
  if (isAlive) {
    if (jetOnFire == 1 || jetOnFire2 == 1) {
      addIndicator("fire");
      fireProp.visible = false;
      if (!fireSound.playing()) {
        fireSound.play();
      }
      if (!onFireSound.playing()) {
        onFireSound.play();
      }
    }
    if (jetOnFire == 1) {
      hullHealth -= delta * 2;
      jetHealth -= delta * 3;
      fuel -= delta * 1;

      let c = new Particle(
        assets.contrail,
        camX +
          (player.x - app.screen.width / 2) * view +
          Math.cos(player.rotation) * -25 +
          Math.cos(player.rotation - Math.PI / 2) * offset +
          getRandom(-0.5, 0.5),
        -((player.y - app.screen.height / 2) * view - camY) -
          Math.sin(player.rotation - Math.PI / 2) * offset -
          Math.sin(player.rotation) * -25 +
          getRandom(-0.5, 0.5),
        getRandom(-360, 360),
        thrustX + getRandom(-50, 50),
        thrustY + getRandom(-50, 50),
        1,
        0.02525,
        0xffa500,
      );
      fires.push(c);
      gameLayer.addChildAt(c, 0);
      if (Math.trunc(getRandom(0, app.ticker.FPS / 2)) == 10) {
        let c2 = new Particle(
          assets.contrail,
          camX +
            (player.x - app.screen.width / 2) * view +
            Math.cos(player.rotation) * -25 +
            Math.cos(player.rotation - Math.PI / 2) * offset +
            getRandom(-75, 75),
          -((player.y - app.screen.height / 2) * view - camY) -
            Math.sin(player.rotation - Math.PI / 2) * offset -
            Math.sin(player.rotation) * -25 +
            getRandom(-75, 75),
          getRandom(-360, 360),
          thrustX + getRandom(-50, 50),
          thrustY + getRandom(-50, 50),
          1,
          0.02525,
          0xffa500,
        );
        fires.push(c2);
        gameLayer.addChildAt(c2, 0);
      }
    } else if (jetOnFire >= 2 && jetOnFire < 3) {
      onFireSound.stop();
      fireSound.stop();
      jetOnFire += delta * 1.1;
      let c = new Particle(
        assets.contrail,
        camX +
          (player.x - app.screen.width / 2) * view +
          Math.cos(player.rotation) * -25 +
          Math.cos(player.rotation - Math.PI / 2) * offset +
          getRandom(-2.5, 2.5),
        -((player.y - app.screen.height / 2) * view - camY) -
          Math.sin(player.rotation - Math.PI / 2) * offset -
          Math.sin(player.rotation) * -25 +
          getRandom(-2.5, 2.5),
        getRandom(-360, 360),
        getRandom(-360, 360),
        getRandom(-360, 360),
        1,
        0.04,
        0x365a9c,
      );
      contrails.push(c);
      gameLayer.addChildAt(c, 0);
    } else {
      if (jetHealth <= 66 && jetHealth > 33) {
        let c = new Particle(
          assets.contrail,
          camX +
            (player.x - app.screen.width / 2) * view +
            Math.cos(player.rotation) * -25 +
            Math.cos(player.rotation - Math.PI / 2) * offset,
          -((player.y - app.screen.height / 2) * view - camY) -
            Math.sin(player.rotation - Math.PI / 2) * offset -
            Math.sin(player.rotation) * -25,
          getRandom(-360, 360),
          getRandom(-25, 25),
          getRandom(-25, 25),
          1,
          0.05,
          0xffffff,
        );
        smokes.push(c);
        gameLayer.addChildAt(c, 0);
      } else if (jetHealth <= 33 && jetHealth > 5) {
        let c = new Particle(
          assets.contrail,
          camX +
            (player.x - app.screen.width / 2) * view +
            Math.cos(player.rotation) * -25 +
            Math.cos(player.rotation - Math.PI / 2) * offset,
          -((player.y - app.screen.height / 2) * view - camY) -
            Math.sin(player.rotation - Math.PI / 2) * offset -
            Math.sin(player.rotation) * -25,
          getRandom(-360, 360),
          getRandom(-25, 25),
          getRandom(-25, 25),
          1,
          0.05,
          0x000000,
        );
        smokes.push(c);
        gameLayer.addChildAt(c, 0);
      } else if (jetHealth <= 5) {
        jetProp2.visible = false;
      }
    }
    if (jetOnFire2 == 1) {
      hullHealth -= delta * 2;
      jetHealth2 -= delta * 3;
      fuel -= delta * 1;
      let c2 = new Particle(
        assets.contrail,
        camX +
          (player.x - app.screen.width / 2) * view +
          Math.cos(player.rotation) * -25 +
          Math.cos(player.rotation - Math.PI / 2) * offset2 +
          getRandom(-0.5, 0.5),
        -((player.y - app.screen.height / 2) * view - camY) -
          Math.sin(player.rotation - Math.PI / 2) * offset2 -
          Math.sin(player.rotation) * -25 +
          getRandom(-0.5, 0.5),
        getRandom(-360, 360),
        thrustX + getRandom(-50, 50),
        thrustY + getRandom(-50, 50),
        1,
        0.02525,
        0xffa500,
      );
      fires.push(c2);
      gameLayer.addChildAt(c2, 0);
      if (Math.trunc(getRandom(0, app.ticker.FPS / 2)) == 10) {
        let c3 = new Particle(
          assets.contrail,
          camX +
            (player.x - app.screen.width / 2) * view +
            Math.cos(player.rotation) * -25 +
            Math.cos(player.rotation - Math.PI / 2) * offset2 +
            getRandom(-75, 75),
          -((player.y - app.screen.height / 2) * view - camY) -
            Math.sin(player.rotation - Math.PI / 2) * offset2 -
            Math.sin(player.rotation) * -25 +
            getRandom(-75, 75),
          getRandom(-360, 360),
          thrustX + getRandom(-50, 50),
          thrustY + getRandom(-50, 50),
          1,
          0.02525,
          0xffa500,
        );
        fires.push(c3);
        gameLayer.addChildAt(c3, 0);
      }
    } else if (jetOnFire2 >= 2 && jetOnFire2 < 3) {
      onFireSound.stop();
      fireSound.stop();
      jetOnFire2 += delta * 1.1;
      let c = new Particle(
        assets.contrail,
        camX +
          (player.x - app.screen.width / 2) * view +
          Math.cos(player.rotation) * -25 +
          Math.cos(player.rotation - Math.PI / 2) * offset2 +
          getRandom(-2.5, 2.5),
        -((player.y - app.screen.height / 2) * view - camY) -
          Math.sin(player.rotation - Math.PI / 2) * offset2 -
          Math.sin(player.rotation) * -25 +
          getRandom(-2.5, 2.5),
        getRandom(-360, 360),
        getRandom(-360, 360),
        getRandom(-360, 360),
        0.5,
        0.04,
        0x365a9c,
      );
      contrails.push(c);
      gameLayer.addChildAt(c, 0);
    } else {
      if (jetHealth2 <= 66 && jetHealth2 > 33) {
        let c = new Particle(
          assets.contrail,
          camX +
            (player.x - app.screen.width / 2) * view +
            Math.cos(player.rotation) * -25 +
            Math.cos(player.rotation - Math.PI / 2) * offset2,
          -((player.y - app.screen.height / 2) * view - camY) -
            Math.sin(player.rotation - Math.PI / 2) * offset2 -
            Math.sin(player.rotation) * -25,
          getRandom(-360, 360),
          getRandom(-25, 25),
          getRandom(-25, 25),
          1,
          0.05,
          0xffffff,
        );
        smokes.push(c);
        gameLayer.addChildAt(c, 0);
      } else if (jetHealth2 <= 33 && jetHealth2 > 5) {
        let c = new Particle(
          assets.contrail,
          camX +
            (player.x - app.screen.width / 2) * view +
            Math.cos(player.rotation) * -25 +
            Math.cos(player.rotation - Math.PI / 2) * offset2,
          -((player.y - app.screen.height / 2) * view - camY) -
            Math.sin(player.rotation - Math.PI / 2) * offset2 -
            Math.sin(player.rotation) * -25,
          getRandom(-360, 360),
          getRandom(-25, 25),
          getRandom(-25, 25),
          1,
          0.05,
          0x000000,
        );
        smokes.push(c);
        gameLayer.addChildAt(c, 0);
      } else if (jetHealth2 <= 5) {
        jetProp.visible = false;
      }
    }
    if (fuel < 0) fuel = 0;
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    Howler.mute(true);
    paused = true;
  } else {
    Howler.mute(false);
  }
});

function gameLoop() {
  playermissiletargetsX = [];
  playermissiletargetsY = [];
  enemymissiletargetsX = [];
  enemymissiletargetsY = [];
  if (animationframeCounter2 == 0) {
    screenLength = Math.sqrt(
      Math.pow(app.screen.width, 2) + Math.pow(app.screen.height, 2),
    );
  }
  let mousePosition = app.renderer.events.pointer.global;
  let delta = 1 / app.ticker.FPS;
  if (delta > 1 / 12) delta = 1 / 12;
  if (pressedKeys["KeyP"] == 2) {
    if (isAlive) {
      if (paused) paused = false;
      else paused = true;
    } else {
      paused = false;
    }
  }

  if (gameScene.visible) {
    updateHUD(delta);
    if (information.alpha < 1) information.alpha += delta;
    if (!paused) {
      timer += delta;
      enemySpawnTimer -= delta;
      if (enemySpawnTimer <= 0 || (enemies.length == 0 && score > 10)) {
        if (!(enemies.length == 0 && score > 10)) {
          enemySpawnTimer = getRandom(30, 60);
        }
        if (getRandom(0, 1) < 0.5)
          addEnemy(
            playerX + getRandom(80000, 180000),
            getRandom(2000, 80000),
            -Math.PI / 2,
          );
        else
          addEnemy(
            playerX - getRandom(80000, 180000),
            getRandom(2000, 80000),
            Math.PI / 2,
          );
      }
      blackOutTimer -= delta;
      Howler.volume(lerp(Howler.volume(), 1, 0.2 * delta));
      if (blackOutTimer > 0.5) {
        volume -= delta;
        if (volume < 0) {
          volume = 0;
        }
      } else {
        volume += delta;
        if (
          volume >
          master_volume * (1 - clamp(distanceToCamera / 3000, 0, 1))
        ) {
          volume = master_volume * (1 - clamp(distanceToCamera / 3000, 0, 1));
        }
      }
      if (!pulse.playing() && isAlive && audio_preventer) {
        pulse.play();
      }
      killSound.volume(volume);
      terrainSound.volume(volume);
      stallSound.volume(volume);
      minigun_start.volume(volume);
      minigun_continue.volume(volume);
      pullupSound.volume(volume);
      altitudeSound.volume(volume);
      overSpeed.volume(volume);
      flareSound.volume(volume);
      error.volume(volume);
      radarLock.volume(volume);
      missileFar.volume(volume);
      missileClose.volume(volume);
      fireMissile.volume(volume * 3);
      missileLaunch.volume(volume);
      overgSound.volume(volume);
      overspeedClicks.volume(volume);
      fireSound.volume(volume);
      sonicboom.volume(volume);
      damageLeft.volume(volume);
      flightControls.volume(volume);
      fuelLowSound.volume(volume);
      bingoSound.volume(volume);
      waterSound.volume(volume * 3);
      damageRight.volume(volume);
      onFireSound.volume(volume);
      tookHit.volume(volume);
      if (
        !missileClose.playing() &&
        !missileFar.playing() &&
        missileLockOn != 0
      ) {
        if (missileLockOn == 1) {
          missileFar.play();
        } else {
          missileClose.play();
        }
      }
      pulse.volume(
        (master_volume - volume) * (1 - clamp(distanceToCamera / 3000, 0, 1)),
      );
      wind.volume(volume * clamp(speed - 1.4, 0, 1));
      engine.rate(clamp(speed, 0.5, 2));
      contrailer.volume(volume * 3);
      if (isAlive && audio_preventer) {
        if (!wind.playing()) {
          wind.play();
        }
        if (!engine.playing() && fuel > 0) {
          engine.play();
        }
      }
      if (fuel <= 0) {
        engine.volume(lerp(engine.volume(), 0, delta));
        jet_continue.stop();
        jet_start.stop();
      } else {
        engine.volume(
          volume * 0.25 * clamp((jetHealth + jetHealth) / 100, 0, 1),
        );
      }
      if (playerY > 80000) {
        addIndicator("space");
      } else {
        removeIndicator("space");
      }
      let jetSpeed = player.currentMach * SPEED_OF_SOUND;
      for (let i = 0; i < environment.length; i++) {
        environment[i].update(
          camX,
          camY,
          view,
          app.screen.width,
          app.screen.height,
        );
      }
      if (canMove) {
        camX = playerX;
        camY = playerY;
        // if (missiles[0]) {
        //   camX = missiles[0].positionX;
        //   camY = missiles[0].positionY;
        // }
        camPushX = lerp(camPushX, 0, 2 * delta);
        camPushY = lerp(camPushY, 0, 2 * delta);

        if (player.fireRateTimer > 0) player.fireRateTimer -= delta;
        if (player.missileFireTimer > 0) player.missileFireTimer -= delta;
        if (isAlive) detectKeys(delta);
        player.rotation = lerp(player.rotation, playerAngle, delta * 8);
        healthCalculations(delta);
        changeAnimationFrame(delta);
        if (isAlive) {
          if (jetHealth > 0) {
            fuel -= delta * 0.05;
          }
          if (jetHealth2 > 0) {
            fuel -= delta * 0.05;
          }
        }
        thrustY = lerp(thrustY, -1 * SPEED_OF_SOUND, 0.35 * delta);
        thrustY = lerp(
          thrustY,
          -Math.sin(player.rotation) * jetSpeed,
          delta * 2,
        );
        if (player.currentMach > 0.1 && Math.sin(playerAngle) < -0.6)
          player.currentMach -= clamp(
            Math.abs(
              Math.sqrt(thrustX * thrustX + thrustY * thrustY) - jetSpeed,
            ) / 3000000,
            0.0,
            0.01,
          );
        if (playerY > 65000 && player.currentMach > 0) {
          player.currentMach -= 0.15 * delta;
        }
        if (player.currentMach < 10 && Math.sin(playerAngle) > 0.6) {
          player.currentMach += 0.11 * delta;
        }
        if (blackOutTimer > 0 || hullHealth <= 0) {
          playerAngle +=
            0.23 *
            delta *
            Math.atan2(
              Math.sin(Math.PI / 2 - playerAngle),
              Math.cos(Math.PI / 2 - playerAngle),
            );
        }
        if (player.currentMach < 0.35) {
          thrustY = lerp(thrustY, -1.5 * SPEED_OF_SOUND, 0.25 * delta);
          playerAngle +=
            0.36 *
            delta *
            Math.atan2(
              Math.sin(Math.PI / 2 - playerAngle),
              Math.cos(Math.PI / 2 - playerAngle),
            );
        }
        if (
          player.currentMach > 1.3 &&
          Math.abs(Math.sin(playerAngle) < 0.25) &&
          player.currentMach > 0
        ) {
          player.currentMach -= 0.02 * delta;
        }
        if (speed < 1) {
          sonic = true;
        }
        if (sonic && speed > 1) {
          sonic = false;
          let c = new Particle(
            assets.sonic,
            playerX - Math.cos(player.rotation) * -25,
            playerY + Math.sin(player.rotation) * -25,
            player.rotation + Math.PI,
          );
          contrails.push(c);
          gameLayer.addChildAt(c, 0);
          sonicboom.play();
        }
        if (Math.abs(playerAngleAcceleration) > 3 && player.currentMach > 1) {
          let c = new Particle(
            assets.contrail,
            playerX - Math.cos(player.rotation) * 25,
            playerY + Math.sin(player.rotation) * 25,
            getRandom(-360, 360),
          );
          contrails.push(c);
          gameLayer.addChildAt(c, 0);
          if (!contrailer.playing() && audio_preventer) {
            contrailer.play();
          }
        }
      } else {
        jetProp.alpha = 0;
        jetProp2.alpha = 0;
        camX = playerX;
        camY = lerp(camY, playerY, delta * 3);
        if (Math.abs(camY - playerY) < 2) {
          viewchanger = 1;
          canMove = true;
        }

        player.rotation = lerp(player.rotation, playerAngle, delta * 1.75);
      }
      thrustX = lerp(thrustX, Math.cos(player.rotation) * jetSpeed, delta * 2);
      view = lerp(view, viewchanger, delta * 3);

      closestEnemy = -1;
      let distance = 10000000;
      for (let i = enemies.length - 1; i >= 0; i--) {
        let e = enemies[i];
        if (
          e.distanceToPlayer < distance &&
          getAngleDifference(
            playerAngle,
            Math.atan2(e.py - playerY, playerX - e.px) - Math.PI,
          ) <
            Math.PI / 7
        ) {
          distance = e.distanceToPlayer;
          closestEnemy = i;
        }
        e.update(delta, animationframeCounter, animationframeCounter2);
        setKeys(e, delta);
        e.texture = assets[`enemy${e.enemyCostume}`];
        e.x = (e.px - camX) / view + app.screen.width / 2;
        e.y = (camY - e.py) / view + app.screen.height / 2;
        e.distanceToCamera = Math.sqrt(
          Math.pow(e.px - camX, 2) + Math.pow(e.py - camY, 2),
        );
        e.distanceToPlayer = Math.sqrt(
          Math.pow(e.px - playerX, 2) + Math.pow(e.py - playerY, 2),
        );
        e.scale.set(0.1 / view);
        e.jetProp.scale.set(0.1 / view);
        e.jetProp2.scale.set(0.1 / view);
        if (e.isAlive && e.py <= 0) {
          addScore(50);
          addMessage("+50 Enemy Crash");
          addSupplies();
          e.isAlive = false;
        }
        if (e.isAlive) {
          if (e.sonic && e.speed > 1) {
            e.sonic = false;
            let c = new Particle(
              assets.sonic,
              e.px - Math.cos(e.rotation) * -25,
              e.py + Math.sin(e.rotation) * -25,
              e.rotation + Math.PI,
            );
            contrails.push(c);
            gameLayer.addChildAt(c, 0);
          }
          if (Math.abs(e.enemyAngleAcceleration) > 3 && e.currentMach > 1) {
            let c = new Particle(
              assets.contrail,
              e.px - Math.cos(e.rotation) * 25,
              e.py + Math.sin(e.rotation) * 25,
              getRandom(-360, 360),
            );
            contrails.push(c);
            gameLayer.addChildAt(c, 0);
          }
          if ((e.jetOnFire == 1 || e.jetOnFire2 == 1) && e.onFireTimer > 1.7) {
            if (e.jetOnFire == 1) {
              e.jetOnFire = 2;
            }
            if (jetOnFire2 == 1) {
              e.jetOnFire2 = 2;
            }
            e.onFireTimer = 0;
          }
          if (e.fireRateTimer <= 0 && e.gunCount > 0) {
            if (e.keys[4]) {
              let bullet = new Bullet(
                bulletTexture,
                e.px,
                e.py,
                e.enemyAngle + getRandom(-0.003, 0.003),
                true,
              );
              gameLayer.addChildAt(bullet, 0);
              projectiles.push(bullet);
              e.fireRateTimer = 1 / e.fireRate;
              e.gunCount -= 1;
              e.gunReloadTimer = 5;
            }
          }
          if (e.gunCount <= 0) {
            e.gunReloadTimer -= delta;
            if (e.gunReloadTimer <= 0) {
              e.gunCount = 100;
            }
          }
          if (e.keys[5]) {
            e.flaresTimer = 0.25;
            e.keys[5] = false;
            e.flaresCount -= 2;
            let c = new Particle(
              assets.flare,
              e.px -
                Math.cos(e.rotation) * 20 -
                Math.cos(e.rotation + Math.PI / 2) * 20,
              e.py +
                Math.sin(e.rotation) * 20 +
                Math.sin(e.rotation + Math.PI / 2) * 20,
              getRandom(-360, 360),
              e.thrustX -
                Math.cos(
                  e.rotation +
                    (Math.PI + getRandom(-Math.PI / 8, Math.PI / 8)) / 2,
                ) *
                  getRandom(1000, 2000),
              e.thrustY +
                Math.sin(
                  e.rotation +
                    (Math.PI + getRandom(-Math.PI / 8, Math.PI / 8)) / 2,
                ) *
                  getRandom(1000, 2000),
              1,
              0.1,
              0xffffff,
              true,
            );
            flares.push(c);
            gameLayer.addChildAt(c, 0);
            let p = new Particle(
              assets.flare,
              e.px -
                Math.cos(e.rotation) * 20 -
                Math.cos(e.rotation - Math.PI / 2) * 20,
              e.py +
                Math.sin(e.rotation) * 20 +
                Math.sin(e.rotation - Math.PI / 2) * 20,
              getRandom(-360, 360),
              e.thrustX -
                Math.cos(
                  e.rotation -
                    (Math.PI + getRandom(-Math.PI / 8, Math.PI / 8)) / 2,
                ) *
                  getRandom(1000, 2000),
              e.thrustY +
                Math.sin(
                  e.rotation -
                    (Math.PI + getRandom(-Math.PI / 8, Math.PI / 8)) / 2,
                ) *
                  getRandom(1000, 2000),
              1,
              0.1,
              0xffffff,
              true,
            );
            flares.push(p);
            gameLayer.addChildAt(p, 0);
          }
          if (e.keys[6] && e.missileCount > 0 && e.missileFireTimer <= 0) {
            let missile = new Missile(
              missileTexture,
              e.px,
              e.py,
              e.rotation,
              e.thrustX,
              e.thrustY,
              e.currentMach,
              missileflying.play(),
            );
            missile.targetID = -2;
            missileflying.volume(0, missile.sound);
            gameLayer.addChildAt(missile, 0);
            missiles.push(missile);
            e.missileFireTimer = 0.8;
            e.missileCount -= 1;
          }
          enemyHealthCalculations(e, delta);
        } else {
          e.arrow.alpha = 0;
          if (e.alpha <= 0) {
            gameLayer.removeChild(e.jetProp);
            gameLayer.removeChild(e.jetProp2);
            gameLayer.removeChild(e.fireProp);
            foregroundLayer.removeChild(e.arrow);
            e.destroy();
            enemies.splice(i, 1);
          }
        }
      }

      player.x = (playerX - camX) / view + app.screen.width / 2;
      player.y = (camY - playerY) / view + app.screen.height / 2;

      player.x += camPushX;
      player.y += camPushY;
      player.scale.set(0.1 / view);
      playerX += thrustX * delta;
      playerY += thrustY * delta;
      missileLockOn = 0;
      // playerX = 0;
      // playerY = 10000;
      // thrustX = 0;
      // thrustY = 0;
      // playerAngle = -Math.PI / 100;
      // playerAngleAcceleration = 0;
      // player.currentMach = 1;

      // enemies[0].px = 300;
      // enemies[0].py = 10000;
      // enemies[0].thrustX = 0;
      // enemies[0].thrustY = 0;
      // enemies[0].enemyAngle = -Math.PI;
      // enemies[0].enemyAngleAcceleration = 0;
      // enemies[0].currentMach = 1;

      distanceToCamera = Math.sqrt(
        Math.pow(playerX - camX, 2) + Math.pow(playerY - camY, 2),
      );
      playerAngle += (playerAngleAcceleration / 2.08333333) * delta;
      if (playerY <= 50) {
        if (isAlive) {
          blackOutTimer = 5;
        }
        isAlive = false;
        playerY = 50;
        thrustY = 0;
        hullHealth = 0.1;
        jetHealth = 0;
        jetHealth2 = 0;
        fuel = 0;
        player.currentMach = 0;
        thrustX = lerp(thrustX, 0, 16 * delta);
        jetSpeed = 0;
        stopGameSounds();
      }
      if (
        player.currentMach > 1.57 &&
        !overspeedClicks.playing() &&
        isAlive &&
        hullHealth > 0 &&
        audio_preventer
      ) {
        overspeedClicks.play();
      }
      setBackgroundColor(delta);

      for (let i = flares.length - 1; i >= 0; i--) {
        let c = flares[i];
        c.x = (c.px - camX) / view + app.screen.width / 2;
        c.y = (camY - c.py) / view + app.screen.height / 2;
        c.scale.set(c.s / view);
        c.fade(delta * 0.1);
        c.accel = lerp(c.accel, -800, 0.25 * delta);
        c.py += c.accel * delta;
        c.px += c.initSpeedX * delta;
        c.py += c.initSpeedY * delta;
        c.initSpeedX = lerp(c.initSpeedX, 0, 7 * delta);
        c.initSpeedY = lerp(c.initSpeedY, 0, 7 * delta);
        if (c.s2 == 0) {
          if (c.isEnemy) {
            playermissiletargetsX.push(c.px);
            playermissiletargetsY.push(c.py);
          } else {
            enemymissiletargetsX.push(c.px);
            enemymissiletargetsY.push(c.py);
          }
        }
        if (c.py <= 0) {
          c.py = 0;
          c.initSpeedX = 0;
          c.initSpeedY = 0;
        }
        let p = new Particle(
          assets.contrail,
          c.px,
          c.py,
          getRandom(-360, 360),
          0,
          0,
          c.alpha,
          0.035,
        );
        contrails.push(p);
        gameLayer.addChildAt(p, 0);
        if (c.alpha <= 0) {
          c.destroy();
          flares.splice(i, 1);
        }
      }
      for (let i = 0; i < projectiles.length; i++) {
        let p = projectiles[i];
        if (
          !p.update(
            camX,
            camY,
            view,
            app.screen.width,
            app.screen.height,
            delta,
          )
        ) {
          projectiles.splice(i, 1);
        } else {
          if (p.isEnemy) {
            if (isPointInSprite(p, player)) {
              p.spawnTimer = -1;
              hullHealth -= 0.5;
              if (Math.trunc(getRandom(0, 2)) == 0) {
                jetHealth -= 0.25;
                if (Math.trunc(getRandom(0, 120)) == 5) {
                  jetOnFire = 1;
                }
              } else {
                jetHealth2 -= 0.25;
                if (Math.trunc(getRandom(0, 120)) == 5) {
                  jetOnFire2 = 1;
                }
              }
              let c = new Particle(
                assets[`pdebris${Math.trunc(getRandom(0, 9))}`],
                p.positionX + getRandom(-10, 10),
                p.positionY + getRandom(-10, 10),
                getRandom(-360, 360),
                thrustX,
                thrustY - 200,
                1,
                0.01,
                0xffffff,
                false,
              );
              smokes.push(c);
              gameLayer.addChildAt(c, 1);
              let m = hitSound.play();
              hitSound.volume(0.3 * volume, m);
              hitSound.rate(getRandom(0.9, 1.1), m);
              break;
            }
          } else {
            for (let j = 0; j < enemies.length; j++) {
              if (isPointInSprite(p, enemies[j])) {
                p.spawnTimer = -1;
                addScore(2);
                let s = messages[messages.length - 1];
                if (s && s.text.includes("Scored Hit")) {
                  s.text =
                    "+" + (Number(s.text.slice(0, 3)) + 2) + " Scored Hit";
                  s.timer = 5;
                } else {
                  addMessage("+2 Scored Hit");
                }
                enemies[j].hullHealth -= 4;
                if (Math.trunc(getRandom(0, 2)) == 0) {
                  enemies[j].jetHealth -= 2;
                  if (Math.trunc(getRandom(0, 120)) == 5) {
                    enemies[j].jetOnFire = 1;
                  }
                } else {
                  enemies[j].jetHealth2 -= 2;
                  if (Math.trunc(getRandom(0, 120)) == 5) {
                    enemies[j].jetOnFire2 = 1;
                  }
                }
                let c = new Particle(
                  assets[`edebris${Math.trunc(getRandom(0, 9))}`],
                  p.positionX + getRandom(-10, 10),
                  p.positionY + getRandom(-10, 10),
                  getRandom(-360, 360),
                  enemies[j].thrustX,
                  enemies[j].thrustY - 200,
                  1,
                  0.06,
                  0xffffff,
                  false,
                );
                smokes.push(c);
                gameLayer.addChildAt(c, 1);
                let m = hitSound.play();
                hitSound.volume(
                  0.3 *
                    volume *
                    (1 - clamp(enemies[j].distanceToPlayer / 1700, 0, 1)),
                  m,
                );
                hitSound.rate(getRandom(0.9, 1.1), m);
                break;
              }
            }
          }
        }
      }
      for (let i = 0; i < missiles.length; i++) {
        let p = missiles[i];
        if (
          !p.update(
            camX,
            camY,
            view,
            app.screen.width,
            app.screen.height,
            delta,
          )
        ) {
          missileflying.stop(p.sound);
          let c = new Particle(
            assets[`explosion${Math.trunc(getRandom(0, 2))}`],
            p.positionX,
            p.positionY,
            getRandom(-360, 360),
            p.thrustX,
            p.thrustY,
            1,
            0.75,
            0xffffff,
            false,
          );
          let r = Math.trunc(getRandom(0, 5));
          let sounder;
          if (r == 0) {
            sounder = explosion1Sound.play();
            explosion1Sound.volume(
              volume *
                (1 -
                  clamp(
                    Math.sqrt(
                      Math.pow(p.positionX - camX, 2) +
                        Math.pow(p.positionY - camY, 2),
                    ) / 3000,
                    0,
                    1,
                  )),
              sounder,
            );
            explosion1Sound.rate(getRandom(0.75, 1.25), sounder);
          } else if (r == 1) {
            sounder = explosion2Sound.play();
            explosion2Sound.volume(
              volume *
                (1 -
                  clamp(
                    Math.sqrt(
                      Math.pow(p.positionX - camX, 2) +
                        Math.pow(p.positionY - camY, 2),
                    ) / 3000,
                    0,
                    1,
                  )),
              sounder,
            );
            explosion2Sound.rate(getRandom(0.75, 1.25), sounder);
          } else if (r == 2) {
            sounder = explosion3Sound.play();
            explosion3Sound.volume(
              volume *
                (1 -
                  clamp(
                    Math.sqrt(
                      Math.pow(p.positionX - camX, 2) +
                        Math.pow(p.positionY - camY, 2),
                    ) / 3000,
                    0,
                    1,
                  )),
              sounder,
            );
            explosion3Sound.rate(getRandom(0.75, 1.25), sounder);
          } else if (r == 3) {
            sounder = explosion4Sound.play();
            explosion4Sound.volume(
              volume *
                (1 -
                  clamp(
                    Math.sqrt(
                      Math.pow(p.positionX - camX, 2) +
                        Math.pow(p.positionY - camY, 2),
                    ) / 3000,
                    0,
                    1,
                  )),
              sounder,
            );
            explosion4Sound.rate(getRandom(0.75, 1.25), sounder);
          } else {
            sounder = explosion5Sound.play();
            explosion5Sound.volume(
              volume *
                (1 -
                  clamp(
                    Math.sqrt(
                      Math.pow(p.positionX - camX, 2) +
                        Math.pow(p.positionY - camY, 2),
                    ) / 3000,
                    0,
                    1,
                  )),
              sounder,
            );
            explosion5Sound.rate(getRandom(0.75, 1.25), sounder);
          }
          explosions.push(c);
          gameLayer.addChildAt(c, 1);
          p.destroyer();
          missiles.splice(i, 1);
        } else {
          if (p.timerTillBoost < 0) {
            targetEnemy(p, delta);
            let c = new Particle(
              assets.contrail,
              p.positionX - Math.cos(p.rotation) * 8,
              p.positionY + Math.sin(p.rotation) * 8,
              getRandom(-360, 360),
              p.thrustX,
              p.thrustY,
              0.5,
              0.02,
              0xffa500,
            );
            c.zIndex = -1;
            fires.push(c);
            gameLayer.addChildAt(c, 0);
          }
        }
      }
      for (let i = fires.length - 1; i >= 0; i--) {
        let c = fires[i];
        c.x = (c.px - camX) / view + app.screen.width / 2;
        c.y = (camY - c.py) / view + app.screen.height / 2;
        c.px += c.initSpeedX * delta;
        c.py += c.initSpeedY * delta;
        c.scale.set(c.s / view);
        c.s2 += delta / 70;
        c.s += c.s2;
        c.fade(delta * 3.25);
        c.fadeblack(delta * 7);
        c.initSpeedX = lerp(c.initSpeedX, 0, 7 * delta);
        c.initSpeedY = lerp(c.initSpeedY, 0, 7 * delta);
        if (c.alpha <= 0) {
          c.destroy();
          fires.splice(i, 1);
        }
      }
      for (let i = explosions.length - 1; i >= 0; i--) {
        let c = explosions[i];
        c.x = (c.px - camX) / view + app.screen.width / 2;
        c.y = (camY - c.py) / view + app.screen.height / 2;
        c.px += c.initSpeedX * delta;
        c.py += c.initSpeedY * delta;
        c.scale.set(c.s / view);
        c.s = lerp(c.s, 0, delta);
        c.fade(delta * 5);
        c.initSpeedX = lerp(c.initSpeedX, 0, 7 * delta);
        c.initSpeedY = lerp(c.initSpeedY, 0, 7 * delta);
        c.zIndex = 120;
        pushCamera(c, delta);
        if (c.alpha <= 0) {
          c.destroy();
          explosions.splice(i, 1);
        }
      }
      for (let i = smokes.length - 1; i >= 0; i--) {
        let c = smokes[i];
        c.x = (c.px - camX) / view + app.screen.width / 2;
        c.y = (camY - c.py) / view + app.screen.height / 2;
        c.px += c.initSpeedX * delta;
        c.py += c.initSpeedY * delta;
        c.scale.set(c.s / view);
        c.s2 += delta / 50;
        c.s += c.s2;
        c.fade(delta * 4.5);
        c.initSpeedX = lerp(c.initSpeedX, 0, 7 * delta);
        c.initSpeedY = lerp(c.initSpeedY, 0, 7 * delta);
        if (c.alpha <= 0) {
          c.destroy();
          smokes.splice(i, 1);
        }
      }
      for (let i = contrails.length - 1; i >= 0; i--) {
        let c = contrails[i];
        c.x = (c.px - camX) / view + app.screen.width / 2;
        c.y = (camY - c.py) / view + app.screen.height / 2;
        c.scale.set(c.s / view);
        c.fade(delta * 3);
        if (c.alpha <= 0) {
          c.destroy();
          contrails.splice(i, 1);
        }
      }
    } else {
      stopGameSounds();
    }
  } else if (startScene.visible) {
    if (titleUI != null) {
      if (!titleUI.startBattle) {
        const alphaLocation =
          backgroundInfo[mmbg]["gradient"].lastIndexOf(",") + 1;
        const alpha = parseFloat(
          backgroundInfo[mmbg]["gradient"].slice(alphaLocation),
        );
        if (alpha < 0.45) {
          backgroundInfo[mmbg]["gradient"] =
            backgroundInfo[mmbg]["gradient"].slice(0, alphaLocation) +
            (alpha + delta) +
            ")";
        }
        mm_bg_elements[0].x = lerp(
          mm_bg_elements[0].x,
          app.screen.width / 1.05 - mousePosition.x / 2,
          2.5 * delta,
        );
        mm_bg_elements[0].y = lerp(
          mm_bg_elements[0].y,
          app.screen.height / 0.85 - mousePosition.y / 2,
          2.5 * delta,
        );
        mm_bg_elements[0].scale.set(app.screen.width / 800);
        mm_bg_elements[1].x = lerp(
          mm_bg_elements[1].x,
          app.screen.width / 0.85 - mousePosition.x / 5,
          2.5 * delta,
        );
        mm_bg_elements[1].y = lerp(
          mm_bg_elements[1].y,
          app.screen.height / 1.5 - mousePosition.y / 5,
          2.5 * delta,
        );
        mm_bg_elements[1].scale.set(app.screen.width / 1000);
        mm_bg_elements[2].x = lerp(
          mm_bg_elements[2].x,
          app.screen.width / 3 + mousePosition.x / 25,
          2.5 * delta,
        );
        mm_bg_elements[2].y = lerp(
          mm_bg_elements[2].y,
          app.screen.height / 2 + mousePosition.y / 25,
          2.5 * delta,
        );
        mm_bg_elements[2].scale.set(app.screen.width / 5000);
        mm_bg_elements[3].x = lerp(
          mm_bg_elements[3].x,
          -app.screen.width / 3 + mousePosition.x / 5,
          2.5 * delta,
        );
        mm_bg_elements[3].y = lerp(
          mm_bg_elements[3].y,
          app.screen.height / 2 + mousePosition.y / 5,
          2.5 * delta,
        );
        mm_bg_elements[3].scale.set(app.screen.width / 600);
        mm_bg_elements[4].x = lerp(
          mm_bg_elements[4].x,
          app.screen.width / 2 + mousePosition.x / 2,
          2.5 * delta,
        );
        mm_bg_elements[4].y = lerp(
          mm_bg_elements[4].y,
          app.screen.height / 2 + mousePosition.y / 2,
          2.5 * delta,
        );
        mm_bg_elements[4].scale.set(app.screen.width / 1200);
        mm_bg_elements[5].x = lerp(
          mm_bg_elements[5].x,
          -app.screen.width / 7 + mousePosition.x / 1.25,
          2.5 * delta,
        );
        mm_bg_elements[5].y = lerp(
          mm_bg_elements[5].y,
          -app.screen.height / 7 + mousePosition.y / 1.25,
          2.5 * delta,
        );
        mm_bg_elements[5].scale.set(app.screen.width / 6000);
        mm_bg_elements[6].alpha = 1;
        mm_bg_elements[6]
          .clear()
          .rect(0, 0, app.screen.width, app.screen.height)
          .fill(
            new PIXI.FillGradient({
              type: "linear",
              start: { x: 0, y: 1 },
              end: { x: 1, y: 0 },
              colorStops: [
                {
                  offset: 0,
                  color: backgroundInfo[mmbg]["gradient"],
                },
                { offset: 1, color: "rgba(255, 140, 0, 0)" },
              ],
              textureSpace: "local",
            }),
          );
        titleUI.x = lerp(
          titleUI.x,
          app.screen.width / 1.5 + mousePosition.x / 100,
          2.5 * delta,
        );
        titleUI.y = lerp(
          titleUI.y,
          app.screen.height / 6 + mousePosition.y / 100,
          2.5 * delta,
        );
        titleUI.scale.set(app.screen.width / 2500);
        if (keys["Enter"]) titleUI.startBattle = true;
      } else {
        if (mm_bg_elements[6].alpha > 0) {
          mm_bg_elements[6].alpha -= delta;
          titleUI.getChildByName("start_button").tint = "#ffffff";
          titleUI.y -= 5 / mm_bg_elements[6].alpha;
          for (let i = 0; i < mm_bg_elements.length - 1; i++) {
            if (mm_bg_elements[6].alpha > 0.01)
              mm_bg_elements[i].y -= 2 / mm_bg_elements[6].alpha;
          }
          setBackgroundColor(delta);
        } else {
          gameScene.visible = true;
          startScene.visible = false;
          for (const elements of mm_bg_elements) {
            elements.destroy();
          }
          const children = gameScene.children;
          const destroyItems = children.filter(
            (child) =>
              child instanceof Arrow ||
              child instanceof Particle ||
              child instanceof Enemy ||
              child instanceof Missile ||
              child instanceof Bullet,
          );
          destroyItems.forEach((item) => item.destroy());
          enemies = [];
          missiles = [];
          projectiles = [];
          explosions = [];
          contrails = [];
          smokes = [];
          flares = [];
          warningQueue = [];
          fires = [];
          isAlive = true;
          playerX = 0;
          playerY = 20000;
          playerAngleAcceleration = 0;
          playerAngle = 0;
          player.rotation = 0;
          enemySpawnTimer = 0;
          player.reset();
          jetOnFire = 0;
          jetOnFire2 = 0;
          killCount = 0;
          fuel = 100;
          hullHealth = 100;
          jetHealth = 100;
          jetHealth2 = 100;
          thrustX = SPEED_OF_SOUND;
          thrustY = 0;
          blackOutTimer = 0;
          camX = 0;
          camY = -app.screen.height;
          playerCostume = 0;
          player.texture = assets.player0;
          canMove = false;
          mmbg = -1;
          mm_bg_elements = [];
          titleUI.destroy();
          titleUI = null;
        }
      }
    }
  }

  for (let code in pressedKeys) {
    if (pressedKeys[code] === 2) {
      pressedKeys[code] = 1;
    }
  }
}
function stopGameSounds() {
  terrainSound.stop();
  stallSound.stop();
  pullupSound.stop();
  altitudeSound.stop();
  overSpeed.stop();
  overgSound.stop();
  pulse.stop();
  overspeedClicks.stop();
  brake.stop();
  brake_continue.stop();
  jet_continue.stop();
  jet_start.stop();
  explosion1Sound.stop();
  explosion2Sound.stop();
  explosion3Sound.stop();
  explosion4Sound.stop();
  explosion5Sound.stop();
  minigun_start.stop();
  minigun_continue.stop();
  engine.stop();
  wind.stop();
  sonicboom.stop();
  flareSound.stop();
  tookHit.stop();
  error.stop();
  radarLock.stop();
  fireMissile.stop();
  missileLaunch.stop();
  fireSound.stop();
  damageLeft.stop();
  damageRight.stop();
  onFireSound.stop();
  waterSound.stop();
  bingoSound.stop();
  fuelLowSound.stop();
  flightControls.stop();
  missileFar.stop();
  missileClose.stop();
  isPlayingWarningSound = false;
}
function end() {
  paused = true;
  contrails.forEach((c) => gameScene.removeChild(c));
  contrails = [];
  fires.forEach((c) => gameScene.removeChild(c));
  fires = [];
  flares.forEach((c) => gameScene.removeChild(c));
  flares = [];
  enemies.forEach((c) => gameScene.removeChild(c));
  enemies = [];
  app.canvas.onclick = null;
  gameOverScene.visible = true;
  gameOverScoreLabel.text = `Your final score: ${score}`;
  gameScene.visible = false;
}
function enemyHealthCalculations(e, delta) {
  if (!engine2.playing(e.sound)) {
    e.sound = engine2.play();
  }
  if (e.sound) {
    engine2.rate(clamp(e.currentMach, 0.5, 2), e.sound);
    engine2.volume(
      (1 -
        clamp(
          Math.sqrt(Math.pow(camX - e.px, 2) + Math.pow(camY - e.py, 2)) / 3000,
          0,
          1,
        )) *
        0.25 *
        volume,
      e.sound,
    );
  }
  if (e.currentMach > 2.25) {
    e.hullHealth -= delta * (e.currentMach / 2.45);
  }
  if (e.hullHealth < 0) {
    e.hullHealth = 0;
    if (e.isAlive) {
      addScore(100);
      addMessage("+100 Kill Confirmed");
      addSupplies();
      killSound.play();
      e.isAlive = false;
    }
  }
  if (e.jetHealth < 0) {
    e.jetHealth = 0;
  }
  if (e.jetHealth2 < 0) {
    e.jetHealth2 = 0;
  }
  e.fireProp.visible = false;
  let offset = 0;
  switch (e.enemyCostume) {
    case 0:
      offset = -2;
      break;
    case 1:
      offset = -1.5;
      break;
    case 2:
      offset = -2;
      break;
    case 3:
      offset = 1;
      break;
    case 4:
      offset = 2;
      break;
    case 5:
      offset = 1;
      break;
    case 6:
      offset = 1;
      break;
    case 7:
      offset = -1;
      break;
    case 8:
      offset = 0;
      break;
    case 9:
      offset = -1.5;
      break;
    case 10:
      offset = -4;
      break;
    case 11:
      offset = -3.5;
      break;
    case 12:
      offset = -4;
      break;
    case 13:
      offset = -4.5;
      break;
    case 14:
      offset = -4;
      break;
    case 15:
      offset = -3;
      break;
  }
  let offset2 = 0;
  switch (e.enemyCostume) {
    case 0:
      offset2 = -2.5;
      break;
    case 1:
      offset2 = -3;
      break;
    case 2:
      offset2 = -5;
      break;
    case 3:
      offset2 = -6;
      break;
    case 4:
      offset2 = -6.5;
      break;
    case 5:
      offset2 = -5;
      break;
    case 6:
      offset2 = -1;
      break;
    case 7:
      offset2 = -2;
      break;
    case 8:
      offset2 = -0.75;
      break;
    case 9:
      offset2 = 0;
      break;
    case 10:
      offset2 = 0;
      break;
    case 11:
      offset2 = 1.5;
      break;
    case 12:
      offset2 = 3.5;
      break;
    case 13:
      offset2 = 0.75;
      break;
    case 14:
      offset2 = -0.5;
      break;
    case 15:
      offset2 = -2.5;
      break;
  }
  e.fireProp.scale.set(0.003 / view);
  e.fireProp.x = e.x - Math.cos(e.rotation) * 30;
  e.fireProp.y = e.y - Math.sin(e.rotation) * 30;
  e.fireProp.rotation = e.rotation - Math.PI / 2;
  if (e.isAlive) {
    if (e.jetOnFire == 1 || e.jetOnFire2 == 1) {
      e.fireProp.visible = false;
    }
    if (e.jetOnFire == 1) {
      e.hullHealth -= delta * 2;
      e.jetHealth -= delta * 3;
      let c = new Particle(
        assets.contrail,
        camX +
          (e.x - app.screen.width / 2) * view +
          Math.cos(e.rotation) * -25 +
          Math.cos(e.rotation - Math.PI / 2) * offset +
          getRandom(-0.5, 0.5),
        -((e.y - app.screen.height / 2) * view - camY) -
          Math.sin(e.rotation - Math.PI / 2) * offset -
          Math.sin(e.rotation) * -25 +
          getRandom(-0.5, 0.5),
        getRandom(-360, 360),
        e.thrustX + getRandom(-50, 50),
        e.thrustY + getRandom(-50, 50),
        1,
        0.02525,
        0xffa500,
      );
      fires.push(c);
      gameLayer.addChildAt(c, 0);
      if (Math.trunc(getRandom(0, app.ticker.FPS / 2)) == 10) {
        let c2 = new Particle(
          assets.contrail,
          camX +
            (e.x - app.screen.width / 2) * view +
            Math.cos(e.rotation) * -25 +
            Math.cos(e.rotation - Math.PI / 2) * offset +
            getRandom(-75, 75),
          -((e.y - app.screen.height / 2) * view - camY) -
            Math.sin(e.rotation - Math.PI / 2) * offset -
            Math.sin(e.rotation) * -25 +
            getRandom(-75, 75),
          getRandom(-360, 360),
          e.thrustX + getRandom(-50, 50),
          e.thrustY + getRandom(-50, 50),
          1,
          0.02525,
          0xffa500,
        );
        fires.push(c2);
        gameLayer.addChildAt(c2, 0);
      }
    } else if (e.jetOnFire >= 2 && e.jetOnFire < 3) {
      e.jetOnFire += delta * 1.1;
      let c = new Particle(
        assets.contrail,
        camX +
          (e.x - app.screen.width / 2) * view +
          Math.cos(e.rotation) * -25 +
          Math.cos(e.rotation - Math.PI / 2) * offset +
          getRandom(-2.5, 2.5),
        -((e.y - app.screen.height / 2) * view - camY) -
          Math.sin(e.rotation - Math.PI / 2) * offset -
          Math.sin(e.rotation) * -25 +
          getRandom(-2.5, 2.5),
        getRandom(-360, 360),
        getRandom(-360, 360),
        getRandom(-360, 360),
        1,
        0.04,
        0x365a9c,
      );
      contrails.push(c);
      gameLayer.addChildAt(c, 0);
    } else {
      if (e.jetHealth <= 66 && e.jetHealth > 33) {
        let c = new Particle(
          assets.contrail,
          camX +
            (e.x - app.screen.width / 2) * view +
            Math.cos(e.rotation) * -25 +
            Math.cos(e.rotation - Math.PI / 2) * offset,
          -((e.y - app.screen.height / 2) * view - camY) -
            Math.sin(e.rotation - Math.PI / 2) * offset -
            Math.sin(e.rotation) * -25,
          getRandom(-360, 360),
          getRandom(-25, 25),
          getRandom(-25, 25),
          1,
          0.05,
          0xffffff,
        );
        smokes.push(c);
        gameLayer.addChildAt(c, 0);
      } else if (e.jetHealth <= 33 && e.jetHealth > 5) {
        let c = new Particle(
          assets.contrail,
          camX +
            (e.x - app.screen.width / 2) * view +
            Math.cos(e.rotation) * -25 +
            Math.cos(e.rotation - Math.PI / 2) * offset,
          -((e.y - app.screen.height / 2) * view - camY) -
            Math.sin(e.rotation - Math.PI / 2) * offset -
            Math.sin(e.rotation) * -25,
          getRandom(-360, 360),
          getRandom(-25, 25),
          getRandom(-25, 25),
          1,
          0.05,
          0x000000,
        );
        smokes.push(c);
        gameLayer.addChildAt(c, 0);
      } else if (e.jetHealth <= 5) {
        e.jetProp2.visible = false;
      }
    }
    if (e.jetOnFire2 == 1) {
      e.hullHealth -= delta * 2;
      e.jetHealth2 -= delta * 3;
      let c2 = new Particle(
        assets.contrail,
        camX +
          (e.x - app.screen.width / 2) * view +
          Math.cos(e.rotation) * -25 +
          Math.cos(e.rotation - Math.PI / 2) * offset2 +
          getRandom(-0.5, 0.5),
        -((e.y - app.screen.height / 2) * view - camY) -
          Math.sin(e.rotation - Math.PI / 2) * offset2 -
          Math.sin(e.rotation) * -25 +
          getRandom(-0.5, 0.5),
        getRandom(-360, 360),
        e.thrustX + getRandom(-50, 50),
        e.thrustY + getRandom(-50, 50),
        1,
        0.02525,
        0xffa500,
      );
      fires.push(c2);
      gameLayer.addChildAt(c2, 0);
      if (Math.trunc(getRandom(0, app.ticker.FPS / 2)) == 10) {
        let c3 = new Particle(
          assets.contrail,
          camX +
            (e.x - app.screen.width / 2) * view +
            Math.cos(e.rotation) * -25 +
            Math.cos(e.rotation - Math.PI / 2) * offset2 +
            getRandom(-75, 75),
          -((e.y - app.screen.height / 2) * view - camY) -
            Math.sin(e.rotation - Math.PI / 2) * offset2 -
            Math.sin(e.rotation) * -25 +
            getRandom(-75, 75),
          getRandom(-360, 360),
          thrustX + getRandom(-50, 50),
          thrustY + getRandom(-50, 50),
          1,
          0.02525,
          0xffa500,
        );
        fires.push(c3);
        gameLayer.addChildAt(c3, 0);
      }
    } else if (e.jetOnFire2 >= 2 && e.jetOnFire2 < 3) {
      e.jetOnFire2 += delta * 1.1;
      let c = new Particle(
        assets.contrail,
        camX +
          (e.x - app.screen.width / 2) * view +
          Math.cos(e.rotation) * -25 +
          Math.cos(e.rotation - Math.PI / 2) * offset2 +
          getRandom(-2.5, 2.5),
        -((e.y - app.screen.height / 2) * view - camY) -
          Math.sin(e.rotation - Math.PI / 2) * offset2 -
          Math.sin(e.rotation) * -25 +
          getRandom(-2.5, 2.5),
        getRandom(-360, 360),
        getRandom(-360, 360),
        getRandom(-360, 360),
        0.5,
        0.04,
        0x365a9c,
      );
      contrails.push(c);
      gameLayer.addChildAt(c, 0);
    } else {
      if (e.jetHealth2 <= 66 && e.jetHealth2 > 33) {
        let c = new Particle(
          assets.contrail,
          camX +
            (e.x - app.screen.width / 2) * view +
            Math.cos(e.rotation) * -25 +
            Math.cos(e.rotation - Math.PI / 2) * offset2,
          -((e.y - app.screen.height / 2) * view - camY) -
            Math.sin(e.rotation - Math.PI / 2) * offset2 -
            Math.sin(e.rotation) * -25,
          getRandom(-360, 360),
          getRandom(-25, 25),
          getRandom(-25, 25),
          1,
          0.05,
          0xffffff,
        );
        smokes.push(c);
        gameLayer.addChildAt(c, 0);
      } else if (e.jetHealth2 <= 33 && e.jetHealth2 > 5) {
        let c = new Particle(
          assets.contrail,
          camX +
            (e.x - app.screen.width / 2) * view +
            Math.cos(e.rotation) * -25 +
            Math.cos(e.rotation - Math.PI / 2) * offset2,
          -((e.y - app.screen.height / 2) * view - camY) -
            Math.sin(e.rotation - Math.PI / 2) * offset2 -
            Math.sin(e.rotation) * -25,
          getRandom(-360, 360),
          getRandom(-25, 25),
          getRandom(-25, 25),
          1,
          0.05,
          0x000000,
        );
        smokes.push(c);
        gameLayer.addChildAt(c, 0);
      } else if (e.jetHealth2 <= 5) {
        e.jetProp.visible = false;
      }
    }
  }
}
function setKeys(e, delta) {
  e.keys[0] = 0;
  e.keys[1] = 0;
  e.keys[2] = 0;
  e.keys[3] = 0;
  e.keys[4] = 0;
  e.keys[6] = 0;
  if (e.hullHealth <= 0 || e.py <= 0) {
    e.enemyAngle +=
      0.23 *
      delta *
      Math.atan2(
        Math.sin(Math.PI / 2 - e.enemyAngle),
        Math.cos(Math.PI / 2 - e.enemyAngle),
      );
    e.currentMach += 0.1 * delta;
    return;
  }
  let angleToPlayer = e.enemyAngle;
  if (isAlive) angleToPlayer = Math.atan2(e.py - playerY, playerX - e.px);
  e.arrow.alpha = 1 - clamp(Math.abs(e.distanceToCamera) / 15000, 0, 1);
  e.arrow.rotation = angleToPlayer - Math.PI;
  e.arrow.x = app.screen.width / 2 + Math.cos(e.arrow.rotation) * 200;
  e.arrow.y = app.screen.height / 2 + Math.sin(e.arrow.rotation) * 200;
  if (isAlive) {
    if (
      getAngleDifference(playerAngle, angleToPlayer - Math.PI) < Math.PI / 5 &&
      e.distanceToPlayer < screenLength * view * 4
    ) {
      if (e.currentMach < player.currentMach - 0.2) {
        e.currentMach += 0.3 * delta;
      } else if (
        e.currentMach > player.currentMach - 0.2 &&
        player.currentMach > 1.05
      ) {
        e.currentMach -= 0.3 * delta;
      }
      if (
        getAngleDifference(e.enemyAngle, angleToPlayer - Math.PI) <
        Math.PI / 2
      ) {
        e.inChase = true;
        if (isClockwise(e.enemyAngle, angleToPlayer - Math.PI)) {
          e.keys[1] = 1;
        } else {
          e.keys[0] = 1;
        }
      }
      e.keys[2] = 1;
    } else if (e.gunCount > 0) {
      if (e.distanceToPlayer > screenLength * view * 0.5) {
        if (getAngleDifference(e.enemyAngle, angleToPlayer) > Math.PI / 32) {
          if (isClockwise(e.enemyAngle, angleToPlayer)) {
            e.keys[1] = 1;
          } else {
            e.keys[0] = 1;
          }
        } else {
          if (
            e.distanceToPlayer < screenLength * view * 3 &&
            Math.trunc(getRandom(0, 10 / delta)) == 5
          ) {
            e.keys[6] = 1;
          }
        }
        e.keys[2] = 1;
        if (player.currentMach >= 1) {
          if (e.currentMach < player.currentMach + 0.15) {
            e.currentMach += 0.4 * delta;
          }
          if (e.currentMach > player.currentMach + 0.15) {
            e.currentMach -= 0.4 * delta;
          }
        }
      } else {
        e.keys[3] = 1;
        if (getAngleDifference(e.enemyAngle, angleToPlayer) > Math.PI / 32) {
          e.keys[4] = 0;
          if (isClockwise(e.enemyAngle, angleToPlayer)) {
            e.keys[1] = 1;
          } else {
            e.keys[0] = 1;
          }
        } else {
          e.keys[4] = 1;
        }
      }
    } else {
      if (getAngleDifference(e.enemyAngle, angleToPlayer) < Math.PI / 2) {
        if (isClockwise(e.enemyAngle, angleToPlayer)) {
          e.keys[0] = 1;
        } else {
          e.keys[1] = 1;
        }
      }
      e.keys[2] = 1;
    }
  }
  if (
    e.py < 1500 + 2.5 * e.currentMach * SPEED_OF_SOUND &&
    Math.sin(e.enemyAngle) > 0.25
  ) {
    e.keys[0] = 0;
    e.keys[1] = 0;
    e.keys[3] = 1;
    e.keys[2] = 0;
    if (Math.cos(e.enemyAngle) < 0) {
      e.keys[1] = 1;
    } else {
      e.keys[0] = 1;
    }
  }
  if (e.py < 1250 && (Math.sin(e.enemyAngle) >= 0 || e.thrustY < 0)) {
    e.keys[0] = 0;
    e.keys[1] = 0;
    e.keys[2] = 1;
    e.keys[3] = 0;
    if (Math.cos(e.enemyAngle) < 0) {
      e.keys[1] = 1;
    } else {
      e.keys[0] = 1;
    }
  }
  if (e.currentMach < 0.7 && Math.sin(e.enemyAngle) < 0) {
    e.keys[2] = 1;
    e.keys[3] = 0;
    e.keys[0] = 0;
    e.keys[1] = 0;
    if (Math.cos(e.enemyAngle) > 0) {
      e.keys[1] = 1;
    } else {
      e.keys[0] = 1;
    }
  }
}
function targetEnemy(p, delta) {
  if (!missileflying.playing(p.sound)) {
    p.sound = missileflying.play();
  }
  missileflying.volume(
    volume *
      (1 -
        clamp(
          Math.sqrt(
            Math.pow(camX - p.positionX, 2) + Math.pow(camY - p.positionY, 2),
          ) / 1700,
          0,
          1,
        )),
    p.sound,
  );
  if (p.targetID != -2) {
    let distance = 10000000;
    let closest = -1;
    for (let i = 0; i < playermissiletargetsX.length; i++) {
      if (
        Math.sqrt(
          Math.pow(playermissiletargetsX[i] - p.positionX, 2) +
            Math.pow(playermissiletargetsY[i] - p.positionY, 2),
        ) < distance
      ) {
        distance = Math.sqrt(
          Math.pow(playermissiletargetsX[i] - p.positionX, 2) +
            Math.pow(playermissiletargetsY[i] - p.positionY, 2),
        );
        closest = i;
      }
    }
    if (enemies[p.targetID]) {
      if (
        Math.sqrt(
          Math.pow(enemies[p.targetID].px - p.positionX, 2) +
            Math.pow(enemies[p.targetID].py - p.positionY, 2),
        ) < distance
      ) {
        closest = -1;
        distance = Math.sqrt(
          Math.pow(enemies[p.targetID].px - p.positionX, 2) +
            Math.pow(enemies[p.targetID].py - p.positionY, 2),
        );
      }
    }
    if (closest == -1 && enemies[p.targetID]) {
      let angleToClosest = Math.atan2(
        p.positionY - enemies[p.targetID].py,
        enemies[p.targetID].px - p.positionX,
      );
      if (distance < 1000) {
        p.currentMach = lerp(
          p.currentMach,
          enemies[p.targetID].currentMach + 0.15,
          delta,
        );
        if (distance < 100) {
          p.spawnTimer = -1;
        }
        if (
          enemies[p.targetID].flaresCount > 0 &&
          enemies[p.targetID].isAlive &&
          enemies[p.targetID].flaresTimer <= 0
        ) {
          enemies[p.targetID].keys[5] = true;
        }
      }
      if (getAngleDifference(p.rotation, angleToClosest) > Math.PI / 16) {
        if (isClockwise(p.rotation, angleToClosest)) {
          p.rotation += delta * 8;
        } else {
          p.rotation -= delta * 8;
        }
      }
    } else {
      let angleToClosest = Math.atan2(
        p.positionY - playermissiletargetsY[closest],
        playermissiletargetsX[closest] - p.positionX,
      );
      if (enemies[p.targetID]) {
        if (distance < 1000) {
          p.currentMach = lerp(
            p.currentMach,
            enemies[p.targetID].currentMach + 0.15,
            delta,
          );
          if (distance < 100) {
            p.spawnTimer = -1;
            for (let k = flares.length - 1; k >= 0; k--) {
              if (flares[k].px == playermissiletargetsX[closest]) {
                flares[k].s2 = 100;
                break;
              }
            }
          }
        }
        if (getAngleDifference(p.rotation, angleToClosest) > Math.PI / 16) {
          if (isClockwise(p.rotation, angleToClosest)) {
            p.rotation += delta * 8;
          } else {
            p.rotation -= delta * 8;
          }
        }
      }
    }
  } else {
    let distance = 10000000;
    let closest = -1;
    for (let i = 0; i < enemymissiletargetsX.length; i++) {
      if (
        Math.sqrt(
          Math.pow(enemymissiletargetsX[i] - p.positionX, 2) +
            Math.pow(enemymissiletargetsY[i] - p.positionY, 2),
        ) < distance
      ) {
        distance = Math.sqrt(
          Math.pow(enemymissiletargetsX[i] - p.positionX, 2) +
            Math.pow(enemymissiletargetsY[i] - p.positionY, 2),
        );
        closest = i;
      }
    }
    if (
      Math.sqrt(
        Math.pow(playerX - p.positionX, 2) + Math.pow(playerY - p.positionY, 2),
      ) < distance
    ) {
      closest = -1;
      distance = Math.sqrt(
        Math.pow(playerX - p.positionX, 2) + Math.pow(playerY - p.positionY, 2),
      );
    }
    if (closest == -1 && isAlive) {
      let angleToClosest = Math.atan2(
        p.positionY - playerY,
        playerX - p.positionX,
      );
      if (distance < 100) {
        p.spawnTimer = -1;
      }
      if (distance < 2700) {
        p.currentMach = lerp(p.currentMach, player.currentMach + 0.15, delta);
        missileLockOn = 2;
      } else if (missileLockOn == 0) {
        missileLockOn = 1;
      }
      if (getAngleDifference(p.rotation, angleToClosest) > Math.PI / 16) {
        if (isClockwise(p.rotation, angleToClosest)) {
          p.rotation += delta * 8;
        } else {
          p.rotation -= delta * 8;
        }
      }
    } else {
      let angleToClosest = Math.atan2(
        p.positionY - enemymissiletargetsY[closest],
        enemymissiletargetsX[closest] - p.positionX,
      );
      if (distance < 1000) {
        p.currentMach = lerp(p.currentMach, 1, delta);
        if (distance < 100) {
          p.spawnTimer = -1;
          for (let k = flares.length - 1; k >= 0; k--) {
            if (flares[k].px == enemymissiletargetsX[closest]) {
              flares[k].s2 = 100;
              break;
            }
          }
        }
      }
      if (getAngleDifference(p.rotation, angleToClosest) > Math.PI / 16) {
        if (isClockwise(p.rotation, angleToClosest)) {
          p.rotation += delta * 8;
        } else {
          p.rotation -= delta * 8;
        }
      }
    }
  }
}
function addScore(amount) {
  score += amount;
  if (score > highscore) {
    localStorage.setItem("highscore", JSON.stringify(score));
  }
}
function pushCamera(c, delta) {
  let dToCamera = Math.sqrt(
    Math.pow(c.px - playerX, 2) + Math.pow(c.py - playerY, 2),
  );
  let aToCamera = Math.atan2(c.py - playerY, playerX - c.px);
  if (dToCamera < 500) {
    if (isClockwise(playerAngle, aToCamera)) {
      playerAngleAcceleration -= (500 - dToCamera) / 5000;
    } else {
      playerAngleAcceleration += (500 - dToCamera) / 5000;
    }
    camPushX = (Math.cos(aToCamera) * (500 - dToCamera)) / 10;
    camPushY = -(Math.sin(aToCamera) * (500 - dToCamera)) / 10;
    if (c.s2 != 4.23 && dToCamera < 250) {
      c.s2 = 4.23;
      if (!tookHit.playing()) {
        tookHit.play();
      }
      hullHealth -= getRandom(20, 35);
      if (Math.trunc(getRandom(0, 2)) == 0) {
        jetHealth -= getRandom(30, 50);
        jetOnFire = 1;
      } else {
        jetHealth2 -= getRandom(30, 50);
        if (Math.trunc(getRandom(0, 120)) == 5) {
          jetOnFire2 = 1;
        }
      }
    }
  }
  for (let i = 0; i < enemies.length; i++) {
    let p = enemies[i];
    if (Math.sqrt(Math.pow(p.px - c.px, 2) + Math.pow(p.py - c.py, 2)) < 250) {
      if (c.pop != 4.23) {
        c.pop = 4.23;
        p.hullHealth -= getRandom(40, 70);
        addScore(25);
        addMessage("+25 Missile Hit");
        if (Math.trunc(getRandom(0, 2)) == 0) {
          p.jetHealth -= getRandom(60, 90);
          p.jetOnFire = 1;
        } else {
          p.jetHealth2 -= getRandom(60, 90);
          if (Math.trunc(getRandom(0, 120)) == 5) {
            p.jetOnFire2 = 1;
          }
        }
      }
    }
  }
}
function addSupplies() {
  killCount++;
  player.extinguishCount = Math.min(player.extinguishCount + 1, 2);
  player.missileCount = Math.min(
    player.missileCount + Math.round(getRandom(3, 6)),
    15,
  );
  player.flaresCount = Math.min(
    player.flaresCount + Math.round(getRandom(0, 3)) * 2,
    32,
  );
  player.fuel = Math.min(player.fuel + Math.round(getRandom(25, 35)), 100);
  addMessage("You earned more supplies!");
  if (
    (Math.round(getRandom(0, 3)) == 0 && hullHealth < 100) ||
    jetHealth < 100 ||
    jetHealth2 < 100
  ) {
    hullHealth = Math.min(hullHealth + 15, 100);
    jetHealth = Math.min(hullHealth + 15, 100);
    jetHealth2 = Math.min(hullHealth + 15, 100);
    addMessage("You repaired part of your jet!", 8);
  }
}

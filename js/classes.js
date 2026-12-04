const DEG_TO_RAD = Math.PI / 180;
const SPEED_OF_SOUND = 2775;
class Player extends PIXI.Sprite {
  constructor(texture, x = 0, y = 0) {
    super(texture);
    this.anchor.set(0.5, 0.5);
    this.scale.set(0.1);
    this.x = x;
    this.y = y;
    this.currentMach = 1;
    this.maxMach = 1.27;
    this.missileFireTimer = 0;
    this.missileCount = 15;
    this.gunReloadTimer = 0;
    this.gunCount = 100;
    this.extinguishCount = 2;
    this.flaresCount = 32;
    this.fireRateTimer = 0;
    this.fireRate = 60;
  }
  reset() {
    this.currentMach = 1;
    this.maxMach = 1.27;
    this.missileFireTimer = 0;
    this.missileCount = 15;
    this.gunReloadTimer = 0;
    this.gunCount = 100;
    this.extinguishCount = 2;
    this.flaresCount = 32;
    this.fireRateTimer = 0;
    this.fireRate = 60;
  }
}
class Enemy extends PIXI.Sprite {
  constructor(texture, x, y, jetProp, jetProp2, fireProp, arrow) {
    super(texture);
    this.anchor.set(0.5, 0.5);
    this.scale.set(0.1);
    this.x = x;
    this.y = y;
    this.px = x;
    this.py = y;
    this.currentMach = 1;
    this.maxMach = 1.3;
    this.missileFireTimer = 0;
    this.missileCount = 8;
    this.gunReloadTimer = 0;
    this.gunCount = 100;
    this.flaresCount = 4;
    this.fireRateTimer = 0;
    this.fireRate = 60;
    this.thrustX = 0;
    this.thrustY = 0;
    this.enemyAngle = 0;
    this.sonic = false;
    this.isAlive = true;
    this.enemyAngleAcceleration = 0;
    this.jetOnFire = 0;
    this.jetOnFire2 = 0;
    this.onFireTimer = 0;
    this.jetProp = jetProp;
    this.jetProp2 = jetProp2;
    this.jetHealth = 100;
    this.jetHealth2 = 100;
    this.hullHealth = 100;
    this.enemyCostume = 0;
    this.fireProp = fireProp;
    this.arrow = arrow;
    this.distanceToCamera = 0;
    this.distanceToPlayer = 0;
    this.isTargetedByMissile = 0;
    this.flaresTimer = 0;
    this.speed = 0;
    this.inChase = false;
    this.sound = null;
    this.keys = [
      false /*Left*/,
      false /*Right*/,
      false /*Up*/,
      false /*Down*/,
      false /*Shoot*/,
      false /*Counterflares*/,
      false /*Missile*/,
    ];
  }
  update(delta, animationframeCounter, animationframeCounter2) {
    let SPEED_OF_SOUND = 2775;
    let jetSpeed = SPEED_OF_SOUND * this.currentMach;
    this.speed =
      Math.sqrt(this.thrustX * this.thrustX + this.thrustY * this.thrustY) /
      SPEED_OF_SOUND;
    if (this.py > 0) {
      if (this.fireRateTimer > 0) this.fireRateTimer -= delta;
      if (this.missileFireTimer > 0) this.missileFireTimer -= delta;
      this.moveCalculations(delta, this.speed);
      this.rotation = lerp(this.rotation, this.enemyAngle, delta * 8);
      this.changeAnimationFrame(
        delta,
        animationframeCounter,
        animationframeCounter2,
      );
      this.thrustY = lerp(this.thrustY, -1 * SPEED_OF_SOUND, 0.35 * delta);
      this.thrustY = lerp(
        this.thrustY,
        -Math.sin(this.rotation) * jetSpeed,
        delta * 2,
      );
      if (this.currentMach > 0.1 && Math.sin(this.enemyAngle) < -0.6)
        this.currentMach -= clamp(
          Math.abs(
            Math.sqrt(
              this.thrustX * this.thrustX + this.thrustY * this.thrustY,
            ) - jetSpeed,
          ) / 3000000,
          0.0,
          0.01,
        );
      if (this.py > 65000 && this.currentMach > 0) {
        this.currentMach -= 0.15 * delta;
      }
      if (this.currentMach < 10 && Math.sin(this.enemyAngle) > 0.6) {
        this.currentMach += 0.11 * delta;
      }
      if (this.currentMach < 0.35) {
        this.thrustY = lerp(this.thrustY, -1.5 * SPEED_OF_SOUND, 0.25 * delta);
        this.enemyAngle +=
          0.36 *
          delta *
          Math.atan2(
            Math.sin(Math.PI / 2 - this.enemyAngle),
            Math.cos(Math.PI / 2 - this.enemyAngle),
          );
      }
      if (
        this.currentMach > 1.3 &&
        Math.abs(Math.sin(this.enemyAngle) < 0.25) &&
        this.currentMach > 0
      ) {
        this.currentMach -= 0.02 * delta;
      }
      if (this.speed < 1) {
        this.sonic = true;
      }
    }
    this.thrustX = lerp(
      this.thrustX,
      Math.cos(this.rotation) * jetSpeed,
      delta * 2,
    );
    this.px += this.thrustX * delta;
    this.py += this.thrustY * delta;
    this.enemyAngle += (this.enemyAngleAcceleration / 2.08333333) * delta;
    if (this.py <= 0) {
      this.py = 0;
      this.thrustY = 0;
      this.currentMach = 0;
      this.thrustX = lerp(this.thrustX, 0, 16 * delta);
      jetSpeed = 0;
      this.alpha -= delta;
    }
  }
  moveCalculations(delta, speed) {
    this.flaresTimer -= delta;
    if (this.jetOnFire == 1 || this.jetOnFire2 == 1) {
      this.onFireTimer += delta;
    }
    if (this.keys[0] && this.keys[1]) {
      this.enemyAngleAcceleration = lerp(
        this.enemyAngleAcceleration,
        0,
        delta * 3,
      );
    } else if (this.keys[0]) {
      this.enemyAngleAcceleration = lerp(
        this.enemyAngleAcceleration,
        clamp((-5 * 0.75) / this.currentMach, -8, -0.25),
        delta * 3,
      );
    } else if (this.keys[1]) {
      this.enemyAngleAcceleration = lerp(
        this.enemyAngleAcceleration,
        clamp((5 * 0.75) / this.currentMach, 0.25, 8),
        delta * 3,
      );
    } else {
      this.enemyAngleAcceleration = lerp(
        this.enemyAngleAcceleration,
        0,
        delta * 3,
      );
    }
    if (this.keys[2]) {
      this.jetProp.alpha = lerp(this.jetProp.alpha, 0.45, 30 * delta);
      this.jetProp.pop = this.jetProp.alpha * 83 * clamp(speed, 0, 1);
      this.jetProp2.alpha = lerp(this.jetProp2.alpha, 0.45, 30 * delta);
      this.jetProp2.pop = this.jetProp2.alpha * 83 * clamp(speed, 0, 1);
      if (this.currentMach < this.maxMach)
        this.currentMach +=
          (0.1 * delta * (this.jetHealth + this.jetHealth2)) / 180;
    } else if (this.keys[3]) {
      if (this.currentMach > 0) this.currentMach -= 0.1 * delta;
      this.jetProp.alpha = lerp(this.jetProp.alpha, 0, 30 * delta);
      this.jetProp2.alpha = lerp(this.jetProp2.alpha, 0, 30 * delta);
    } else {
      this.jetProp.alpha = lerp(this.jetProp.alpha, 0, 30 * delta);
      this.jetProp2.alpha = lerp(this.jetProp2.alpha, 0, 30 * delta);
    }

    let offset = 0;
    switch (this.enemyCostume) {
      case 0:
        offset = 0.75;
        break;
      case 1:
        offset = 1;
        break;
      case 2:
        offset = 2;
        break;
      case 3:
        offset = 3;
        break;
      case 4:
        offset = 4;
        break;
      case 5:
        offset = 3;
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
        offset = -7;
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
    switch (this.enemyCostume) {
      case 0:
        offset2 = 0.75;
        break;
      case 1:
        offset2 = 0;
        break;
      case 2:
        offset2 = -1;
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
        offset2 = 0;
        break;
      case 8:
        offset2 = -0.75;
        break;
      case 9:
        offset2 = 0;
        break;
      case 10:
        offset2 = 2;
        break;
      case 11:
        offset2 = 1;
        break;
      case 12:
        offset2 = 1;
        break;
      case 13:
        offset2 = 1;
        break;
      case 14:
        offset2 = 2;
        break;
      case 15:
        offset2 = 0.75;
        break;
    }
    this.jetProp.x =
      this.x -
      Math.cos(this.rotation) * this.jetProp.pop -
      Math.cos(this.rotation - Math.PI / 2) * offset;
    this.jetProp.y =
      this.y -
      Math.sin(this.rotation) * this.jetProp.pop -
      Math.sin(this.rotation - Math.PI / 2) * offset;
    this.jetProp.rotation = this.rotation;
    this.jetProp2.x =
      this.x -
      Math.cos(this.rotation) * this.jetProp2.pop -
      Math.cos(this.rotation - Math.PI / 2) * offset2;
    this.jetProp2.y =
      this.y -
      Math.sin(this.rotation) * this.jetProp2.pop -
      Math.sin(this.rotation - Math.PI / 2) * offset2;
    this.jetProp2.rotation = this.rotation;
  }
  changeAnimationFrame(delta, a, a2) {
    if (a == 0) {
      if (this.currentMach > 0.35 && this.hullHealth > 0) {
        if (Math.cos(this.enemyAngle) < 0) {
          if (Math.abs(Math.sin(this.enemyAngle)) > 0.87) {
            if (this.enemyCostume != 4) {
              if (this.enemyCostume > 4) {
                this.enemyCostume -= 1;
              } else {
                this.enemyCostume += 1;
              }
            }
          } else {
            if (this.enemyCostume != 8) {
              if (this.enemyCostume > 8) {
                this.enemyCostume -= 1;
              } else {
                this.enemyCostume += 1;
              }
            }
          }
        } else if (Math.abs(Math.sin(this.enemyAngle)) > 0.87) {
          if (this.enemyCostume != 12) {
            if (this.enemyCostume > 12) {
              this.enemyCostume -= 1;
            } else {
              this.enemyCostume += 1;
            }
          }
        } else if (this.enemyCostume != 0) {
          if (this.enemyCostume > 8) {
            this.enemyCostume += 1;
          } else {
            this.enemyCostume -= 1;
          }
        }
      } else if (this.enemyCostume != -3) {
        if (a2 == 0) {
          if (Math.cos(this.enemyAngle) < 0) {
            this.enemyCostume++;
          } else {
            this.enemyCostume--;
          }
        }
      }
      if (this.enemyCostume == 16) {
        this.enemyCostume = 0;
      }
      if (this.enemyCostume == -1) {
        this.enemyCostume = 15;
      }
    }
  }
}
class Particle extends PIXI.Sprite {
  constructor(
    texture,
    x = 0,
    y = 0,
    rotation = 0,
    initSpeedX = 0,
    initSpeedY = 0,
    alpha = 1,
    scale = 0.1,
    tint = "0xFFFFFF",
    isEnemy = false,
  ) {
    super(texture);
    this.anchor.set(0.5, 0.5);
    this.scale.set(scale);
    this.s = scale;
    this.px = x;
    this.py = y;
    this.alpha = alpha;
    this.pop = 0;
    this.accel = 0;
    this.initSpeedX = initSpeedX;
    this.initSpeedY = initSpeedY;
    this.rotation = rotation;
    this.tint = tint;
    this.startR = (tint >> 16) & 0xff;
    this.startG = (tint >> 8) & 0xff;
    this.startB = tint & 0xff;
    this.colorProgress = 1.0;
    this.s2 = 0;
    this.x = 100000;
    this.y = 100000;
    this.isEnemy = isEnemy;
  }
  fade(delta) {
    this.alpha -= delta;
  }
  fadeblack(delta) {
    this.colorProgress -= delta;
    this.colorProgress = Math.max(0, Math.min(1, this.colorProgress));
    let r = Math.floor(this.startR * this.colorProgress);
    let g = Math.floor(this.startG * this.colorProgress);
    let b = Math.floor(this.startB * this.colorProgress);
    this.tint = (r << 16) + (g << 8) + b;
  }
}
class Arrow extends PIXI.Sprite {
  constructor(texture, x = 0, y = 0, rotation = 0, alpha = 0) {
    super(texture);
    this.anchor.set(0.5, 0.5);
    this.scale.set(0.1);
    this.x = x;
    this.y = y;
    this.rotation = rotation;
    this.alpha = alpha;
  }
}
class EnvironmentTile extends PIXI.Sprite {
  constructor(texture, baseScale, alpha) {
    super(texture);
    this.anchor.set(0.5);
    this.baseScale = baseScale;
    this.flip = false;
    if (Math.random() > 0.5) this.flip = true;
    this.worldX = 0;
    this.worldY = 0;
    this.cullable = true;
    this.alpha = alpha;
  }
  get tileWidth() {
    return this.texture.width * this.baseScale;
  }
  updateScreen(camX, camY, view, screenW, screenH) {
    this.scale.set(this.baseScale / view);
    if (this.flip && this.scale.x > 0) {
      this.scale.x *= -1;
    }
    this.x = (this.worldX - camX) / view + screenW / 2;
    this.y = (camY - this.worldY) / view + screenH / 2;
  }
}
class EnviormentDuplicater {
  constructor(
    container,
    textures,
    worldY,
    scale,
    parallax,
    buffer,
    alpha,
    spar,
  ) {
    this.container = container;
    this.textures = textures;
    this.worldY = worldY;
    this.scale = scale;
    this.parallax = parallax;
    this.active = [];
    this.pool = [];
    this.leftX = 0;
    this.rightX = 0;
    this.buffer = buffer;
    this.alpha = alpha;
    this.spar = spar;
  }

  spawn(side) {
    const tex = this.textures[Math.floor(Math.random() * this.textures.length)];
    const eOBJ =
      this.pool.pop() ?? new EnvironmentTile(tex, this.scale, this.alpha);
    eOBJ.texture = tex;
    eOBJ.worldY = this.worldY;

    const w = eOBJ.tileWidth;
    if (side === "right") {
      eOBJ.worldX = this.rightX;
      this.rightX += w + this.spar;
    } else {
      this.leftX -= w + this.spar;
      eOBJ.worldX = this.leftX;
    }

    this.container.addChild(eOBJ);
    this.active.push(eOBJ);
  }

  update(camX, camY, zoom, screenW, screenH) {
    const cameraX = camX * this.parallax;
    const cameraY = camY * this.parallax;
    const halfScreenHeight = (screenH / 2) * zoom;
    const extraMargin = this.buffer;
    const topEdge = this.worldY - cameraY - halfScreenHeight - extraMargin;
    const bottomEdge = this.worldY - cameraY + halfScreenHeight + extraMargin;
    const isOnScreen = topEdge <= 0 && bottomEdge >= 0;
    if (!isOnScreen) {
      this.removeAllTiles();
      return;
    }
    const halfScreenWidth = (screenW / 2) * zoom;
    const margin = this.buffer + this.spar;
    const viewLeft = cameraX - halfScreenWidth - margin;
    const viewRight = cameraX + halfScreenWidth + margin;

    for (let i = this.active.length - 1; i >= 0; i--) {
      const tile = this.active[i];
      const tileRight = tile.worldX + tile.tileWidth;
      const isOffLeft = tileRight < viewLeft;
      const isOffRight = tile.worldX > viewRight;

      if (isOffLeft || isOffRight) {
        this.container.removeChild(tile);
        this.pool.push(tile);
        this.active.splice(i, 1);
      }
    }
    if (this.active.length === 0) {
      this.leftX = cameraX;
      this.rightX = cameraX;
    } else {
      this.leftX = Infinity;
      this.rightX = -Infinity;
      for (const tile of this.active) {
        const tileLeft = tile.worldX;
        const tileRight = tile.worldX + tile.tileWidth + this.spar;
        if (tileLeft < this.leftX) this.leftX = tileLeft;
        if (tileRight > this.rightX) this.rightX = tileRight;
      }
    }

    while (this.rightX < viewRight) this.spawn("right");
    while (this.leftX > viewLeft) this.spawn("left");

    for (const tile of this.active) {
      tile.updateScreen(cameraX, cameraY, zoom, screenW, screenH);
    }
  }
  removeAllTiles() {
    for (const tile of this.active) {
      this.container.removeChild(tile);
      this.pool.push(tile);
    }
    this.active.length = 0;
  }
}
class Bullet extends PIXI.Sprite {
  constructor(texture, x = 0, y = 0, direction = 0, isEnemy = false) {
    super(texture);
    this.scale.set(0.25);
    this.anchor.set(0.5);
    this.x = x;
    this.y = y;
    this.positionX = x;
    this.positionY = y;
    this.rotation = direction;
    this.spawnTimer = 5;
    this.currentMach = 3;
    this.velocityX = Math.cos(direction) * this.currentMach * SPEED_OF_SOUND;
    this.velocityY = -Math.sin(direction) * this.currentMach * SPEED_OF_SOUND;
    this.isEnemy = isEnemy;
  }
  update(camX, camY, view, screenW, screenH, delta) {
    this.scale.set(0.25 / view);
    this.positionX += this.velocityX * delta;
    this.positionY += this.velocityY * delta;
    this.x = (this.positionX - camX) / view + screenW / 2;
    this.y = (camY - this.positionY) / view + screenH / 2;
    this.rotation = Math.atan2(-this.velocityY, this.velocityX);
    if (this.spawnTimer < 0) {
      this.destroy();
      return false;
    }
    this.spawnTimer -= delta;
    return true;
  }
}
class Missile extends PIXI.Sprite {
  constructor(
    texture,
    x = 0,
    y = 0,
    direction = 0,
    playerThrustX,
    playerThrustY,
    playerMach,
    missileflying,
  ) {
    super(texture);
    this.scale.set(0.1);
    this.anchor.set(0.5);
    this.x = x;
    this.y = y;
    this.positionX = x;
    this.positionY = y;
    this.rotation = direction;
    this.spawnTimer = 30;
    this.timerTillBoost = 0.5;
    this.currentMach = playerMach;
    this.maxMach = 3;
    this.thrustX = playerThrustX;
    this.thrustY = playerThrustY;
    this.targetID = 0;
    this.sound = missileflying;
  }
  update(camX, camY, view, screenW, screenH, delta) {
    let SPEED_OF_SOUND = 2775;
    this.scale.set(0.1 / view);
    if (this.timerTillBoost < 0) {
      this.thrustX = lerp(
        this.thrustX,
        Math.cos(this.rotation) * this.currentMach * SPEED_OF_SOUND,
        delta * 2,
      );
      this.thrustY = lerp(
        this.thrustY,
        -Math.sin(this.rotation) * this.currentMach * SPEED_OF_SOUND,
        delta * 2,
      );
      this.currentMach += delta * 0.1;
      if (this.currentMach > this.maxMach) {
        this.currentMach = this.maxMach;
      }
    } else {
      this.timerTillBoost -= delta;
      this.thrustX += Math.cos(this.rotation + Math.PI / 2) * delta * 700;
      this.thrustY += -Math.sin(this.rotation + Math.PI / 2) * delta * 700;
    }
    this.positionX += this.thrustX * delta;
    this.positionY += this.thrustY * delta;
    this.x = (this.positionX - camX) / view + screenW / 2;
    this.y = (camY - this.positionY) / view + screenH / 2;
    if (this.spawnTimer < 0 || this.positionY <= 0) {
      return false;
    }
    this.spawnTimer -= delta;
    return true;
  }
  destroyer() {
    this.destroy();
  }
}

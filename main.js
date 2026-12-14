const gameBoard = document.querySelector('.gameBoard')
const gameBoardContext = gameBoard.getContext('2d')
const playerLives = document.querySelector('.playerLives')
const diamondCounter = document.querySelector('.diamondCounter')

const ROCK_WIDTH = 95
const ROCK_HEIGHT = 73

const BOARD_START_X = 8
const BOARD_START_Y = 6
const BOARD_END_X = 1440
const BOARD_END_Y = 700

const ROCK_IMAGE_X = 145
const ROCK_IMAGE_Y = 172
const ROCK_IMAGE_WIDTH = 205
const ROCK_IMAGE_HEIGHT = 169

const miner = {
  positionX: 710,
  positionY: 530,
  width: 90,
  height: 70,
  lives: 3,
  direction: 'up'
}

let rocks = []

let diamonds = [
  { positionX: 1123, positionY: 455, width: 100, height: 50 },
  { positionX: 1023, positionY: 305, width: 100, height: 50 },
  { positionX: 123, positionY: 455, width: 100, height: 50 },
  { positionX: 1023, positionY: 224, width: 100, height: 50 },
  { positionX: 215, positionY: 75, width: 100, height: 50 },
  { positionX: 720, positionY: 305, width: 100, height: 50 },
  { positionX: 412, positionY: 230, width: 100, height: 50 },
  { positionX: 1230, positionY: 5, width: 100, height: 50 },
  { positionX: 515, positionY: 5, width: 100, height: 50 },
  { positionX: 17, positionY: 305, width: 100, height: 50 },

]

let diamondCount = 0
const backgroundImage = new Image()
backgroundImage.src = './assets/fondo_juego.jpeg'

const rockImage = new Image()
rockImage.src = './assets/roca-camino.png'

const minerImages = {
  up: new Image(),
  down: new Image(),
  left: new Image(),
  right: new Image()
}

minerImages.up.src = './assets/miner-up-1.png'
minerImages.down.src = './assets/miner-down-1.png'
minerImages.left.src = './assets/miner-left-1.png'
minerImages.right.src = './assets/miner-right-1.png'

function createRocks() {
  rocks.push(
    { positionX: 1, positionY: 4, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 102, positionY: 4, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 302, positionY: 4, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 402, positionY: 4, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 602, positionY: 4, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 702, positionY: 4, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 802, positionY: 4, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 902, positionY: 4, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1002, positionY: 4, width: ROCK_WIDTH, height: ROCK_HEIGHT },

    { positionX: 1, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 302, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 402, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 602, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 702, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 802, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 902, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1002, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1118, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1220, positionY: 80, width: ROCK_WIDTH, height: ROCK_HEIGHT },

    { positionX: 1, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 302, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 402, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 502, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 602, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 702, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 802, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 902, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1002, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1118, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1220, positionY: 155, width: ROCK_WIDTH, height: ROCK_HEIGHT },


    { positionX: 1, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 202, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 302, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 502, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 602, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 702, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 802, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 902, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1118, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1220, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1325, positionY: 230, width: ROCK_WIDTH, height: ROCK_HEIGHT },



    { positionX: 202, positionY: 305, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 302, positionY: 305, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 502, positionY: 305, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 602, positionY: 305, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 802, positionY: 305, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 902, positionY: 305, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1118, positionY: 305, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1220, positionY: 305, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1325, positionY: 305, width: ROCK_WIDTH, height: ROCK_HEIGHT },

    { positionX: 1, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 202, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 302, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 502, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 602, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 702, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 802, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 902, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1118, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1220, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1325, positionY: 378, width: ROCK_WIDTH, height: ROCK_HEIGHT },

    { positionX: 1, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 202, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 302, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 502, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 602, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 702, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 802, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 905, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1220, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1325, positionY: 450, width: ROCK_WIDTH, height: ROCK_HEIGHT },


    { positionX: 1, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 202, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 302, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 502, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 602, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 702, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 802, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 905, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1118, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1220, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },
    { positionX: 1325, positionY: 535, width: ROCK_WIDTH, height: ROCK_HEIGHT },



  )
}

function drawRocks() {
  if (rockImage.complete && rockImage.naturalWidth > 0) {
    rocks.forEach((rock) => {
      gameBoardContext.drawImage(
        rockImage,
        ROCK_IMAGE_X,
        ROCK_IMAGE_Y,
        ROCK_IMAGE_WIDTH,
        ROCK_IMAGE_HEIGHT,
        rock.positionX,
        rock.positionY,
        rock.width,
        rock.height
      )
    })
  }
}

function removeRocks() {
  const minerCenterX = miner.positionX + miner.width / 2
  const minerCenterY = miner.positionY + miner.height / 2

  const remainingRocks = rocks.filter((rock) => {
    const isMinerInsideRock =
      minerCenterX >= rock.positionX &&
      minerCenterX < rock.positionX + rock.width &&
      minerCenterY >= rock.positionY &&
      minerCenterY < rock.positionY + rock.height

    return !isMinerInsideRock
  })

  rocks = remainingRocks
}

function drawDiamonds() {
  diamonds.forEach((diamond) => {
    gameBoardContext.font = '55px Arial'
    gameBoardContext.fillText(
      '💎',
      diamond.positionX,
      diamond.positionY + diamond.height
    )
  })
}
function collectDiamonds() {
  diamonds = diamonds.filter((diamond) => {

    const tocaDiamante =
      miner.positionX + miner.width / 2 > diamond.positionX &&
      miner.positionX + miner.width / 2 < diamond.positionX + diamond.width &&
      miner.positionY + miner.height / 2 > diamond.positionY &&
      miner.positionY + miner.height / 2 < diamond.positionY + diamond.height

    if (tocaDiamante) {
      diamondCount++
      diamondCounter.textContent = `DIAMANTES: ${diamondCount}`
    }

    return !tocaDiamante
  })
}



function updateDiamondCounter() {
  diamondCounter.textContent = `DIAMANTES: ${diamondCount}`
}
function updatePlayerLives() {
  playerLives.textContent = `VIDAS: ${miner.lives}`
}

function drawMiner() {
  const minerImage = minerImages[miner.direction]

  if (minerImage.complete && minerImage.naturalWidth > 0) {
    gameBoardContext.drawImage(
      minerImage,
      miner.positionX,
      miner.positionY,
      miner.width,
      miner.height
    )
  }
}

function drawGame() {
  gameBoardContext.clearRect(
    0,
    0,
    gameBoard.width,
    gameBoard.height
  )

  if (backgroundImage.complete && backgroundImage.naturalWidth > 0) {
    gameBoardContext.drawImage(
      backgroundImage,
      0,
      0,
      gameBoard.width,
      gameBoard.height
    )
  }

  drawDiamonds()
  drawRocks()
  drawMiner()

  requestAnimationFrame(drawGame)
}



document.addEventListener('keydown', function (event) {

  if (event.key === 'ArrowUp' && miner.positionY > 0) {
    miner.positionY -= ROCK_HEIGHT
    miner.direction = 'up'
  }

  if (event.key === 'ArrowDown' && miner.positionY + miner.height < gameBoard.height) {
    miner.positionY += ROCK_HEIGHT
    miner.direction = 'down'
  }

  if (event.key === 'ArrowRight' && miner.positionX + miner.width < gameBoard.width) {
    miner.positionX += ROCK_WIDTH
    miner.direction = 'right'
  }

  if (event.key === 'ArrowLeft' && miner.positionX > 0) {
    miner.positionX -= ROCK_WIDTH
    miner.direction = 'left'
  }

  removeRocks()
  collectDiamonds()
})


createRocks()
removeRocks()
updatePlayerLives()
updateDiamondCounter()
drawGame()
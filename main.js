
const gameBoard = document.querySelector('.gameBoard')
const gameBoardContext = gameBoard.getContext('2d')
const playerLives = document.querySelector('.playerLives')

const ROCK_WIDTH = 65
const ROCK_HEIGHT = 50

const BOARD_START_X = 110
const BOARD_START_Y = 100
const BOARD_END_X = 1325
const BOARD_END_Y = 540

const ROCK_IMAGE_X = 145
const ROCK_IMAGE_Y = 172
const ROCK_IMAGE_WIDTH = 205
const ROCK_IMAGE_HEIGHT = 169

const miner = {
  positionX: 695,
  positionY: 450,
  width: 80,
  height: 50,
  lives: 3,
  direction: 'up'
}

let rocks = []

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
  for (let positionY = BOARD_START_Y; positionY + ROCK_HEIGHT <= BOARD_END_Y; positionY += ROCK_HEIGHT) {
    for (let positionX = BOARD_START_X; positionX + ROCK_WIDTH <= BOARD_END_X; positionX += ROCK_WIDTH) {
      rocks.push({
        positionX,
        positionY,
        width: ROCK_WIDTH,
        height: ROCK_HEIGHT
      })
    }
  }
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

  drawRocks()
  drawMiner()

  requestAnimationFrame(drawGame)
}

document.addEventListener('keydown', function (event) {
  if (
    event.key === 'ArrowUp' &&
    miner.positionY - ROCK_HEIGHT >= BOARD_START_Y
  ) {
    miner.positionY -= ROCK_HEIGHT
    miner.direction = 'up'
  }

  if (
    event.key === 'ArrowDown' &&
    miner.positionY + miner.height + ROCK_HEIGHT <= BOARD_END_Y
  ) {
    miner.positionY += ROCK_HEIGHT
    miner.direction = 'down'
  }

  if (
    event.key === 'ArrowRight' &&
    miner.positionX + miner.width + ROCK_WIDTH <= BOARD_END_X
  ) {
    miner.positionX += ROCK_WIDTH
    miner.direction = 'right'
  }

  if (
    event.key === 'ArrowLeft' &&
    miner.positionX - ROCK_WIDTH >= BOARD_START_X
  ) {
    miner.positionX -= ROCK_WIDTH
    miner.direction = 'left'
  }

  removeRocks()
})

createRocks()
removeRocks()
updatePlayerLives()
drawGame()

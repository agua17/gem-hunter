
const gameBoard = document.querySelector('.gameBoard')
const gameBoardContext = gameBoard.getContext('2d')
const playerLives = document.querySelector('.playerLives')

const miner = {
  positionX: 700,
  positionY: 550,
  width: 50,
  height: 30,
  lives: 3,
  direction: 'up'
}

const backgroundImage = new Image()
backgroundImage.src = './assets/fondo_juego.jpeg'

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

  drawMiner()

  requestAnimationFrame(drawGame)
}

document.addEventListener('keydown', function (event) {
  if (event.key === 'ArrowUp' && miner.positionY - 50 >= 0) {
    miner.positionY -= 50
    miner.direction = 'up'
  }

  if (event.key === 'ArrowDown' && miner.positionY + miner.height + 50 <= gameBoard.height) {
    miner.positionY += 50
    miner.direction = 'down'
  }

  if (event.key === 'ArrowRight' && miner.positionX + miner.width + 50 <= gameBoard.width) {
    miner.positionX += 50
    miner.direction = 'right'
  }

  if (event.key === 'ArrowLeft' && miner.positionX - 50 >= 0) {
    miner.positionX -= 50
    miner.direction = 'left'
  }
})

updatePlayerLives()
drawGame()

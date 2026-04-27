class Stopwatch {
  #elapsedTimeInSeconds = 0;
  intervalId = null;

  // constructor () {} // ! uma vez que não há parâmetros a serem incluídos no constructor, não é necessário escrevê-lo

  get elapsedTime() {
    return Stopwatch.formatTime(this.#elapsedTimeInSeconds);
  }

  start(callback = () => {}) {
    this.intervalId = setInterval(() => {
      this.#elapsedTimeInSeconds++;
      // console.log(this.formatTime(this.#elapsedTimeInSeconds)); // ! função criada com static, não se utiliza this, mas sim o nome da classe
      callback();
      return console.log(this.elapsedTime);
    }, 1000);
  }

  stop(callback = () => {}) {
    clearInterval(this.intervalId);
    callback();
    return console.log(this.elapsedTime);
  }

  reset(callback = () => {}) {
    clearInterval(this.intervalId);
    this.#elapsedTimeInSeconds = 0;
    callback();
    return console.log(this.elapsedTime);
  }

  static formatTime(timeInSeconds) {
    // ! com o static antes do método, ele se transforma em uma função da classe (método estático), e não "repassa" aos objetos instanciados por essa classe.. podendo ser utilizado no restante do código, independente se é objeto instanceof dessa classe
    const hours = Math.floor(timeInSeconds / 3600);
    const minuts = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = timeInSeconds % 60;

    return `${Stopwatch.zeroPadding(hours)}:${Stopwatch.zeroPadding(minuts)}:${Stopwatch.zeroPadding(seconds)}`;
  }

  static zeroPadding(originalNumber, desiredAmountDigits = 2) {
    let stringNumber = originalNumber.toString();
    const zeroRequired = desiredAmountDigits - stringNumber.length;

    if (zeroRequired <= 0) {
      return stringNumber;
    }

    for (let zeroQuantity = 0; zeroQuantity < zeroRequired; zeroQuantity++) {
      stringNumber = `0${stringNumber}`;
    }

    return stringNumber;
  }
}

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

const stopwatchDisplay = document.getElementById("stopwatch-display");

function updateDisplay() {
  stopwatchDisplay.innerText = sw.elapsedTime;
}

const sw = new Stopwatch();

startBtn.addEventListener("click", () => {
  sw.start(updateDisplay);
  startBtn.disabled = true;
});

stopBtn.addEventListener("click", () => {
  sw.stop();
  startBtn.disabled = false;
});

resetBtn.addEventListener("click", () => {
  sw.reset(updateDisplay);
  startBtn.disabled = false;
});

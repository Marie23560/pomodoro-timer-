let interval = null;
let secondsLeft = 25 * 60;
let isRunning = false;
let sessionCount = 1;
let mode = 'work';

function getSettings() {
    return {
        work: parseInt(document.getElementById('workMin').value) || 25,
        short: parseInt(document.getElementById('shortBreak').value) || 5,
        long: parseInt(document.getElementById('longBreak').value) || 15,
        sessions: parseInt(document.getElementById('sessionsCount').value) || 4
    };
}

function updateDisplay() {
    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');
    document.getElementById('timer').textContent = `${mins}:${secs}`;
    document.getElementById('sessionInfo').textContent = `Session ${sessionCount}`;
    document.title = `${mins}:${secs} - Pomodoro`;
}

function showNotification(msg) {
    const el = document.getElementById('notification');
    el.textContent = 'NOTIFICATION: ' + msg;
    el.style.display = 'block';
    setTimeout(() => el.style.display = 'none', 4000);
    if (Notification.permission === 'granted') {
        new Notification('Pomodoro Timer', { body: msg });
    }
}

function switchMode() {
    const s = getSettings();
    if (mode === 'work') {
        if (sessionCount % s.sessions === 0) {
            mode = 'longBreak';
            secondsLeft = s.long * 60;
            document.getElementById('modeLabel').textContent = 'Long Break';
            document.getElementById('modeLabel').style.color = '#7ab0d4';
            document.getElementById('timer').style.color = '#7ab0d4';
            showNotification(`Great job! Take a long break of ${s.long} minutes.`);
        } else {
            mode = 'shortBreak';
            secondsLeft = s.short * 60;
            document.getElementById('modeLabel').textContent = 'Short Break';
            document.getElementById('modeLabel').style.color = '#a0c8e8';
            document.getElementById('timer').style.color = '#a0c8e8';
            showNotification(`Take a short break of ${s.short} minutes.`);
        }
    } else {
        sessionCount++;
        mode = 'work';
        secondsLeft = s.work * 60;
        document.getElementById('modeLabel').textContent = 'Work Session';
        document.getElementById('modeLabel').style.color = '#4da6ff';
        document.getElementById('timer').style.color = '#4da6ff';
        showNotification(`Session ${sessionCount} starting! Focus for ${s.work} minutes.`);
    }
    updateDisplay();
}

function toggleTimer() {
    if (isRunning) {
        clearInterval(interval);
        isRunning = false;
        document.getElementById('startBtn').textContent = 'Start';
    } else {
        if (Notification.permission !== 'granted') Notification.requestPermission();
        isRunning = true;
        document.getElementById('startBtn').textContent = 'Pause';
        interval = setInterval(() => {
            if (secondsLeft <= 0) {
                switchMode();
            } else {
                secondsLeft--;
                updateDisplay();
            }
        }, 1000);
    }
}

function resetTimer() {
    clearInterval(interval);
    isRunning = false;
    mode = 'work';
    sessionCount = 1;
    secondsLeft = (parseInt(document.getElementById('workMin').value) || 25) * 60;
    document.getElementById('startBtn').textContent = 'Start';
    document.getElementById('modeLabel').textContent = 'Work Session';
    document.getElementById('modeLabel').style.color = '#4da6ff';
    document.getElementById('timer').style.color = '#4da6ff';
    updateDisplay();
}

const calcAverage = (a, b, c) => (a + b + c) / 3;

function checkWinner() {
    const avgDolphins = calcAverage(
        Number(document.getElementById('d1').value),
        Number(document.getElementById('d2').value),
        Number(document.getElementById('d3').value)
    );
    const avgKoalas = calcAverage(
        Number(document.getElementById('k1').value),
        Number(document.getElementById('k2').value),
        Number(document.getElementById('k3').value)
    );
    const result = document.getElementById('scoreResult');
    result.style.display = 'block';
    if (avgDolphins >= 2 * avgKoalas) {
        result.style.color = '#4da6ff';
        result.textContent = `Dolphins win! (${avgDolphins.toFixed(1)} vs ${avgKoalas.toFixed(1)})`;
    } else if (avgKoalas >= 2 * avgDolphins) {
        result.style.color = '#7ab0d4';
        result.textContent = `Koalas win! (${avgKoalas.toFixed(1)} vs ${avgDolphins.toFixed(1)})`;
    } else {
        result.style.color = '#a0c8e8';
        result.textContent = `No team wins... (Dolphins: ${avgDolphins.toFixed(1)}, Koalas: ${avgKoalas.toFixed(1)})`;
    }
}

function calcTip() {
    const bill = parseFloat(document.getElementById('billAmount').value);
    const tip = parseInt(document.getElementById('tipPercent').value);
    const split = parseInt(document.getElementById('splitCount').value) || 1;
    if (!bill) return;
    const tipAmount = (bill * tip) / 100;
    const total = bill + tipAmount;
    const perPerson = total / split;
    const res = document.getElementById('tipResult');
    res.style.display = 'block';
    res.innerHTML = `Tip: $${tipAmount.toFixed(2)} | Total: $${total.toFixed(2)} | Per person: $${perPerson.toFixed(2)}`;
}

function calcBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value) / 100;
    if (!weight || !height) return;
    const bmi = (weight / (height * height)).toFixed(1);
    const category = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : bmi < 30 ? 'Overweight' : 'Obese';
    const res = document.getElementById('bmiResult');
    res.style.display = 'block';
    res.textContent = `BMI: ${bmi} - ${category}`;
}

function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    if (!text) return;
    const li = document.createElement('li');
    li.innerHTML = `<span onclick="this.parentElement.classList.toggle('done')">${text}</span>
                    <button onclick="this.parentElement.remove()">X</button>`;
    document.getElementById('todoList').appendChild(li);
    input.value = '';
}

updateDisplay();

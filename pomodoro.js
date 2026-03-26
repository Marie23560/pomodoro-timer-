const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const ask = (q) => new Promise(res => rl.question(q, res));

function notify(msg) {
    console.log('\n NOTIFICATION: ' + msg);
}

function startCountdown(label, minutes) {
    return new Promise(resolve => {
        let totalSeconds = minutes * 60;
        console.log(`\n  ${label} started for ${minutes} minute(s)...\n`);

        const interval = setInterval(() => {
            const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
            const secs = String(totalSeconds % 60).padStart(2, '0');
            process.stdout.write(`\r   Time remaining: ${mins}:${secs}   `);

            if (totalSeconds <= 0) {
                clearInterval(interval);
                process.stdout.write('\n');
                resolve();
            }
            totalSeconds--;
        }, 1000);
    });
}

async function main() {
    console.log(' Pomodoro Timer\n');

    const workMin = parseInt(await ask('Work session duration (default 25 min): ') || '25') || 25;
    const shortBreak = parseInt(await ask('Short break duration (default 5 min): ') || '5') || 5;
    const longBreak = parseInt(await ask('Long break duration (default 15 min): ') || '15') || 15;
    const sessions = parseInt(await ask('Number of sessions before long break (default 4): ') || '4') || 4;

    let sessionCount = 0;

    while (true) {
        sessionCount++;
        console.log(`\n--- Session ${sessionCount} ---`);
        notify(`Session ${sessionCount} starting! Focus for ${workMin} minutes.`);

        await startCountdown(`Work Session ${sessionCount}`, workMin);
        notify(`Session ${sessionCount} complete! Time for a break.`);

        if (sessionCount % sessions === 0) {
            notify(`Great job! Take a long break of ${longBreak} minutes.`);
            await startCountdown('Long Break', longBreak);
            notify('Long break over! Ready for the next round?');
        } else {
            notify(`Take a short break of ${shortBreak} minutes.`);
            await startCountdown('Short Break', shortBreak);
            notify('Short break over! Back to work.');
        }

        const cont = await ask('\nContinue to next session? (y/n): ');
        if (cont.toLowerCase() !== 'y') {
            console.log(`\n Done! You completed ${sessionCount} session(s). Great work!`);
            rl.close();
            break;
        }
    }
}

main();

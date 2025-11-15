const { exec } = require('child_process');
const os = require('os');

const PORT = 3100;

function killPort(port) {
  const platform = os.platform();

  if (platform === 'win32') {
    // Windows command to find and kill process on port
    const findCommand = `netstat -ano | findstr :${port}`;

    exec(findCommand, (error, stdout) => {
      if (stdout) {
        const lines = stdout.split('\n');
        const pids = new Set();

        lines.forEach(line => {
          const parts = line.trim().split(/\s+/);
          const pid = parts[parts.length - 1];
          if (pid && !isNaN(pid)) {
            pids.add(pid);
          }
        });

        pids.forEach(pid => {
          console.log(`Killing process ${pid} on port ${port}...`);
          exec(`taskkill /PID ${pid} /F`, (killError) => {
            if (killError) {
              console.error(`Failed to kill process ${pid}:`, killError.message);
            } else {
              console.log(`Process ${pid} killed successfully`);
            }
          });
        });

        if (pids.size === 0) {
          console.log(`No process found on port ${port}`);
        }
      } else {
        console.log(`Port ${port} is free`);
      }
    });
  } else {
    // Unix/Linux/Mac command
    exec(`lsof -ti:${port} | xargs kill -9`, (error) => {
      if (error) {
        console.log(`Port ${port} is already free or no permission to kill process`);
      } else {
        console.log(`Processes on port ${port} killed successfully`);
      }
    });
  }
}

console.log(`Checking port ${PORT}...`);
killPort(PORT);

// Wait a bit to ensure the port is freed
setTimeout(() => {
  console.log('Port cleanup complete');
  process.exit(0);
}, 1000);
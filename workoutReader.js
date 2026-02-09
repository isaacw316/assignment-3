const fs = require("fs");
const csv = require("csv-parser");

async function workoutCalculator(filePath) {
  return new Promise((resolve, reject) => {
    const workouts = [];

    fs.createReadStream(filePath)
      .on("error", () => {
        reject(new Error("Error reading workout CSV file"));
      })
      .pipe(csv())
      .on("data", (row) => {
        workouts.push(row);
      })
      .on("end", () => {
        let totalMinutes = 0;

        for (let i = 0; i < workouts.length; i++) {
          totalMinutes += Number(workouts[i].duration);
        }

        console.log(`Total workouts: ${workouts.length}`);
        console.log(`Total minutes: ${totalMinutes}`);

        resolve({
          totalWorkouts: workouts.length,
          totalMinutes
        });
      });
  });
}

module.exports = { workoutCalculator };

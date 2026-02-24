 const reportByPosition = (players, minGoals) => {
  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ");
   let grouped = {};
  for (let i = 0; i < players.length; i++) {
    let parts = players[i].split(" - ");
    let name = parts[0];
 let position = parts[1];
    let goals = Number(parts[2]);
   let assists = Number(parts[3]);
    let matches = Number(parts[4]);
    if (goals >= minGoals) {
      if (!grouped[position]) {
        grouped[position] = {
          count: 0,
          totalGoals: 0,
          totalAssists: 0,
          totalMatches: 0
        };
      }
      grouped[position].count++;
      grouped[position].totalGoals += goals;
      grouped[position].totalAssists += assists;
      grouped[position].totalMatches += matches;
    }
  }
  Object.keys(grouped).forEach(function(position) {
    let data = grouped[position];
 let avg = ( (data.totalGoals + data.totalAssists) / data.totalMatches )
      .toFixed(2);
       console.log("\n" + position + ":");
      console.log("- Số cầu thủ: " + data.count);
     console.log("- Tổng bàn thắng: " + data.totalGoals);
     console.log("- Tổng kiến tạo: " + data.totalAssists);
     console.log("- Tổng số trận: " + data.totalMatches);
     console.log("- Trung bình hiệu suất/trận: " + avg);
  });
  let totalGoalsTeam = 0;
  for (let i = 0; i < players.length; i++) {
     let parts = players[i].split(" - ");
    let goals = Number(parts[2]);
    if (goals >= minGoals) {
      totalGoalsTeam += goals;
    }
  }
  console.log("\n----------------------");
  console.log("Tổng bàn thắng toàn đội: " + totalGoalsTeam);
};
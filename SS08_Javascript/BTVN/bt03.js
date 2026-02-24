const players = [
      "Messi - Forward",
     "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper"
];
const filterPlayersPosition = (position, players)=>{
  return players.filter(player => {
return player.split(" - ")[1]===position;
});
};
console.log(filterPlayersPosition("Midfielder", players));
console.log(filterPlayersPosition("Forward", players));
console.log(filterPlayersPosition("Defender", players));
console.log(filterPlayersPosition("Goalkeeper", players));
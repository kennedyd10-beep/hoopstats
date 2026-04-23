// setup for express app

const express = require("express");
const app = express();

const sequelize = require("./config/database");
const Player = require("./models/Player");

app.set("view engine", "pug");
app.use(express.urlencoded({ extended: true }));

const session = require("express-session");
app.use(
  session({
    secret: "hoopstatssecret",
    resave: false,
    saveUninitialized: true
  })
);


app.get("/", (req, res) => {
  res.render("index", { lastComparison: req.session.lastComparison });
});

app.get("/compare", async (req, res) => {
  const players = await Player.findAll();
  res.render("compare", { players });
});

app.get("/comparison", async (req, res) => {
  if (!req.query.player1 || !req.query.player2) {
  return res.send("Select both players");
}

if (req.query.player1 === req.query.player2) {
  return res.send("Pick two different players");
}
  const p1 = await Player.findByPk(req.query.player1);
  const p2 = await Player.findByPk(req.query.player2);

  req.session.lastComparison = `${p1.name} vs ${p2.name}`;

  res.render("comparison", { p1, p2 });
});

async function startServer() {
  await sequelize.sync();

  const count = await Player.count();

  if (count === 0) {
    await Player.bulkCreate([
      {
        name: "LeBron James",
        team: "Lakers",
        position: "SF",
        points_per_game: 25.7,
        rebounds_per_game: 7.3,
        assists_per_game: 8.3,
        steals_per_game: 1.3,
        blocks_per_game: 0.6,
        field_goal_percentage: 54.0
      },
      {
        name: "Stephen Curry",
        team: "Warriors",
        position: "PG",
        points_per_game: 26.4,
        rebounds_per_game: 4.5,
        assists_per_game: 6.1,
        steals_per_game: 1.1,
        blocks_per_game: 0.4,
        field_goal_percentage: 45.0
      },
      {
        name: "Kevin Durant",
        team: "Rockets",
        position: "SF",
        points_per_game: 27.1,
        rebounds_per_game: 6.6,
        assists_per_game: 5.0,
        steals_per_game: 0.9,
        blocks_per_game: 1.2,
        field_goal_percentage: 52.3
      }
    ]);
  }

  app.listen(3000, () => {
    console.log("Server started on port 3000");
  });
}

startServer();

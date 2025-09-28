import express from "express";
import cors from "cors";
import { DataTypes, Sequelize } from "sequelize";

// Creación del servidor con express
const app = express();
const PORT = 3030;

// Permite hacer peticiones de todas partes. En producción no sería buena práctica.
// En prod tendrías que configurar qué dominios pueden y no pueden hacer peticiones
app.use(cors());
// Todas las peticiones que vengan se transforman en un json
app.use(express.json())
// Simple confirmación de que: "el servidor escucha en ese puerto"
app.listen(PORT, () => console.log("I'm listening aI PORT: " + PORT));

// Connect with database, so... we need to create a database
// You'll also have to manually install the driver for your database of choice:
// Start running database in Linux --command: sudo service mysql start
// CREATE DATABASE proyecto_preguntas; (COMMAND LINE)
const sequelize = new Sequelize("proyecto_preguntas", "iker", "iker7777", {
  host: "localhost",
  dialect: "mysql"
});

// Check if we can connect to database
sequelize
.authenticate()
.then(() => {
  console.log("Connection has been established properly")
})
.catch((error: any) => {
  console.log(`Unable to connect to the database ${error}`)
});

// You are not creating anything in DB, you only are defining a model in your backend
  // User model
const User = sequelize.define("user", {
  mail: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isAdmin: {
    type: DataTypes.BOOLEAN,
    allowNull: false
  }
});
  // Question model
const Question = sequelize.define("question", {
  author: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  question: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  answerA: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  answerB: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  answerC: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  answerD: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  correctAnswer: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});
// Here we are creating tables is there are not created.
// If it is created, it doesn't mather
sequelize
.sync()
.then(() => {
  console.log("User and question tables created successfully!");
})
.catch((error) => {
  console.error("Unable to create table : ", error);
});


// REGISTER
const ADMIN_PASSW = "Melbourne";
app.post("/registerNewUser",async (req, res) => {
  // Take inputs from frontend
  const { mail, password, isAdmin, adminPassword } = req.body;
  // Validate that the mail and password are filled
  if(!mail || !password){
    res.send({
      newUserRegisted: false,
      text: `Email or password is missing...`,
    });
    return;
  }
  // Check if the user has already been created
  let user = await User.findOne({
    where: {
      mail: mail
    }
  });
  if(user){
    res.send({newUserRegisted: false, text: `The email is already registed`});
    return;
  };
  if(isAdmin && adminPassword != ADMIN_PASSW){
    res.send({newUserRegisted: false, text: `The admin password is incorrect, you can't register yourself as question creator`})
    return;
  }
  // If it doesn't exist, let's create it in DB
  await User.create({
    mail,
    password,
    isAdmin
  })
  // Let's confirm that we created the user and send it to the frontend
  user = await User.findOne({
    where: {
      mail: mail
    }
  })
  
  res.send({newUserRegisted: true, user})
});

// LOGIN
app.post("/login", async (req, res) => {
  const { mail, password } = req.body;
  
  if( !mail || !password ){
    res.send({error: true, text: "Email or password is missing..."})
    return;
  }
  
  let user = await User.findOne({
    where: {
      mail: mail,
    }
  });
  
  if(!user){
    res.send({
      error:true,
       text: "Incorrect email..."
    });
    return;
  }

  if(user.dataValues.password != password){
    res.send({
      error: true,
      text: "Incorrect password..."
    });
    return;
  }
  
  res.send({ error: false, user });
})

// CREATE QUESTION
app.post("/createQuestion", async (req, res) => {
  const { question, answerA, answerB, answerC, answerD, correctAnswer, author } = req.body;
    if( !question || !answerA || !answerB || !answerC || !answerD || !correctAnswer || !author ){
      res.send({error: true, text: "Some value is missing"});
      return;
    }
    
    await Question.create({
      author,
      question,
      answerA,
      answerB,
      answerC,
      answerD,
      correctAnswer,
  });
  let yourQuestions = await Question.findAll({
    where: {
      author: author,
    },
  });
  res.send({error: false, data: yourQuestions});
});

// GET QUESTIONS
app.post("/getQuestions", async (req, res) => {
  const { author } = req.body;
  console.log("author:" + author)
  if(!author){
    res.send({error: true, text: "There is no author..."})
    return;
  }
  let yourQuestions = await Question.findAll({
    where: {
      author: author,
    },
  });
  res.send({ error: false, yourQuestions });
});

// DELETE QUESTION
app.post("/deleteQuestion",async (req, res) => {
  const { questionId, author } = req.body;
  if(!questionId){
    res.send({error: true, text: "There is no questionId :("})
    return;
  };
  await Question.destroy({
    where: {
      id: questionId
    }
  });
  let questions = await Question.findAll({
    where: {
      author: author
    }
  })
  res.send({error:false, questions: questions});
});

// EDIT QUESTION
app.post("/editQuestion", async (req, res) => {
  const {
    question,
    answerA,
    answerB,
    answerC,
    answerD,
    correctAnswer,
    author,
    questionId
  } = req.body;
  if(
    !question ||
    !answerA ||
    !answerB ||
    !answerC ||
    !answerD ||
    !correctAnswer ||
    !author ||
    !questionId
  ){
    res.send({ error: true, text: "Data is missing!" });
    return;
  }
  await Question.update(
      {
      question: question,
      answerA: answerA,
      answerB: answerB,
      answerC: answerC,
      answerD: answerD,
      correctAnswer: correctAnswer,
      author: author
    },
    {
      where: {
        id: questionId
      }
    }
  );
  let questions = await Question.findAll({
    where: {
      author: author
    }
  })
  res.send({error: false, questions: questions})
})

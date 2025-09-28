"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var cors_1 = __importDefault(require("cors"));
var sequelize_1 = require("sequelize");
// Creación del servidor con express
var app = (0, express_1.default)();
var PORT = 3030;
// Permite hacer peticiones de todas partes. En producción no sería buena práctica.
// En prod tendrías que configurar qué dominios pueden y no pueden hacer peticiones
app.use((0, cors_1.default)());
// Todas las peticiones que vengan se transforman en un json
app.use(express_1.default.json());
// Simple confirmación de que: "el servidor escucha en ese puerto"
app.listen(PORT, function () { return console.log("I'm listening aI PORT: " + PORT); });
// Connect with database, so... we need to create a database
// You'll also have to manually install the driver for your database of choice:
// Start running database in Linux --command: sudo service mysql start
// CREATE DATABASE proyecto_preguntas; (COMMAND LINE)
var sequelize = new sequelize_1.Sequelize("proyecto_preguntas", "iker", "iker7777", {
    host: "localhost",
    dialect: "mysql"
});
// Check if we can connect to database
sequelize
    .authenticate()
    .then(function () {
    console.log("Connection has been established properly");
})
    .catch(function (error) {
    console.log("Unable to connect to the database ".concat(error));
});
// You are not creating anything in DB, you only are defining a model in your backend
// User model
var User = sequelize.define("user", {
    mail: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    password: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    isAdmin: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false
    }
});
// Question model
var Question = sequelize.define("question", {
    author: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    question: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    answerA: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    answerB: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    answerC: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    answerD: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    correctAnswer: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
});
// Here we are creating tables is there are not created.
// If it is created, it doesn't mather
sequelize
    .sync()
    .then(function () {
    console.log("User and question tables created successfully!");
})
    .catch(function (error) {
    console.error("Unable to create table : ", error);
});
// REGISTER
var ADMIN_PASSW = "Melbourne";
app.post("/registerNewUser", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, mail, password, isAdmin, adminPassword, user;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = req.body, mail = _a.mail, password = _a.password, isAdmin = _a.isAdmin, adminPassword = _a.adminPassword;
                // Validate that the mail and password are filled
                if (!mail || !password) {
                    res.send({
                        newUserRegisted: false,
                        text: "Email or password is missing...",
                    });
                    return [2 /*return*/];
                }
                return [4 /*yield*/, User.findOne({
                        where: {
                            mail: mail
                        }
                    })];
            case 1:
                user = _b.sent();
                if (user) {
                    res.send({ newUserRegisted: false, text: "The email is already registed" });
                    return [2 /*return*/];
                }
                ;
                if (isAdmin && adminPassword != ADMIN_PASSW) {
                    res.send({ newUserRegisted: false, text: "The admin password is incorrect, you can't register yourself as question creator" });
                    return [2 /*return*/];
                }
                // If it doesn't exist, let's create it in DB
                return [4 /*yield*/, User.create({
                        mail: mail,
                        password: password,
                        isAdmin: isAdmin
                    })
                    // Let's confirm that we created the user and send it to the frontend
                ];
            case 2:
                // If it doesn't exist, let's create it in DB
                _b.sent();
                return [4 /*yield*/, User.findOne({
                        where: {
                            mail: mail
                        }
                    })];
            case 3:
                // Let's confirm that we created the user and send it to the frontend
                user = _b.sent();
                res.send({ newUserRegisted: true, user: user });
                return [2 /*return*/];
        }
    });
}); });
// LOGIN
app.post("/login", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, mail, password, user;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = req.body, mail = _a.mail, password = _a.password;
                if (!mail || !password) {
                    res.send({ error: true, text: "Email or password is missing..." });
                    return [2 /*return*/];
                }
                return [4 /*yield*/, User.findOne({
                        where: {
                            mail: mail,
                        }
                    })];
            case 1:
                user = _b.sent();
                if (!user) {
                    res.send({
                        error: true,
                        text: "Incorrect email..."
                    });
                    return [2 /*return*/];
                }
                if (user.dataValues.password != password) {
                    res.send({
                        error: true,
                        text: "Incorrect password..."
                    });
                    return [2 /*return*/];
                }
                res.send({ error: false, user: user });
                return [2 /*return*/];
        }
    });
}); });
// CREATE QUESTION
app.post("/createQuestion", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, question, answerA, answerB, answerC, answerD, correctAnswer, author, yourQuestions;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = req.body, question = _a.question, answerA = _a.answerA, answerB = _a.answerB, answerC = _a.answerC, answerD = _a.answerD, correctAnswer = _a.correctAnswer, author = _a.author;
                if (!question || !answerA || !answerB || !answerC || !answerD || !correctAnswer || !author) {
                    res.send({ error: true, text: "Some value is missing" });
                    return [2 /*return*/];
                }
                return [4 /*yield*/, Question.create({
                        author: author,
                        question: question,
                        answerA: answerA,
                        answerB: answerB,
                        answerC: answerC,
                        answerD: answerD,
                        correctAnswer: correctAnswer,
                    })];
            case 1:
                _b.sent();
                return [4 /*yield*/, Question.findAll({
                        where: {
                            author: author,
                        },
                    })];
            case 2:
                yourQuestions = _b.sent();
                res.send({ error: false, data: yourQuestions });
                return [2 /*return*/];
        }
    });
}); });
// GET QUESTIONS
app.post("/getQuestions", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var author, yourQuestions;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                author = req.body.author;
                console.log("author:" + author);
                if (!author) {
                    res.send({ error: true, text: "There is no author..." });
                    return [2 /*return*/];
                }
                return [4 /*yield*/, Question.findAll({
                        where: {
                            author: author,
                        },
                    })];
            case 1:
                yourQuestions = _a.sent();
                res.send({ error: false, yourQuestions: yourQuestions });
                return [2 /*return*/];
        }
    });
}); });
// DELETE QUESTION
app.post("/deleteQuestion", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, questionId, author, questions;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = req.body, questionId = _a.questionId, author = _a.author;
                if (!questionId) {
                    res.send({ error: true, text: "There is no questionId :(" });
                    return [2 /*return*/];
                }
                ;
                return [4 /*yield*/, Question.destroy({
                        where: {
                            id: questionId
                        }
                    })];
            case 1:
                _b.sent();
                return [4 /*yield*/, Question.findAll({
                        where: {
                            author: author
                        }
                    })];
            case 2:
                questions = _b.sent();
                res.send({ error: false, questions: questions });
                return [2 /*return*/];
        }
    });
}); });
// EDIT QUESTION
app.post("/editQuestion", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, question, answerA, answerB, answerC, answerD, correctAnswer, author, questionId, questions;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = req.body, question = _a.question, answerA = _a.answerA, answerB = _a.answerB, answerC = _a.answerC, answerD = _a.answerD, correctAnswer = _a.correctAnswer, author = _a.author, questionId = _a.questionId;
                if (!question ||
                    !answerA ||
                    !answerB ||
                    !answerC ||
                    !answerD ||
                    !correctAnswer ||
                    !author ||
                    !questionId) {
                    res.send({ error: true, text: "Data is missing!" });
                    return [2 /*return*/];
                }
                return [4 /*yield*/, Question.update({
                        question: question,
                        answerA: answerA,
                        answerB: answerB,
                        answerC: answerC,
                        answerD: answerD,
                        correctAnswer: correctAnswer,
                        author: author
                    }, {
                        where: {
                            id: questionId
                        }
                    })];
            case 1:
                _b.sent();
                return [4 /*yield*/, Question.findAll({
                        where: {
                            author: author
                        }
                    })];
            case 2:
                questions = _b.sent();
                res.send({ error: false, questions: questions });
                return [2 /*return*/];
        }
    });
}); });

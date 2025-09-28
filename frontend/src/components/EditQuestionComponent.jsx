import { useState } from "react";
import xIcon from "./../icons/xIcon.svg";
import axios from "axios";

const EditQuestionComponent = ({
  setCardEditing,
  cardEditing,
  setQuestionArray
}) => {
  const author = JSON.parse(localStorage.getItem("user")).mail;

  const question = cardEditing.question;

  const [data, setData] = useState({
    question: null,
    answerA: null,
    answerB: null,
    answerC: null,
    answerD: null,
    correctAnswer: "A",
    author: author,
    questionId: question.id
  });

  const handleOnChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleRadioOnClick = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const editQuestion = () => {
    axios.post("http://localhost:3030/editQuestion", data).then(res => {
      if (res.data.error) {
        alert("Error al hacer la petición");
        return;
      }
      setQuestionArray(res.data.questions);
    });
    setCardEditing({ isEditing: false, question: null });
  }

  return (
    <div className="absolute w-screen h-screen bg-black bg-opacity-70 top-0 left-0 flex justify-center items-center">
      <form className="flex flex-col justify-center items-center p-5 bg-white bg-opacity-40 rounded w-full m-10 relative">
        <button
          onClick={(e) => {
            e.preventDefault();
            setCardEditing({ isEditing: false, question: null });
          }}
          className="absolute right-4 hover:outline hover:outline-white hover:rounded"
          style={{ top: "-3rem" }}
        >
          <img src={xIcon} className="w-10 h-10" />
        </button>
        <textarea
          type="text"
          placeholder={question.question}
          name="question"
          rows="2"
          className="w-full mt-10 mb-6 p-2 border-0 rounded bg-white bg-opacity-50 text-black placeholder:italic placeholder:text-slate-700 text-sm outline-0"
          onChange={handleOnChange}
        />
        <div className="flex w-full">
          <input
            type="radio"
            name="correctAnswer"
            value="A"
            className="w-5 my-4 mr-4"
            defaultChecked
            onClick={handleRadioOnClick}
          />
          <input
            placeholder={question.answerA}
            name="answerA"
            type="text"
            className="w-full m-2 p-2 border-0 rounded bg-white bg-opacity-50 text-black placeholder:italic placeholder:text-slate-700 text-sm outline-0"
            onChange={handleOnChange}
          />
        </div>
        <div className="flex w-full">
          <input
            type="radio"
            name="correctAnswer"
            value="B"
            className="w-5 my-4 mr-4"
            onClick={handleRadioOnClick}
          />
          <input
            placeholder={question.answerB}
            name="answerB"
            type="text"
            className="w-full m-2 p-2 border-0 rounded bg-white bg-opacity-50 text-black placeholder:italic placeholder:text-slate-700 text-sm outline-0"
            onChange={handleOnChange}
          />
        </div>
        <div className="flex w-full">
          <input
            type="radio"
            name="correctAnswer"
            value="C"
            className="w-5 my-4 mr-4"
            onClick={handleRadioOnClick}
          />
          <input
            placeholder={question.answerC}
            name="answerC"
            type="text"
            className="w-full m-2 p-2 border-0 rounded bg-white bg-opacity-50 text-black placeholder:italic placeholder:text-slate-700 text-sm outline-0"
            onChange={handleOnChange}
          />
        </div>
        <div className="flex w-full">
          <input
            type="radio"
            name="correctAnswer"
            value="D"
            className="w-5 my-4 mr-4"
            onClick={handleRadioOnClick}
          />
          <input
            placeholder={question.answerD}
            name="answerD"
            type="text"
            className="w-full m-2 p-2 border-0 rounded bg-white bg-opacity-50 text-black placeholder:italic placeholder:text-slate-700 text-sm outline-0"
            onChange={handleOnChange}
          />
        </div>
        <input
          onClick={editQuestion}
          type="button"
          value="Submit question"
          className="bg-gray-800 rounded w-full text-white p-2 m-2 hover:bg-gray-200 hover:text-black"
        />
      </form>
    </div>
  );
};

export default EditQuestionComponent;

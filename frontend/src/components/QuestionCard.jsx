import { useRef, useState } from "react";
import xIcon from "../icons/xIcon.svg"
import axios from "axios";

const QuestionCard = ({ question, index, setQuestionArray, setCardEditing}) => {
  const [activatedEditDelete, setActivatedEditDelete] = useState(false);
  const cardDiv = useRef(null);

  const deleteQuestion = () => {
    axios
      .post("http://localhost:3030/deleteQuestion", {questionId: question.id, author: question.author})
      .then((res) => {
        if (res.data.error) {
          alert("Error al hacer la petición");
          return;
        }
        setQuestionArray(res.data.questions)
      });
  };

  return (
    <article
      className="w-full flex flex-col justify-center md:flex-row md:justify-around bg-white bg-opacity-10  p-3 my-2 hover:bg-opacity-30 relative"
      ref={cardDiv}
      onClick={() => {
        setActivatedEditDelete(!activatedEditDelete);
      }}
    >
      <div className="flex flex-nowrap w-full md:w-2/12 justify-center items-center">
        <p className="text-xs">{question.question}</p>
      </div>
      <div className="flex flex-nowrap w-full md:w-2/12 justify-center items-center">
        <p className="text-xs">{question.correctAnswer}</p>
      </div>
      <div className="flex flex-nowrap w-full md:w-2/12 justify-center items-center">
        <p className="text-xs">{question.answerA}</p>
      </div>
      <div className="flex flex-nowrap w-full md:w-2/12 justify-center items-center">
        <p className="text-xs">{question.answerB}</p>
      </div>
      <div className="flex flex-nowrap w-full md:w-2/12 justify-center items-center">
        <p className="text-xs">{question.answerC}</p>
      </div>
      <div className="flex flex-nowrap w-full md:w-2/12 justify-center items-center">
        <p className="text-xs">{question.answerD}</p>
      </div>
      {activatedEditDelete && (
        <div className="absolute top-0 left-0 flex w-full h-full">
          <button
            onClick={() => setCardEditing({isEditing: true, question: question})}
            className="w-5/12 bg-emerald-700 hover:bg-emerald-800 rounded text-white"
          >
            Editar
          </button>
          <button className="w-2/12 bg-zinc-500 rounded hover:bg-zinc-700">
            <img className="w-7 mr-auto ml-auto" src={xIcon} />
          </button>
          <button
            className="w-5/12 bg-pink-700 hover:bg-pink-800 rounded text-white"
            onClick={deleteQuestion}
          >
            Eliminar
          </button>
        </div>
      )}
    </article>
  );
};

export default QuestionCard;
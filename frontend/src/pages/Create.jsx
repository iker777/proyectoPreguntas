import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import CreateFormComponent from "../components/CreateFormComponent";
import axios from "axios";
import QuestionCard from "../components/QuestionCard";
import EditQuestionComponent from "../components/EditQuestionComponent";

const Create = () => {
  const navigate = useNavigate();
  const creationFormDiv = useRef(null);
  const [questionArray, setQuestionArray] = useState([]);
  const [cardEditing, setCardEditing] = useState({
    isEditing: false,
    question: null,
  });
  const author = JSON.parse(localStorage.getItem("user")).mail;


  useEffect(() => {
    axios
      .post("http://localhost:3030/getQuestions", {author: author})
      .then((res) => {
        if(res.data.error){
          alert("Error al hacer la petición");
          return;
        };
        setQuestionArray(res.data.yourQuestions);
      });
  }, []);

  const user = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    if (!user) {
      alert("You can't make questions");
      navigate("/play");
    }else{
      if(!user.isAdmin){
        alert("You can't make questions");
        navigate("/play");
      }
    }
  }, []);
  return (
    <div>
      <div className="w-full p-3 flex justify-center items-center bg-gray-800 bg-opacity-50 text-white text-lg">
        <h1>Create your questions</h1>
      </div>
      <section className="flex flex-col">
        <article
          id="title"
          className="w-full hidden md:flex md:justify-around bg-white bg-opacity-40  p-3"
        >
          <div>
            <p className="text-xs">Question</p>
          </div>
          <div>
            <p className="text-xs">Correct Answer</p>
          </div>
          <div>
            <p className="text-xs">A Answer</p>
          </div>
          <div>
            <p className="text-xs">B Answer</p>
          </div>
          <div>
            <p className="text-xs">C Answer</p>
          </div>
          <div>
            <p className="text-xs">D Answer</p>
          </div>
        </article>
        {questionArray.map((question, index) => {
          return (
            <QuestionCard
              question={question}
              key={index}
              setQuestionArray={setQuestionArray}
              setCardEditing={setCardEditing}
            />
          );
        })}
      </section>
      <div className="absolute bottom-0 right-0 mr-6 mb-6">
        <button
          onClick={() => creationFormDiv.current.classList.remove("hidden")}
          className="bg-white bg-opacity-40 p-5 rounded hover:bg-opacity-75 active:outline"
        >
          Create new question
        </button>
      </div>
      <CreateFormComponent
        creationFormDiv={creationFormDiv}
        setQuestionArray={setQuestionArray}
      />
      {cardEditing.isEditing &&
        (<EditQuestionComponent
          creationFormDiv={creationFormDiv}
          setQuestionArray={setQuestionArray}
          setCardEditing={setCardEditing}
          cardEditing={cardEditing}
        />)
      }
    </div>
  );
};

export default Create;

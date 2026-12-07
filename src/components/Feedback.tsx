
import type { FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  clearFeedback,
  setFeedbackMessage,
  setFeedbackName
} from "../store/store";

const Feedback = () => {
  const { name, message } = useAppSelector((state) => state.feedback);
  const dispatch = useAppDispatch();
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log("Name:", name);
    console.log("Feedback:", message);

    alert("Feedback submitted successfully!");

    dispatch(clearFeedback());
  };

  return (
    <div>
      <h2>Employee Feedback</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => dispatch(setFeedbackName(event.target.value))}
          required
        />

        <br />
        <br />

        <textarea
          name="message"
          placeholder="Enter your feedback"
          value={message}
          onChange={(event) => dispatch(setFeedbackMessage(event.target.value))}
          required
        />

        <br />
        <br />

        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
};

export default Feedback;

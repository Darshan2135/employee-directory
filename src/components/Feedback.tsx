
const Feedback = () => {

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    // Read values only when submitted
    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const message = formData.get("message");

    console.log("Name:", name);
    console.log("Feedback:", message);

    alert("Feedback submitted successfully!");

    e.currentTarget.reset();
  };

  return (
    <div>
      <h2>Employee Feedback</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
        />

        <br /><br />

        <textarea
          name="message"
          placeholder="Enter your feedback"
          required
        />

        <br /><br />

        <button type="submit">
          Submit Feedback
        </button>

      </form>
    </div>
  );
};

export default Feedback;

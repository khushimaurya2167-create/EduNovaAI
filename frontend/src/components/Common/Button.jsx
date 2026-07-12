function Button({ text }) {
  return (
    <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition duration-300">
      {text}
    </button>
  );
}

export default Button;
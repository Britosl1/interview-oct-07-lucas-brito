export const textProcessing = async (text) => {
  try {
    const response = await fetch("https://api.example.com/sentiment", {
      method: "POST",
      body: JSON.stringify({ text }),
    });
    return response.json();
  } catch (error) {
    console.error(error);
  }

};
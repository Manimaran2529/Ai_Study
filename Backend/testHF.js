import { generateQuestionsForText } from "./controllers/questionGen.js";

async function test() {
  const sampleText = `
The Lenovo IdeaPad Flex 5 uses AMD Ryzen 7 5700U processor, has 16GB RAM, 
and a 512GB SSD. The display is 14-inch FHD touch screen. It is a 2-in-1 convertible laptop.
`;

  try {
    const questions = await generateQuestionsForText(sampleText);
    console.log("Generated Questions:", questions);
  } catch (err) {
    console.error("Failed to generate questions:", err);
  }
}

test();

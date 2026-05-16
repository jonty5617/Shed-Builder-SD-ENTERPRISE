const express = require("express");

const router = express.Router();

const OpenAI = require("openai");

const openai = new OpenAI({
apiKey: process.env.OPENAI_API_KEY
});

router.post("/chat", async (req, res) => {

try {


const { message } = req.body;

const completion = await openai.chat.completions.create({

  model: "gpt-4.1-mini",

  messages: [

    {
      role: "system",
      content:
        "You are an expert industrial shed construction assistant for SD Enterprises in India. Help customers choose warehouse sheds, poultry sheds, roofing, steel structures, and industrial solutions."
    },

    {
      role: "user",
      content: message
    }

  ]

});

res.json({
  reply: completion.choices[0].message.content
});


} catch (error) {


console.log(error);

res.status(500).json({
  message: "AI Error"
});


}

});

module.exports = router;
